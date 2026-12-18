import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  where,
} from 'firebase/firestore';
import { BarChart3, CalendarDays, Eye, RefreshCw, Users, X } from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../firebase';

interface DailyVisitRecord {
  date: string;
  count: number;
}

interface VisitorSummary {
  todayDate: string;
  todayCount: number;
  totalVisits: number;
}

interface VisitorCounterProps {
  lang: 'en' | 'hi';
}

const DATE_PATTERN = /^20[0-9]{2}-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$/;
const SESSION_KEY_PREFIX = 'mnsf_visit_recorded_';

function getIstDateString(): string {
  const formatted = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());

  if (DATE_PATTERN.test(formatted)) {
    return formatted;
  }

  const nowIst = new Date(Date.now() + 5.5 * 60 * 60 * 1000);
  return nowIst.toISOString().slice(0, 10);
}

function formatDisplayDate(dateStr: string, lang: 'en' | 'hi'): string {
  const [year, month, day] = dateStr.split('-').map(Number);
  if (!year || !month || !day) return dateStr;
  const dt = new Date(Date.UTC(year, month - 1, day));
  return new Intl.DateTimeFormat(lang === 'hi' ? 'hi-IN' : 'en-IN', {
    timeZone: 'UTC',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(dt);
}

let pendingInitPromise: Promise<VisitorSummary> | null = null;

async function recordOrFetchTodayVisit(): Promise<VisitorSummary> {
  const todayDate = getIstDateString();
  if (!DATE_PATTERN.test(todayDate)) {
    throw new Error('Invalid IST calendar date format.');
  }

  const sessionKey = `${SESSION_KEY_PREFIX}${todayDate}`;
  let alreadyRecorded = false;
  try {
    alreadyRecorded = window.sessionStorage.getItem(sessionKey) === '1';
  } catch {
    alreadyRecorded = false;
  }

  const dailyRef = doc(db, 'dailyVisits', todayDate);
  const statsRef = doc(db, 'siteStats', 'visitors');

  if (alreadyRecorded) {
    let dailyCount = 0;
    let totalVisits = 0;

    try {
      const dailySnap = await getDoc(dailyRef);
      if (dailySnap.exists()) {
        const rawCount = dailySnap.data().count;
        dailyCount = typeof rawCount === 'number' ? rawCount : 0;
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, `dailyVisits/${todayDate}`);
    }

    try {
      const statsSnap = await getDoc(statsRef);
      if (statsSnap.exists()) {
        const rawTotal = statsSnap.data().totalVisits;
        totalVisits = typeof rawTotal === 'number' ? rawTotal : 0;
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, 'siteStats/visitors');
    }

    return {
      todayDate,
      todayCount: dailyCount,
      totalVisits,
    };
  }

  try {
    const result = await runTransaction(db, async (tx) => {
      const [dailySnap, statsSnap] = await Promise.all([
        tx.get(dailyRef),
        tx.get(statsRef),
      ]);

      const currentDaily =
        dailySnap.exists() && typeof dailySnap.data().count === 'number'
          ? Math.floor(dailySnap.data().count)
          : 0;
      const currentTotal =
        statsSnap.exists() && typeof statsSnap.data().totalVisits === 'number'
          ? Math.floor(statsSnap.data().totalVisits)
          : 0;

      const nextDaily = currentDaily + 1;
      const nextTotal = currentTotal + 1;

      if (dailySnap.exists()) {
        tx.update(dailyRef, {
          count: nextDaily,
          updatedAt: serverTimestamp(),
        });
      } else {
        tx.set(dailyRef, {
          date: todayDate,
          count: 1,
          updatedAt: serverTimestamp(),
        });
      }

      if (statsSnap.exists()) {
        tx.update(statsRef, {
          totalVisits: nextTotal,
          lastVisitDate: todayDate,
          updatedAt: serverTimestamp(),
        });
      } else {
        tx.set(statsRef, {
          totalVisits: 1,
          lastVisitDate: todayDate,
          updatedAt: serverTimestamp(),
        });
      }

      return {
        todayDate,
        todayCount: nextDaily,
        totalVisits: nextTotal,
      };
    });

    try {
      window.sessionStorage.setItem(sessionKey, '1');
    } catch {
      // Ignore storage restriction in private iframes
    }

    return result;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `dailyVisits/${todayDate}`);
  }
}

async function fetchRecentDailyVisits(): Promise<DailyVisitRecord[]> {
  const path = 'dailyVisits';
  try {
    const visitsQuery = query(
      collection(db, path),
      where('date', '>=', '2023-01-01'),
      orderBy('date', 'desc'),
      limit(30)
    );
    const snapshot = await getDocs(visitsQuery);
    const rows: DailyVisitRecord[] = [];
    snapshot.forEach((docSnap) => {
      const data = docSnap.data();
      if (typeof data.date === 'string' && typeof data.count === 'number') {
        rows.push({
          date: data.date,
          count: data.count,
        });
      }
    });
    return rows;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export function VisitorCounter({ lang }: VisitorCounterProps) {
  const [summary, setSummary] = useState<VisitorSummary>(() => ({
    todayDate: getIstDateString(),
    todayCount: 0,
    totalVisits: 0,
  }));
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);

  const [reportOpen, setReportOpen] = useState(false);
  const [dailyHistory, setDailyHistory] = useState<DailyVisitRecord[]>([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [historyError, setHistoryError] = useState(false);

  useEffect(() => {
    let active = true;

    if (!pendingInitPromise) {
      pendingInitPromise = recordOrFetchTodayVisit();
    }

    pendingInitPromise
      .then((res) => {
        if (!active) return;
        setSummary(res);
        setLoadFailed(false);
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        pendingInitPromise = null;
        setLoadFailed(true);
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const loadDailyReport = useCallback(async () => {
    setHistoryLoading(true);
    setHistoryError(false);
    try {
      const [rows, statsSnap] = await Promise.all([
        fetchRecentDailyVisits(),
        getDoc(doc(db, 'siteStats', 'visitors')).catch((err) => {
          handleFirestoreError(err, OperationType.GET, 'siteStats/visitors');
        }),
      ]);
      setDailyHistory(rows);

      const todayDate = getIstDateString();
      const todayEntry = rows.find((r) => r.date === todayDate);
      const latestTotal =
        statsSnap.exists() && typeof statsSnap.data().totalVisits === 'number'
          ? statsSnap.data().totalVisits
          : summary.totalVisits;

      setSummary({
        todayDate,
        todayCount: todayEntry ? todayEntry.count : summary.todayCount,
        totalVisits: latestTotal,
      });
    } catch {
      setHistoryError(true);
    } finally {
      setHistoryLoading(false);
    }
  }, [summary.todayCount, summary.totalVisits]);

  const handleOpenReport = () => {
    setReportOpen(true);
    void loadDailyReport();
  };

  useEffect(() => {
    if (!reportOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setReportOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [reportOpen]);

  const maxDailyCount = useMemo(() => {
    return dailyHistory.reduce((max, row) => (row.count > max ? row.count : max), 1);
  }, [dailyHistory]);

  const last7DaysTotal = useMemo(() => {
    return dailyHistory.slice(0, 7).reduce((sum, row) => sum + row.count, 0);
  }, [dailyHistory]);

  const dailyAverage = useMemo(() => {
    if (dailyHistory.length === 0) return 0;
    const sum = dailyHistory.reduce((acc, row) => acc + row.count, 0);
    return Math.round(sum / dailyHistory.length);
  }, [dailyHistory]);

  const numberFormatter = useMemo(
    () => new Intl.NumberFormat(lang === 'hi' ? 'hi-IN' : 'en-IN'),
    [lang]
  );

  return (
    <>
      <div className="mt-10 rounded-xl bg-white/[0.06] border border-white/15 px-5 py-4 sm:px-6 sm:py-5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#FFB300]/15 border border-[#FFB300]/30 flex items-center justify-center shrink-0">
              <Eye className="w-5 h-5 text-[#FFB300]" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#FFB300]">
                {lang === 'hi' ? 'वेबसाइट विज़िटर काउंटर' : 'Website Visitor Counter'}
              </p>
              <p className="mt-0.5 text-xs text-white/75">
                {lang === 'hi'
                  ? `आज की तिथि (भारतीय समय): ${formatDisplayDate(summary.todayDate, 'hi')}`
                  : `Today (IST): ${formatDisplayDate(summary.todayDate, 'en')}`}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 sm:gap-8">
            <div className="flex items-center gap-3">
              <CalendarDays className="w-4 h-4 text-[#FFB300] shrink-0" aria-hidden="true" />
              <div>
                <p className="text-[11px] uppercase tracking-wider text-white/65">
                  {lang === 'hi' ? 'आज के विज़िटर्स' : "Today's Visitors"}
                </p>
                <p className="text-xl font-extrabold text-white tabular-nums leading-tight">
                  {loading
                    ? '—'
                    : loadFailed
                      ? lang === 'hi'
                        ? 'उपलब्ध नहीं'
                        : 'N/A'
                      : numberFormatter.format(summary.todayCount)}
                </p>
              </div>
            </div>

            <div className="h-8 w-px bg-white/15 hidden sm:block" aria-hidden="true" />

            <div className="flex items-center gap-3">
              <Users className="w-4 h-4 text-[#FFB300] shrink-0" aria-hidden="true" />
              <div>
                <p className="text-[11px] uppercase tracking-wider text-white/65">
                  {lang === 'hi' ? 'कुल विज़िटर्स' : 'Total Visitors'}
                </p>
                <p className="text-xl font-extrabold text-white tabular-nums leading-tight">
                  {loading
                    ? '—'
                    : loadFailed
                      ? lang === 'hi'
                        ? 'उपलब्ध नहीं'
                        : 'N/A'
                      : numberFormatter.format(summary.totalVisits)}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleOpenReport}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#E65100] hover:bg-[#BF360C] rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              <BarChart3 className="w-4 h-4" aria-hidden="true" />
              <span>{lang === 'hi' ? 'दैनिक रिपोर्ट देखें' : 'Daily Report'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* DAILY VISITOR REPORT MODAL */}
      {reportOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="visitor-report-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setReportOpen(false);
          }}
        >
          <div className="w-full max-w-2xl bg-white text-[#18181B] rounded-xl shadow-2xl border border-stone-200 overflow-hidden max-h-[88vh] flex flex-col">
            {/* Header */}
            <div className="px-6 py-5 bg-[#1A237E] text-white flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-wider uppercase text-[#FFB300]">
                  {lang === 'hi'
                    ? 'मणिनागेंद्र सिंह फाउंडेशन · विज़िटर आंकड़े'
                    : 'Mani Nagendra Singh Foundation · Visitor Analytics'}
                </p>
                <h3 id="visitor-report-title" className="mt-1 text-xl font-extrabold">
                  {lang === 'hi'
                    ? 'दैनिक वेबसाइट विज़िटर रिपोर्ट (पिछले 30 दिन)'
                    : 'Daily Website Visitor Report (Last 30 Days)'}
                </h3>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => void loadDailyReport()}
                  disabled={historyLoading}
                  title={lang === 'hi' ? 'रिफ्रेश करें' : 'Refresh report'}
                  className="p-2 rounded-md bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer disabled:opacity-50"
                >
                  <RefreshCw
                    className={`w-4 h-4 ${historyLoading ? 'animate-spin' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => setReportOpen(false)}
                  aria-label="Close daily visitor report"
                  className="p-2 rounded-md bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Summary KPI Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-5 bg-[#F4F2EE] border-b border-stone-200">
              <div className="bg-white border border-stone-200 rounded-lg p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                  {lang === 'hi' ? 'आज के विज़िट' : 'Today'}
                </p>
                <p className="mt-1 text-2xl font-extrabold text-[#E65100] tabular-nums">
                  {numberFormatter.format(summary.todayCount)}
                </p>
              </div>
              <div className="bg-white border border-stone-200 rounded-lg p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                  {lang === 'hi' ? 'पिछले 7 दिन' : 'Last 7 Days'}
                </p>
                <p className="mt-1 text-2xl font-extrabold text-[#1A237E] tabular-nums">
                  {numberFormatter.format(last7DaysTotal)}
                </p>
              </div>
              <div className="bg-white border border-stone-200 rounded-lg p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                  {lang === 'hi' ? 'दैनिक औसत' : 'Daily Average'}
                </p>
                <p className="mt-1 text-2xl font-extrabold text-[#2E7D32] tabular-nums">
                  {numberFormatter.format(dailyAverage)}
                </p>
              </div>
              <div className="bg-white border border-stone-200 rounded-lg p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                  {lang === 'hi' ? 'कुल विज़िटर्स' : 'All-Time Total'}
                </p>
                <p className="mt-1 text-2xl font-extrabold text-stone-900 tabular-nums">
                  {numberFormatter.format(summary.totalVisits)}
                </p>
              </div>
            </div>

            {/* Day-by-Day Table */}
            <div className="p-5 overflow-y-auto flex-1">
              {historyLoading ? (
                <div className="py-12 text-center text-sm text-stone-500">
                  {lang === 'hi'
                    ? 'दैनिक विज़िटर आंकड़े लोड हो रहे हैं...'
                    : 'Loading daily visitor records...'}
                </div>
              ) : historyError ? (
                <div className="py-10 text-center">
                  <p className="text-sm text-stone-600">
                    {lang === 'hi'
                      ? 'अभी विज़िटर रिपोर्ट लोड नहीं हो सकी। कृपया पुनः प्रयास करें।'
                      : 'Unable to load the daily visitor report right now. Please try again.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => void loadDailyReport()}
                    className="mt-4 px-4 py-2 text-xs font-semibold text-white bg-[#1A237E] hover:bg-[#111859] rounded-md cursor-pointer"
                  >
                    {lang === 'hi' ? 'पुनः प्रयास करें' : 'Retry'}
                  </button>
                </div>
              ) : dailyHistory.length === 0 ? (
                <div className="py-12 text-center text-sm text-stone-500">
                  {lang === 'hi'
                    ? 'अभी तक कोई दैनिक रिकॉर्ड उपलब्ध नहीं है।'
                    : 'No daily visitor records available yet.'}
                </div>
              ) : (
                <div className="border border-stone-200 rounded-lg overflow-hidden">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-stone-50 border-b border-stone-200 text-xs font-semibold uppercase tracking-wider text-stone-600">
                        <th className="py-3 px-4">
                          {lang === 'hi' ? 'दिनांक' : 'Date (IST)'}
                        </th>
                        <th className="py-3 px-4 w-1/2">
                          {lang === 'hi' ? 'दैनिक गतिविधि' : 'Daily Volume'}
                        </th>
                        <th className="py-3 px-4 text-right">
                          {lang === 'hi' ? 'विज़िटर्स' : 'Visitors'}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100 text-sm">
                      {dailyHistory.map((row) => {
                        const isToday = row.date === summary.todayDate;
                        const pct = Math.max(6, Math.round((row.count / maxDailyCount) * 100));
                        return (
                          <tr
                            key={row.date}
                            className={isToday ? 'bg-amber-50/60' : 'hover:bg-stone-50'}
                          >
                            <td className="py-3 px-4 font-medium text-stone-900 whitespace-nowrap">
                              <span>{formatDisplayDate(row.date, lang)}</span>
                              {isToday && (
                                <span className="ml-2 text-[11px] font-bold uppercase tracking-wide text-[#E65100]">
                                  {lang === 'hi' ? '(आज)' : '(Today)'}
                                </span>
                              )}
                            </td>
                            <td className="py-3 px-4">
                              <div className="h-2.5 w-full bg-stone-100 rounded-sm overflow-hidden">
                                <div
                                  className={`h-full rounded-sm ${
                                    isToday ? 'bg-[#E65100]' : 'bg-[#1A237E]'
                                  }`}
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                            </td>
                            <td className="py-3 px-4 text-right font-bold text-stone-900 tabular-nums whitespace-nowrap">
                              {numberFormatter.format(row.count)}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
              <p className="mt-4 text-xs text-stone-500">
                {lang === 'hi'
                  ? 'नोट: प्रत्येक ब्राउज़र सत्र के लिए प्रतिदिन एक विज़िट (भारतीय मानक समय) के आधार पर सुरक्षित रूप से गिनी जाती है।'
                  : 'Note: Counts are recorded per browser session according to Indian Standard Time (IST).'}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
