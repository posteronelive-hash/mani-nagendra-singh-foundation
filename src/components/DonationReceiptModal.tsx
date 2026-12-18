import { type FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, X } from 'lucide-react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { useCms } from '../context/CmsContext';
import { db } from '../firebase';

interface DonationReceiptModalProps {
  isOpen: boolean;
  initialAccountId: string;
  lang: 'en' | 'hi';
  onClose: () => void;
}

export function DonationReceiptModal({
  isOpen,
  initialAccountId,
  lang,
  onClose,
}: DonationReceiptModalProps) {
  const { bankAccounts: BANK_ACCOUNTS, orgInfo: ORGANIZATION_INFO } = useCms();
  const [donorName, setDonorName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [pan, setPan] = useState('');
  const [accountId, setAccountId] = useState(initialAccountId);
  const [amount, setAmount] = useState('');
  const [utrRef, setUtrRef] = useState('');
  const [purpose, setPurpose] = useState('General Social Welfare');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    setAccountId(initialAccountId);
  }, [initialAccountId]);

  if (!isOpen) return null;

  const selectedAccount =
    BANK_ACCOUNTS.find((a) => a.id === accountId) ?? BANK_ACCOUNTS[0];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleanName = donorName.trim().slice(0, 120);
    const cleanMobile = mobile.trim().slice(0, 20);
    if (cleanName.length < 2 || cleanMobile.length < 8) {
      setSubmitError(
        lang === 'hi'
          ? 'कृपया सही नाम और कम से कम 8 अंकों का मोबाइल नंबर दर्ज करें।'
          : 'Please enter a valid name and at least an 8-digit mobile number.'
      );
      return;
    }

    setSubmitError('');
    setIsSubmitting(true);
    const refId = `MNSF-80G-${Date.now().toString().slice(-6)}`;

    try {
      await setDoc(doc(db, 'donationRequests', refId), {
        requestId: refId,
        donorName: cleanName,
        mobile: cleanMobile,
        email: email.trim().slice(0, 160),
        pan: pan.trim().toUpperCase().slice(0, 20),
        accountId: selectedAccount.id.slice(0, 60),
        accountName: selectedAccount.accountName.slice(0, 140),
        amount: amount.trim().slice(0, 30),
        utrRef: utrRef.trim().slice(0, 80),
        purpose: purpose.trim().slice(0, 140) || 'General Social Welfare',
        status: 'pending',
        createdAt: serverTimestamp(),
      });
      setSubmittedRef(refId);
    } catch (err) {
      console.error('Failed to save 80G donation request:', err);
      setSubmitError(
        lang === 'hi'
          ? 'सर्वर पर विवरण सहेजने में अस्थायी समस्या आई। कृपया पुनः प्रयास करें या नीचे दिए गए व्हाट्सएप पर सीधे भेजें।'
          : 'Could not save your request right now. Please try again or contact our WhatsApp desk.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const buildWhatsAppLink = () => {
    const text = encodeURIComponent(
      `Namaste Mani Nagendra Singh Foundation,\nI am submitting an 80G Donation Receipt Request (${submittedRef ?? 'New'}).\n\nDonor Name: ${donorName}\nMobile: ${mobile}\nPAN: ${pan.toUpperCase() || 'Not Provided'}\nAccount: ${selectedAccount.accountName} (${selectedAccount.accountNumber})\nAmount: ₹${amount || 'Inquiry'}\nUTR/Ref: ${utrRef || 'Pending Transfer'}\nPurpose: ${purpose}`
    );
    return `https://wa.me/${ORGANIZATION_INFO.whatsappNumber}?text=${text}`;
  };

  const resetAndClose = () => {
    setSubmittedRef(null);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="donate-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs"
      onClick={resetAndClose}
    >
      <div
        className="bg-white rounded-xl border border-stone-200 max-w-xl w-full max-h-[92vh] overflow-y-auto shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-200 sticky top-0 bg-white z-10">
          <div>
            <p className="text-xs font-semibold text-[#2E7D32]">
              {lang === 'hi'
                ? 'धारा 12A एवं 80G कर-मुक्त · एचडीएफसी बैंक गोटेगांव'
                : 'Section 12A & 80G Tax Exempt · HDFC Gotegaon'}
            </p>
            <h3 id="donate-modal-title" className="text-lg font-bold text-[#1A237E]">
              {lang === 'hi'
                ? '80G दान रसीद एवं सहयोग अनुरोध'
                : '80G Donation Receipt & Contribution Inquiry'}
            </h3>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label={lang === 'hi' ? 'दान संवाद बंद करें' : 'Close donation dialog'}
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-stone-500 hover:text-stone-900 hover:bg-stone-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {submittedRef ? (
            <div className="py-4 text-center">
              <CheckCircle2 className="w-12 h-12 text-[#2E7D32] mx-auto" aria-hidden="true" />
              <h4 className="mt-3 text-xl font-bold text-[#1A237E]">
                {lang === 'hi' ? 'अनुरोध सफलतापूर्वक दर्ज हुआ' : 'Receipt Request Recorded'}
              </h4>
              <p className="mt-1 text-xs font-mono font-semibold text-stone-600">
                {lang === 'hi' ? `संदर्भ क्रमांक: ${submittedRef}` : `Reference ID: ${submittedRef}`}
              </p>
              <p className="mt-3 text-sm text-stone-600 leading-relaxed max-w-md mx-auto">
                {lang === 'hi'
                  ? 'धन्यवाद! त्वरित 80G सत्यापन के लिए आप यह विवरण सीधे फाउंडेशन के आधिकारिक व्हाट्सएप नंबर पर भी भेज सकते हैं।'
                  : 'Thank you for supporting Mani Nagendra Singh Foundation. For immediate verification and official 80G receipt issuance, you may forward your reference directly to our office WhatsApp desk.'}
              </p>

              <div className="mt-6 bg-[#FAFAFA] border border-stone-200 rounded-lg p-4 text-left text-xs space-y-1.5 text-stone-700">
                <div>
                  <span className="text-stone-500">{lang === 'hi' ? 'दानदाता:' : 'Donor:'}</span>{' '}
                  <span className="font-semibold">{donorName}</span>
                </div>
                <div>
                  <span className="text-stone-500">{lang === 'hi' ? 'खाता:' : 'Account:'}</span>{' '}
                  <span className="font-semibold">{selectedAccount.accountName}</span>
                </div>
                <div>
                  <span className="text-stone-500">
                    {lang === 'hi' ? 'राशि / यूटीआर:' : 'Amount / UTR:'}
                  </span>{' '}
                  <span className="font-mono font-semibold">
                    ₹{amount || (lang === 'hi' ? 'पूछताछ' : 'Inquiry')} /{' '}
                    {utrRef || (lang === 'hi' ? 'लंबित' : 'Pending')}
                  </span>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#2E7D32] hover:bg-[#1B5E20] rounded-md transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {lang === 'hi'
                      ? `व्हाट्सएप पर भेजें (${ORGANIZATION_INFO.whatsappDisplay})`
                      : `Send on WhatsApp (${ORGANIZATION_INFO.whatsappDisplay})`}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="px-4 py-2.5 text-sm font-medium text-stone-700 border border-stone-300 rounded-md hover:bg-stone-50 cursor-pointer"
                >
                  {lang === 'hi' ? 'पूर्ण' : 'Done'}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="bg-[#FAFAFA] border border-stone-200 rounded-lg p-4 text-xs text-stone-700 space-y-1">
                <p className="font-semibold text-[#1A237E]">{selectedAccount.accountName}</p>
                <p className="font-mono">
                  {lang === 'hi' ? 'खाता:' : 'A/c:'} {selectedAccount.accountNumber} ·{' '}
                  {lang === 'hi' ? 'आईएफएससी:' : 'IFSC:'} {selectedAccount.ifsc}
                </p>
                <p className="text-stone-500">
                  {lang === 'hi'
                    ? `${selectedAccount.bankNameHi}, ${selectedAccount.branchHi}`
                    : `${selectedAccount.bankName}, ${selectedAccount.branch}`}
                </p>
              </div>

              <div>
                <label
                  htmlFor="receipt-account"
                  className="block text-xs font-semibold text-stone-700 mb-1"
                >
                  {lang === 'hi' ? 'निर्धारित बैंक खाता चुनें' : 'Select Designated Bank Account'}
                </label>
                <select
                  id="receipt-account"
                  value={accountId}
                  onChange={(e) => setAccountId(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-stone-300 rounded-md focus:outline-none focus:border-[#1A237E] focus:ring-2 focus:ring-[#1A237E]/20"
                >
                  {BANK_ACCOUNTS.map((acc) => (
                    <option key={acc.id} value={acc.id}>
                      {lang === 'hi' ? acc.purposeHi : acc.accountName} — {acc.accountNumber}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="donor-name"
                    className="block text-xs font-semibold text-stone-700 mb-1"
                  >
                    {lang === 'hi' ? 'पूरा नाम / संस्था *' : 'Full Name / Organization *'}
                  </label>
                  <input
                    id="donor-name"
                    required
                    type="text"
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    placeholder={lang === 'hi' ? 'दानदाता का नाम लिखें' : 'Enter donor name'}
                    className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-md focus:outline-none focus:border-[#1A237E] focus:ring-2 focus:ring-[#1A237E]/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="donor-mobile"
                    className="block text-xs font-semibold text-stone-700 mb-1"
                  >
                    {lang === 'hi' ? 'मोबाइल / व्हाट्सएप नंबर *' : 'Mobile / WhatsApp Number *'}
                  </label>
                  <input
                    id="donor-mobile"
                    required
                    type="tel"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="+91 9XXXXXXXXX"
                    className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-md focus:outline-none focus:border-[#1A237E] focus:ring-2 focus:ring-[#1A237E]/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="donor-email"
                    className="block text-xs font-semibold text-stone-700 mb-1"
                  >
                    {lang === 'hi' ? 'ईमेल पता' : 'Email Address'}
                  </label>
                  <input
                    id="donor-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={lang === 'hi' ? 'आपका ईमेल पता' : 'name@example.com'}
                    className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-md focus:outline-none focus:border-[#1A237E] focus:ring-2 focus:ring-[#1A237E]/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="donor-pan"
                    className="block text-xs font-semibold text-stone-700 mb-1"
                  >
                    {lang === 'hi'
                      ? 'पैन नंबर (80G प्रमाणपत्र हेतु आवश्यक)'
                      : 'PAN Number (Required for 80G Certificate)'}
                  </label>
                  <input
                    id="donor-pan"
                    type="text"
                    maxLength={10}
                    value={pan}
                    onChange={(e) => setPan(e.target.value.toUpperCase())}
                    placeholder="ABCDE1234F"
                    className="w-full px-3.5 py-2.5 text-sm font-mono uppercase border border-stone-300 rounded-md focus:outline-none focus:border-[#1A237E] focus:ring-2 focus:ring-[#1A237E]/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="donor-amount"
                    className="block text-xs font-semibold text-stone-700 mb-1"
                  >
                    {lang === 'hi' ? 'सहयोग राशि (₹ रुपये) *' : 'Contribution Amount (₹ INR) *'}
                  </label>
                  <input
                    id="donor-amount"
                    required
                    type="number"
                    min="100"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder={lang === 'hi' ? 'उदा. 5100' : 'e.g. 5100'}
                    className="w-full px-3.5 py-2.5 text-sm font-mono border border-stone-300 rounded-md focus:outline-none focus:border-[#1A237E] focus:ring-2 focus:ring-[#1A237E]/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="donor-utr"
                    className="block text-xs font-semibold text-stone-700 mb-1"
                  >
                    {lang === 'hi'
                      ? 'यूटीआर / लेन-देन संदर्भ (यदि भुगतान हो चुका है)'
                      : 'UTR / Transaction Reference (if transferred)'}
                  </label>
                  <input
                    id="donor-utr"
                    type="text"
                    value={utrRef}
                    onChange={(e) => setUtrRef(e.target.value)}
                    placeholder={lang === 'hi' ? 'नेफ्ट / यूपीआई / आईएमपीएस संदर्भ' : 'NEFT / UPI / IMPS Ref'}
                    className="w-full px-3.5 py-2.5 text-sm font-mono border border-stone-300 rounded-md focus:outline-none focus:border-[#1A237E] focus:ring-2 focus:ring-[#1A237E]/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="donor-purpose"
                  className="block text-xs font-semibold text-stone-700 mb-1"
                >
                  {lang === 'hi' ? 'सहयोग का उद्देश्य' : 'Intended Cause'}
                </label>
                <select
                  id="donor-purpose"
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-stone-300 rounded-md focus:outline-none focus:border-[#1A237E] focus:ring-2 focus:ring-[#1A237E]/20"
                >
                  <option value="General Social Welfare">
                    {lang === 'hi' ? 'सामान्य सामाजिक कल्याण कोष' : 'General Social Welfare'}
                  </option>
                  <option value="Mani Nagendra Singh Sainik School">
                    {lang === 'hi'
                      ? 'मणिनागेंद्र सिंह सैनिक स्कूल'
                      : 'Mani Nagendra Singh Sainik School'}
                  </option>
                  <option value="Free Medical & Cataract Eye Camps">
                    {lang === 'hi'
                      ? 'निःशुल्क चिकित्सा एवं मोतियाबिंद नेत्र शिविर'
                      : 'Free Medical & Cataract Eye Camps'}
                  </option>
                  <option value="Vidhayak Pathshala & Student Support">
                    {lang === 'hi'
                      ? 'विधायक पाठशाला एवं छात्र सहायता'
                      : 'Vidhayak Pathshala & Student Support'}
                  </option>
                  <option value="Singri River & Maa Narmada Conservation">
                    {lang === 'hi'
                      ? 'सींगरी नदी एवं माँ नर्मदा संरक्षण'
                      : 'Singri River & Maa Narmada Conservation'}
                  </option>
                  <option value="Rural Sports & Kabaddi Camp">
                    {lang === 'hi'
                      ? 'ग्रामीण खेल एवं कबड्डी प्रशिक्षण शिविर'
                      : 'Rural Sports & Kabaddi Camp'}
                  </option>
                </select>
              </div>

              {submitError && (
                <p className="text-xs font-medium text-[#C62828] bg-red-50 border border-red-200 rounded-md px-3 py-2">
                  {submitError}
                </p>
              )}

              <div className="pt-3 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="px-4 py-2.5 text-sm font-medium text-stone-700 hover:bg-stone-100 rounded-md cursor-pointer"
                >
                  {lang === 'hi' ? 'रद्द करें' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#E65100] hover:bg-[#BF360C] disabled:opacity-60 rounded-md transition-colors cursor-pointer"
                >
                  {isSubmitting
                    ? lang === 'hi'
                      ? 'सहेजा जा रहा है...'
                      : 'Submitting...'
                    : lang === 'hi'
                      ? 'रसीद अनुरोध जमा करें'
                      : 'Submit Receipt Request'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
