import { useCallback, useEffect, useState } from 'react';
import {
  Download,
  GraduationCap,
  HeartHandshake,
  Lock,
  LogOut,
  RefreshCw,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';

interface AdminDashboardModalProps {
  isOpen: boolean;
  lang: 'en' | 'hi';
  onClose: () => void;
}

type AdminTab = 'volunteers' | 'admissions' | 'donations';

interface VolunteerDoc {
  volunteerId: string;
  fullName: string;
  mobile: string;
  district: string;
  wardAddress: string;
  eventChoice: string;
  dutyRole: string;
  interestNote: string;
  status: 'new' | 'reviewed' | 'assigned';
  createdAt?: Timestamp;
}

interface AdmissionDoc {
  inquiryId: string;
  studentName: string;
  parentName: string;
  mobile: string;
  targetClass: string;
  location: string;
  queryNote: string;
  status: 'new' | 'contacted' | 'closed';
  createdAt?: Timestamp;
}

interface DonationDoc {
  requestId: string;
  donorName: string;
  mobile: string;
  email: string;
  pan: string;
  accountId: string;
  accountName: string;
  amount: string;
  utrRef: string;
  purpose: string;
  status: 'pending' | 'verified' | 'issued';
  createdAt?: Timestamp;
}

const AUTHORIZED_ADMIN_EMAIL = 'maninagendrasinghfoundation1@gmail.com';
const MIN_RECORD_TIMESTAMP = Timestamp.fromDate(new Date('2023-01-01T00:00:00Z'));

function formatTimestamp(ts?: Timestamp, lang: 'en' | 'hi' = 'hi'): string {
  if (!ts || typeof ts.toDate !== 'function') return '—';
  return ts.toDate().toLocaleString(lang === 'hi' ? 'hi-IN' : 'en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function escapeCsvCell(val: string): string {
  const safe = val.replace(/"/g, '""');
  return `"${safe}"`;
}

export function AdminDashboardModal({ isOpen, lang, onClose }: AdminDashboardModalProps) {
  const isHi = lang === 'hi';
  const [user, setUser] = useState<User | null>(auth.currentUser);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState<AdminTab>('volunteers');
  const [loadingData, setLoadingData] = useState(false);
  const [dataError, setDataError] = useState('');
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const [volunteers, setVolunteers] = useState<VolunteerDoc[]>([]);
  const [admissions, setAdmissions] = useState<AdmissionDoc[]>([]);
  const [donations, setDonations] = useState<DonationDoc[]>([]);

  const isAuthorizedAdmin =
    Boolean(user?.emailVerified) &&
    user?.email?.toLowerCase() === AUTHORIZED_ADMIN_EMAIL;

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsub();
  }, []);

  const fetchAllRecords = useCallback(async () => {
    if (!isAuthorizedAdmin) return;
    setLoadingData(true);
    setDataError('');

    try {
      const [volSnap, admSnap, donSnap] = await Promise.all([
        getDocs(
          query(
            collection(db, 'volunteerRegistrations'),
            where('createdAt', '>=', MIN_RECORD_TIMESTAMP),
            orderBy('createdAt', 'desc'),
            limit(50)
          )
        ),
        getDocs(
          query(
            collection(db, 'admissionInquiries'),
            where('createdAt', '>=', MIN_RECORD_TIMESTAMP),
            orderBy('createdAt', 'desc'),
            limit(50)
          )
        ),
        getDocs(
          query(
            collection(db, 'donationRequests'),
            where('createdAt', '>=', MIN_RECORD_TIMESTAMP),
            orderBy('createdAt', 'desc'),
            limit(50)
          )
        ),
      ]);

      setVolunteers(volSnap.docs.map((d) => d.data() as VolunteerDoc));
      setAdmissions(admSnap.docs.map((d) => d.data() as AdmissionDoc));
      setDonations(donSnap.docs.map((d) => d.data() as DonationDoc));
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.LIST, 'admin-records');
      } catch {
        setDataError(
          isHi
            ? 'रिकॉर्ड लोड करने में समस्या आई। कृपया पुनः लॉगिन कर प्रयास करें।'
            : 'Unable to fetch records. Please verify your admin account permissions.'
        );
      }
    } finally {
      setLoadingData(false);
    }
  }, [isAuthorizedAdmin, isHi]);

  useEffect(() => {
    if (isOpen && isAuthorizedAdmin) {
      void fetchAllRecords();
    }
  }, [isOpen, isAuthorizedAdmin, fetchAllRecords]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleGoogleSignIn = async () => {
    setAuthLoading(true);
    setAuthError('');
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      await signInWithPopup(auth, provider);
    } catch (err) {
      console.error('Admin sign-in error:', err);
      setAuthError(
        isHi
          ? 'Google लॉगिन रद्द हुआ या विफल रहा। कृपया पॉप-अप अनुमति देकर पुनः प्रयास करें।'
          : 'Google sign-in failed or was closed. Please allow popups and try again.'
      );
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setVolunteers([]);
    setAdmissions([]);
    setDonations([]);
  };

  const handleStatusChange = async (
    colName: 'volunteerRegistrations' | 'admissionInquiries' | 'donationRequests',
    docId: string,
    newStatus: string
  ) => {
    setUpdatingId(docId);
    try {
      await updateDoc(doc(db, colName, docId), { status: newStatus });
      if (colName === 'volunteerRegistrations') {
        setVolunteers((prev) =>
          prev.map((item) =>
            item.volunteerId === docId
              ? { ...item, status: newStatus as VolunteerDoc['status'] }
              : item
          )
        );
      } else if (colName === 'admissionInquiries') {
        setAdmissions((prev) =>
          prev.map((item) =>
            item.inquiryId === docId
              ? { ...item, status: newStatus as AdmissionDoc['status'] }
              : item
          )
        );
      } else {
        setDonations((prev) =>
          prev.map((item) =>
            item.requestId === docId
              ? { ...item, status: newStatus as DonationDoc['status'] }
              : item
          )
        );
      }
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.UPDATE, `${colName}/${docId}`);
      } catch {
        setDataError(
          isHi ? 'स्थिति अपडेट करने में त्रुटि आई।' : 'Failed to update record status.'
        );
      }
    } finally {
      setUpdatingId(null);
    }
  };

  const handleExportCsv = () => {
    let headers: string[] = [];
    let rows: string[][] = [];
    let filename = 'mnsf-records.csv';

    if (activeTab === 'volunteers') {
      filename = `mnsf-volunteers-${new Date().toISOString().slice(0, 10)}.csv`;
      headers = ['ID', 'Name', 'Mobile', 'District', 'Address', 'Event', 'Duty Role', 'Note', 'Status', 'Date'];
      rows = volunteers.map((v) => [
        v.volunteerId,
        v.fullName,
        v.mobile,
        v.district,
        v.wardAddress,
        v.eventChoice,
        v.dutyRole,
        v.interestNote,
        v.status,
        formatTimestamp(v.createdAt, 'en'),
      ]);
    } else if (activeTab === 'admissions') {
      filename = `mnsf-sainik-school-inquiries-${new Date().toISOString().slice(0, 10)}.csv`;
      headers = ['ID', 'Student Name', 'Parent Name', 'Mobile', 'Class', 'Location', 'Note', 'Status', 'Date'];
      rows = admissions.map((a) => [
        a.inquiryId,
        a.studentName,
        a.parentName,
        a.mobile,
        a.targetClass,
        a.location,
        a.queryNote,
        a.status,
        formatTimestamp(a.createdAt, 'en'),
      ]);
    } else {
      filename = `mnsf-80g-donations-${new Date().toISOString().slice(0, 10)}.csv`;
      headers = ['ID', 'Donor Name', 'Mobile', 'Email', 'PAN', 'Account', 'Amount', 'UTR', 'Cause', 'Status', 'Date'];
      rows = donations.map((d) => [
        d.requestId,
        d.donorName,
        d.mobile,
        d.email,
        d.pan,
        d.accountName,
        d.amount,
        d.utrRef,
        d.purpose,
        d.status,
        formatTimestamp(d.createdAt, 'en'),
      ]);
    }

    const csvContent = [
      headers.map(escapeCsvCell).join(','),
      ...rows.map((r) => r.map((cell) => escapeCsvCell(cell ?? '')).join(',')),
    ].join('\n');

    const blob = new Blob([`\uFEFF${csvContent}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-portal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl border border-stone-200 max-w-5xl w-full max-h-[92vh] overflow-hidden flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-[#111859] text-white flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <ShieldCheck className="w-6 h-6 text-[#FFB300] shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-[11px] font-semibold text-[#FFB300] truncate">
                {isHi ? 'मणिनागेंद्र सिंह फाउंडेशन · सुरक्षित क्लाउड डेटाबेस' : 'Mani Nagendra Singh Foundation · Secure Cloud Records'}
              </p>
              <h3 id="admin-portal-title" className="text-base sm:text-lg font-extrabold truncate">
                {isHi ? 'कार्यालय रिकॉर्ड डैशबोर्ड (Admin Portal)' : 'Office Records Dashboard (Admin Portal)'}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={isHi ? 'बंद करें' : 'Close portal'}
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-white/80 hover:text-white hover:bg-white/10 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 bg-[#FAFAFA]">
          {!user ? (
            <div className="max-w-md mx-auto my-8 bg-white border border-stone-200 rounded-xl p-6 sm:p-8 text-center">
              <div className="w-12 h-12 rounded-full bg-[#EEF2FF] text-[#1A237E] flex items-center justify-center mx-auto">
                <Lock className="w-6 h-6" aria-hidden="true" />
              </div>
              <h4 className="mt-4 text-xl font-bold text-[#1A237E]">
                {isHi ? 'कार्यालय एडमिन लॉगिन' : 'Authorized Office Sign-In'}
              </h4>
              <p className="mt-2 text-sm text-stone-600 leading-relaxed">
                {isHi
                  ? 'स्वयंसेवक पंजीयन, सैनिक स्कूल प्रवेश पूछताछ और 80G दान रसीद अनुरोध देखने के लिए अधिकृत कार्यालय ईमेल से लॉगिन करें।'
                  : 'Sign in with the verified Foundation office Google account to view volunteer registrations, Sainik School inquiries, and 80G donation requests.'}
              </p>

              {authError && (
                <p className="mt-4 text-xs font-medium text-[#C62828] bg-red-50 border border-red-200 rounded-md px-3 py-2">
                  {authError}
                </p>
              )}

              <button
                type="button"
                disabled={authLoading}
                onClick={() => void handleGoogleSignIn()}
                className="mt-6 w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 text-sm font-semibold text-white bg-[#1A237E] hover:bg-[#111859] disabled:opacity-60 rounded-md transition-colors cursor-pointer"
              >
                <span>
                  {authLoading
                    ? isHi
                      ? 'लॉगिन हो रहा है...'
                      : 'Signing in...'
                    : isHi
                      ? 'Google से लॉगिन करें'
                      : 'Sign in with Google'}
                </span>
              </button>
            </div>
          ) : !isAuthorizedAdmin ? (
            <div className="max-w-md mx-auto my-8 bg-white border border-red-200 rounded-xl p-6 sm:p-8 text-center">
              <Lock className="w-10 h-10 text-[#C62828] mx-auto" aria-hidden="true" />
              <h4 className="mt-3 text-lg font-bold text-[#1A237E]">
                {isHi ? 'प्रवेश प्रतिबंधित' : 'Access Restricted'}
              </h4>
              <p className="mt-2 text-sm text-stone-600 leading-relaxed">
                {isHi
                  ? `वर्तमान खाता (${user.email}) अधिकृत एडमिन नहीं है। कृपया फाउंडेशन के आधिकारिक कार्यालय ईमेल (${AUTHORIZED_ADMIN_EMAIL}) से लॉगिन करें।`
                  : `Signed-in account (${user.email}) is not authorized. Please sign in with the official Foundation admin email (${AUTHORIZED_ADMIN_EMAIL}).`}
              </p>
              <button
                type="button"
                onClick={() => void handleSignOut()}
                className="mt-5 inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#C62828] hover:bg-[#B71C1C] rounded-md cursor-pointer"
              >
                <LogOut className="w-4 h-4" aria-hidden="true" />
                <span>{isHi ? 'साइन आउट करें' : 'Sign Out'}</span>
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Top Controls Bar */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-white border border-stone-200 rounded-xl p-4">
                <div className="text-xs text-stone-600">
                  <span className="font-semibold text-[#2E7D32]">
                    {isHi ? 'सत्यापित एडमिन:' : 'Verified Admin:'}
                  </span>{' '}
                  <span className="font-mono font-medium text-stone-900">{user.email}</span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={loadingData}
                    onClick={() => void fetchAllRecords()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#1A237E] bg-[#EEF2FF] hover:bg-[#E0E7FF] rounded-md cursor-pointer"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} aria-hidden="true" />
                    <span>{isHi ? 'रीफ्रेश' : 'Refresh'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleExportCsv}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#166534] bg-[#F0FDF4] hover:bg-[#DCFCE7] border border-[#BBF7D0] rounded-md cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isHi ? 'CSV डाउनलोड' : 'Export CSV'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => void handleSignOut()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-stone-700 bg-stone-100 hover:bg-stone-200 rounded-md cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isHi ? 'लॉग आउट' : 'Sign Out'}</span>
                  </button>
                </div>
              </div>

              {/* Record Category Tabs */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('volunteers')}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-bold rounded-lg border transition-colors cursor-pointer ${
                    activeTab === 'volunteers'
                      ? 'bg-[#1A237E] text-white border-[#1A237E]'
                      : 'bg-white text-stone-700 border-stone-200 hover:border-[#1A237E]/40'
                  }`}
                >
                  <Users className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {isHi ? `स्वयंसेवक (${volunteers.length})` : `Volunteers (${volunteers.length})`}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('admissions')}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-bold rounded-lg border transition-colors cursor-pointer ${
                    activeTab === 'admissions'
                      ? 'bg-[#E65100] text-white border-[#E65100]'
                      : 'bg-white text-stone-700 border-stone-200 hover:border-[#E65100]/40'
                  }`}
                >
                  <GraduationCap className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {isHi
                      ? `सैनिक स्कूल प्रवेश (${admissions.length})`
                      : `Sainik School (${admissions.length})`}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('donations')}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-bold rounded-lg border transition-colors cursor-pointer ${
                    activeTab === 'donations'
                      ? 'bg-[#2E7D32] text-white border-[#2E7D32]'
                      : 'bg-white text-stone-700 border-stone-200 hover:border-[#2E7D32]/40'
                  }`}
                >
                  <HeartHandshake className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {isHi
                      ? `80G रसीद अनुरोध (${donations.length})`
                      : `80G Receipts (${donations.length})`}
                  </span>
                </button>
              </div>

              {dataError && (
                <p className="text-xs font-medium text-[#C62828] bg-red-50 border border-red-200 rounded-md px-3.5 py-2.5">
                  {dataError}
                </p>
              )}

              {/* Tab Content Lists */}
              {activeTab === 'volunteers' && (
                <div className="space-y-3">
                  {volunteers.length === 0 ? (
                    <div className="bg-white border border-stone-200 rounded-xl p-8 text-center text-sm text-stone-500">
                      {loadingData
                        ? isHi
                          ? 'डेटा लोड हो रहा है...'
                          : 'Loading records...'
                        : isHi
                          ? 'अभी तक कोई स्वयंसेवक पंजीयन दर्ज नहीं हुआ है।'
                          : 'No volunteer registrations recorded yet.'}
                    </div>
                  ) : (
                    volunteers.map((v) => (
                      <div
                        key={v.volunteerId}
                        className="bg-white border border-stone-200 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                      >
                        <div className="space-y-1 text-xs sm:text-sm">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-xs font-bold text-[#E65100]">
                              {v.volunteerId}
                            </span>
                            <span className="text-stone-400">·</span>
                            <span className="text-xs text-stone-500">
                              {formatTimestamp(v.createdAt, lang)}
                            </span>
                          </div>
                          <p className="text-base font-bold text-[#1A237E]">
                            {v.fullName}{' '}
                            <span className="font-mono text-xs font-semibold text-stone-700">
                              ({v.mobile})
                            </span>
                          </p>
                          <p className="text-stone-600">
                            <span className="font-semibold">{isHi ? 'पता:' : 'Address:'}</span>{' '}
                            {v.wardAddress}, {v.district}
                          </p>
                          <p className="text-stone-600">
                            <span className="font-semibold">{isHi ? 'कार्यक्रम:' : 'Event:'}</span>{' '}
                            {v.eventChoice} · <span className="font-semibold">{v.dutyRole}</span>
                          </p>
                          {v.interestNote && (
                            <p className="text-xs text-stone-500 italic">{v.interestNote}</p>
                          )}
                        </div>

                        <div className="shrink-0">
                          <select
                            aria-label={`Status for ${v.fullName}`}
                            disabled={updatingId === v.volunteerId}
                            value={v.status}
                            onChange={(e) =>
                              void handleStatusChange(
                                'volunteerRegistrations',
                                v.volunteerId,
                                e.target.value
                              )
                            }
                            className="px-3 py-1.5 text-xs font-semibold bg-[#FAFAFA] border border-stone-300 rounded-md text-[#1A237E]"
                          >
                            <option value="new">{isHi ? 'नया (New)' : 'New'}</option>
                            <option value="reviewed">{isHi ? 'समीक्षित (Reviewed)' : 'Reviewed'}</option>
                            <option value="assigned">{isHi ? 'ड्यूटी आवंटित (Assigned)' : 'Assigned'}</option>
                          </select>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {activeTab === 'admissions' && (
                <div className="space-y-3">
                  {admissions.length === 0 ? (
                    <div className="bg-white border border-stone-200 rounded-xl p-8 text-center text-sm text-stone-500">
                      {loadingData
                        ? isHi
                          ? 'डेटा लोड हो रहा है...'
                          : 'Loading records...'
                        : isHi
                          ? 'अभी तक कोई सैनिक स्कूल प्रवेश पूछताछ दर्ज नहीं हुई है।'
                          : 'No Sainik School admission inquiries recorded yet.'}
                    </div>
                  ) : (
                    admissions.map((a) => (
                      <div
                        key={a.inquiryId}
                        className="bg-white border border-stone-200 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                      >
                        <div className="space-y-1 text-xs sm:text-sm">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-xs font-bold text-[#E65100]">
                              {a.inquiryId}
                            </span>
                            <span className="text-stone-400">·</span>
                            <span className="text-xs text-stone-500">
                              {formatTimestamp(a.createdAt, lang)}
                            </span>
                          </div>
                          <p className="text-base font-bold text-[#1A237E]">
                            {a.studentName}{' '}
                            <span className="text-xs font-semibold text-stone-600">
                              ({a.targetClass})
                            </span>
                          </p>
                          <p className="text-stone-600">
                            <span className="font-semibold">{isHi ? 'अभिभावक:' : 'Parent:'}</span>{' '}
                            {a.parentName} · <span className="font-mono">{a.mobile}</span>
                          </p>
                          <p className="text-stone-600">
                            <span className="font-semibold">{isHi ? 'स्थान:' : 'Location:'}</span>{' '}
                            {a.location}
                          </p>
                          {a.queryNote && (
                            <p className="text-xs text-stone-500 italic">{a.queryNote}</p>
                          )}
                        </div>

                        <div className="shrink-0">
                          <select
                            aria-label={`Status for ${a.studentName}`}
                            disabled={updatingId === a.inquiryId}
                            value={a.status}
                            onChange={(e) =>
                              void handleStatusChange(
                                'admissionInquiries',
                                a.inquiryId,
                                e.target.value
                              )
                            }
                            className="px-3 py-1.5 text-xs font-semibold bg-[#FAFAFA] border border-stone-300 rounded-md text-[#1A237E]"
                          >
                            <option value="new">{isHi ? 'नया (New)' : 'New'}</option>
                            <option value="contacted">{isHi ? 'संपर्क किया (Contacted)' : 'Contacted'}</option>
                            <option value="closed">{isHi ? 'पूर्ण (Closed)' : 'Closed'}</option>
                          </select>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {activeTab === 'donations' && (
                <div className="space-y-3">
                  {donations.length === 0 ? (
                    <div className="bg-white border border-stone-200 rounded-xl p-8 text-center text-sm text-stone-500">
                      {loadingData
                        ? isHi
                          ? 'डेटा लोड हो रहा है...'
                          : 'Loading records...'
                        : isHi
                          ? 'अभी तक कोई 80G रसीद अनुरोध दर्ज नहीं हुआ है।'
                          : 'No 80G receipt requests recorded yet.'}
                    </div>
                  ) : (
                    donations.map((d) => (
                      <div
                        key={d.requestId}
                        className="bg-white border border-stone-200 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                      >
                        <div className="space-y-1 text-xs sm:text-sm">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-xs font-bold text-[#2E7D32]">
                              {d.requestId}
                            </span>
                            <span className="text-stone-400">·</span>
                            <span className="text-xs text-stone-500">
                              {formatTimestamp(d.createdAt, lang)}
                            </span>
                          </div>
                          <p className="text-base font-bold text-[#1A237E]">
                            {d.donorName}{' '}
                            <span className="font-mono text-xs font-semibold text-stone-700">
                              ({d.mobile})
                            </span>
                          </p>
                          <p className="text-stone-700">
                            <span className="font-bold text-[#2E7D32] font-mono">
                              ₹{d.amount || '—'}
                            </span>{' '}
                            · UTR: <span className="font-mono">{d.utrRef || '—'}</span> · PAN:{' '}
                            <span className="font-mono">{d.pan || '—'}</span>
                          </p>
                          <p className="text-stone-600">
                            {d.purpose} ({d.accountName})
                            {d.email ? ` · ${d.email}` : ''}
                          </p>
                        </div>

                        <div className="shrink-0">
                          <select
                            aria-label={`Status for ${d.donorName}`}
                            disabled={updatingId === d.requestId}
                            value={d.status}
                            onChange={(e) =>
                              void handleStatusChange('donationRequests', d.requestId, e.target.value)
                            }
                            className="px-3 py-1.5 text-xs font-semibold bg-[#FAFAFA] border border-stone-300 rounded-md text-[#1A237E]"
                          >
                            <option value="pending">{isHi ? 'सत्यापन लंबित (Pending)' : 'Pending'}</option>
                            <option value="verified">{isHi ? 'सत्यापित (Verified)' : 'Verified'}</option>
                            <option value="issued">{isHi ? '80G जारी (Issued)' : 'Issued'}</option>
                          </select>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
