import { useEffect, useState } from 'react';
import { Check, Copy, FileCheck2, Landmark, Link2, Share2, ShieldCheck, Smartphone } from 'lucide-react';
import { type BankAccountInfo } from '../data/foundationData';
import { useCms } from '../context/CmsContext';

interface DonationSectionProps {
  lang: 'en' | 'hi';
  onOpenReceiptModal: (accountId?: string) => void;
}

export function DonationSection({ lang, onOpenReceiptModal }: DonationSectionProps) {
  const { bankAccounts: BANK_ACCOUNTS, orgInfo: ORGANIZATION_INFO } = useCms();
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [highlightedAccountId, setHighlightedAccountId] = useState<string | null>(null);

  useEffect(() => {
    let clearTimer: number | undefined;
    let scrollTimer: number | undefined;

    const syncFromHash = () => {
      const hash = window.location.hash;
      const matched = BANK_ACCOUNTS.find((acc) => hash === `#donate-${acc.id}`);
      if (matched) {
        setHighlightedAccountId(matched.id);
        scrollTimer = window.setTimeout(() => {
          const el = document.getElementById(`donate-${matched.id}`);
          if (el) {
            el.scrollIntoView({ behavior: 'instant' as ScrollBehavior, block: 'start' });
          }
        }, 60);
        window.clearTimeout(clearTimer);
        clearTimer = window.setTimeout(() => {
          setHighlightedAccountId((prev) => (prev === matched.id ? null : prev));
        }, 4000);
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => {
      window.clearTimeout(scrollTimer);
      window.clearTimeout(clearTimer);
      window.removeEventListener('hashchange', syncFromHash);
    };
  }, [BANK_ACCOUNTS]);

  const showTemporaryFeedback = (key: string) => {
    setCopiedId(key);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === key ? null : prev));
    }, 2400);
  };

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showTemporaryFeedback(key);
    } catch {
      const el = document.createElement('textarea');
      el.value = text;
      el.setAttribute('readonly', '');
      el.style.position = 'fixed';
      el.style.opacity = '0';
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      showTemporaryFeedback(key);
    }
  };

  const getShareUrl = (anchor: string) => {
    if (typeof window !== 'undefined' && window.location?.origin) {
      return `${window.location.origin}${window.location.pathname}#${anchor}`;
    }
    return `https://${ORGANIZATION_INFO.domain}/#${anchor}`;
  };

  const formatFullAccountText = (acc: BankAccountInfo, includeLink = false) => {
    const shareUrl = getShareUrl(`donate-${acc.id}`);
    if (lang === 'hi') {
      const lines = [
        'मणिनागेंद्र सिंह फाउंडेशन — आधिकारिक बैंक खाता विवरण',
        `उद्देश्य: ${acc.purposeHi}`,
        `खाताधारक का नाम: ${acc.accountName}`,
        `बैंक एवं शाखा: ${acc.bankNameHi}, ${acc.branchHi}`,
        `खाता संख्या: ${acc.accountNumber}`,
        `आईएफएससी कोड: ${acc.ifsc}`,
        'आयकर छूट: धारा 12A एवं 80G प्रमाणित',
      ];
      if (includeLink) {
        lines.push(`सीधा लिंक: ${shareUrl}`);
      }
      return lines.join('\n');
    }

    const lines = [
      'Mani Nagendra Singh Foundation — Official Bank Details',
      `Purpose: ${acc.purposeEn}`,
      `Account Name: ${acc.accountName}`,
      `Bank: ${acc.bankName}, ${acc.branch}`,
      `Account Number: ${acc.accountNumber}`,
      `IFSC Code: ${acc.ifsc}`,
      `Tax Status: ${ORGANIZATION_INFO.taxStatus}`,
    ];
    if (includeLink) {
      lines.push(`Direct Link: ${shareUrl}`);
    }
    return lines.join('\n');
  };

  const buildWhatsAppShareUrl = (acc: BankAccountInfo) => {
    const message = formatFullAccountText(acc, true);
    return `https://wa.me/?text=${encodeURIComponent(message)}`;
  };

  const handlePlatformShare = async (acc: BankAccountInfo) => {
    const shareKey = `share-${acc.id}`;
    const url = getShareUrl(`donate-${acc.id}`);
    const title =
      lang === 'hi'
        ? `मणिनागेंद्र सिंह फाउंडेशन — ${acc.purposeHi}`
        : `Mani Nagendra Singh Foundation — ${acc.purposeEn}`;
    const text = formatFullAccountText(acc, false);

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({ title, text, url });
        showTemporaryFeedback(shareKey);
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
      }
    }

    await copyText(shareKey, formatFullAccountText(acc, true));
  };

  return (
    <section id="donate" className="py-16 lg:py-24 bg-[#FAFAFA] border-b border-stone-200 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wider text-[#2E7D32]">
              {lang === 'hi'
                ? '06. पारदर्शी सहयोग एवं आयकर छूट (80G एवं 12A)'
                : '06. Transparent Donations & Tax Exemption'}
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1A237E] tracking-tight">
              {lang === 'hi'
                ? 'सहयोग एवं दान — आयकर अधिनियम धारा 12A एवं 80G के अंतर्गत कर-मुक्त'
                : 'Support Our Mission With Complete Transparency'}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-stone-600 leading-relaxed">
              {lang === 'hi'
                ? 'मणिनागेंद्र सिंह फाउंडेशन को दिया गया प्रत्येक योगदान आयकर अधिनियम की धारा 80G एवं 12A के अंतर्गत कर छूट हेतु पात्र है। बैंक ट्रांसफर के पश्चात आधिकारिक 80G रसीद प्राप्त करने के लिए नीचे विवरण दर्ज करें।'
                : 'All voluntary contributions to Mani Nagendra Singh Foundation qualify for income tax deduction under Section 80G and Section 12A of the Income Tax Act. Transfer directly to the designated HDFC Bank account and request your official 80G tax receipt.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenReceiptModal('general-fund')}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#E65100] hover:bg-[#BF360C] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#E65100]"
          >
            <FileCheck2 className="w-4 h-4" aria-hidden="true" />
            {lang === 'hi' ? '80G रसीद / दान पूछताछ दर्ज करें' : 'Request 80G Donation Receipt'}
          </button>
        </div>

        {/* Statutory Trust Strip */}
        <div className="mt-8 bg-white border border-stone-200 rounded-xl px-6 py-4 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm">
          <div className="flex items-center gap-2.5 text-[#2E7D32] font-semibold">
            <ShieldCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>
              {lang === 'hi'
                ? 'धारा 12A एवं 80G आयकर छूट प्राप्त · नीति आयोग दर्पण पंजीकृत'
                : 'Certified under Section 12A & 80G · NITI Aayog NGO Darpan Verified'}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-stone-600">
            <span className="font-mono">
              {lang === 'hi'
                ? `पंजीकरण: ${ORGANIZATION_INFO.registrationNo}`
                : `Reg: ${ORGANIZATION_INFO.registrationNo}`}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">
              {lang === 'hi'
                ? `आईडी: ${ORGANIZATION_INFO.nitiAayogId}`
                : `ID: ${ORGANIZATION_INFO.nitiAayogId}`}
            </span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <button
              type="button"
              onClick={() => copyText('donate-page-link', getShareUrl('donate'))}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-[#1A237E] bg-stone-100 hover:bg-stone-200 rounded transition-colors cursor-pointer"
            >
              {copiedId === 'donate-page-link' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#2E7D32]" aria-hidden="true" />
                  <span className="text-[#2E7D32]">
                    {lang === 'hi' ? 'दान पेज लिंक कॉपी हुआ' : 'Donation Link Copied'}
                  </span>
                </>
              ) : (
                <>
                  <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{lang === 'hi' ? 'दान पेज लिंक कॉपी करें' : 'Copy Donation Link'}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Honest Mobile Banking / UPI "To Bank Account" Transfer Guide (No Fake UPI VPA) */}
        <div className="mt-6 bg-[#FFF8EC] border border-[#FFB300]/50 rounded-xl px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Smartphone className="w-5 h-5 text-[#E65100] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-xs sm:text-sm space-y-1">
              <p className="font-bold text-[#9A3412]">
                {lang === 'hi'
                  ? 'PhonePe / Google Pay / Paytm से आसान बैंक ट्रांसफर (UPI "To Bank Account")'
                  : 'Instant Transfer via PhonePe / Google Pay / Paytm ("To Bank Account")'}
              </p>
              <p className="text-stone-700 leading-relaxed">
                {lang === 'hi'
                  ? 'किसी भी UPI ऐप में "To Bank Account / Bank Transfer" चुनें और नीचे दिए गए खाते की संख्या व IFSC कोड (HDFC0003737) को एक क्लिक में कॉपी कर सीधे सुरक्षित सहयोग भेजें। सहयोग के बाद UTR संदर्भ सहित 80G रसीद अवश्य दर्ज करें।'
                  : 'Open any UPI app, select "To Bank Account / Bank Transfer", and copy the verified HDFC Account Number & IFSC (HDFC0003737) below in one tap. After transferring, submit your UTR reference to receive your 80G tax receipt.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => copyText('quick-ifsc', BANK_ACCOUNTS[0].ifsc)}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#1A237E] bg-white hover:bg-stone-50 border border-[#FFB300]/60 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {copiedId === 'quick-ifsc' ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#2E7D32]" aria-hidden="true" />
                <span className="text-[#2E7D32]">
                  {lang === 'hi' ? 'IFSC कॉपी हुआ' : 'IFSC Copied'}
                </span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {lang === 'hi'
                    ? `IFSC कॉपी करें (${BANK_ACCOUNTS[0].ifsc})`
                    : `Copy IFSC (${BANK_ACCOUNTS[0].ifsc})`}
                </span>
              </>
            )}
          </button>
        </div>

        {/* Two Official HDFC Bank Accounts */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {BANK_ACCOUNTS.map((account, idx) => {
            const isPrimary = idx === 0;
            const fullCopyKey = `full-${account.id}`;
            const accNumCopyKey = `num-${account.id}`;
            const ifscCopyKey = `ifsc-${account.id}`;
            const linkCopyKey = `link-${account.id}`;
            const shareKey = `share-${account.id}`;
            const isHighlighted = highlightedAccountId === account.id;

            return (
              <div
                key={account.id}
                id={`donate-${account.id}`}
                className={`scroll-mt-24 bg-white border rounded-xl p-6 sm:p-8 flex flex-col justify-between transition-all ${
                  isHighlighted
                    ? 'border-[#E65100] ring-2 ring-[#E65100]/25'
                    : 'border-stone-200'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4 pb-5 border-b border-stone-200">
                    <div>
                      <p
                        className={`text-xs font-semibold ${
                          isPrimary ? 'text-[#E65100]' : 'text-[#1A237E]'
                        }`}
                      >
                        {isPrimary
                          ? lang === 'hi'
                            ? 'मुख्य सामाजिक कल्याण खाता'
                            : 'Primary Social Welfare Account'
                          : lang === 'hi'
                            ? 'समर्पित सैनिक स्कूल खाता'
                            : 'Dedicated Sainik School Account'}
                      </p>
                      <h3 className="mt-1 text-lg sm:text-xl font-bold text-[#1A237E]">
                        {lang === 'hi' ? account.purposeHi : account.purposeEn}
                      </h3>
                    </div>
                    <Landmark className="w-6 h-6 text-stone-400 shrink-0" aria-hidden="true" />
                  </div>

                  <dl className="mt-5 divide-y divide-stone-100 text-sm">
                    <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                      <dt className="text-stone-500">
                        {lang === 'hi' ? 'खाताधारक का नाम' : 'Account Name'}
                      </dt>
                      <dd className="font-bold text-stone-900 sm:text-right">
                        {account.accountName}
                      </dd>
                    </div>
                    <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                      <dt className="text-stone-500">
                        {lang === 'hi' ? 'बैंक एवं शाखा' : 'Bank & Branch'}
                      </dt>
                      <dd className="font-medium text-stone-800 sm:text-right">
                        {lang === 'hi'
                          ? `${account.bankNameHi}, ${account.branchHi}`
                          : `${account.bankName}, ${account.branch}`}
                      </dd>
                    </div>
                    <div className="py-3 flex items-center justify-between gap-3">
                      <div>
                        <dt className="text-stone-500">
                          {lang === 'hi' ? 'खाता संख्या' : 'Account Number'}
                        </dt>
                        <dd className="mt-0.5 font-mono text-base font-bold text-[#1A237E] tabular-nums tracking-wide">
                          {account.accountNumber}
                        </dd>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyText(accNumCopyKey, account.accountNumber)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-stone-700 bg-stone-100 hover:bg-stone-200 rounded transition-colors cursor-pointer shrink-0"
                      >
                        {copiedId === accNumCopyKey ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#2E7D32]" aria-hidden="true" />
                            <span>{lang === 'hi' ? 'कॉपी हुआ' : 'Copied'}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{lang === 'hi' ? 'खाता कॉपी करें' : 'Copy A/c'}</span>
                          </>
                        )}
                      </button>
                    </div>
                    <div className="py-3 flex items-center justify-between gap-3">
                      <div>
                        <dt className="text-stone-500">
                          {lang === 'hi' ? 'आईएफएससी कोड' : 'IFSC Code'}
                        </dt>
                        <dd className="mt-0.5 font-mono text-base font-bold text-[#1A237E] tracking-wide">
                          {account.ifsc}
                        </dd>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyText(ifscCopyKey, account.ifsc)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-stone-700 bg-stone-100 hover:bg-stone-200 rounded transition-colors cursor-pointer shrink-0"
                      >
                        {copiedId === ifscCopyKey ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#2E7D32]" aria-hidden="true" />
                            <span>{lang === 'hi' ? 'कॉपी हुआ' : 'Copied'}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{lang === 'hi' ? 'कोड कॉपी करें' : 'Copy IFSC'}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </dl>

                  <p className="mt-4 text-xs text-stone-600 leading-relaxed">
                    {lang === 'hi' ? account.noteHi : account.noteEn}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-stone-200 space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => copyText(fullCopyKey, formatFullAccountText(account, true))}
                      className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        copiedId === fullCopyKey
                          ? 'bg-[#2E7D32] text-white'
                          : 'bg-[#1A237E] hover:bg-[#111859] text-white'
                      }`}
                    >
                      {copiedId === fullCopyKey ? (
                        <>
                          <Check className="w-4 h-4" aria-hidden="true" />
                          <span>{lang === 'hi' ? 'विवरण कॉपी हो गया' : 'Account Details Copied'}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" aria-hidden="true" />
                          <span>{lang === 'hi' ? 'पूरा खाता विवरण कॉपी करें' : 'Copy Account Details'}</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenReceiptModal(account.id)}
                      className="px-4 py-2.5 text-sm font-semibold text-[#E65100] border border-[#E65100]/40 hover:bg-[#E65100]/5 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {lang === 'hi' ? 'रसीद अनुरोध' : 'Request Receipt'}
                    </button>
                  </div>

                  {/* Direct Shareable Link & WhatsApp / Cross-Platform Share Bar */}
                  <div className="pt-3 border-t border-stone-100">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500 mb-2">
                      {lang === 'hi'
                        ? 'खाता विवरण सीधे शेयर करें'
                        : 'Share Account Details Directly'}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <a
                        href={buildWhatsAppShareUrl(account)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#166534] bg-[#F0FDF4] hover:bg-[#DCFCE7] border border-[#BBF7D0] rounded-md transition-colors whitespace-nowrap"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          className="w-3.5 h-3.5 fill-current shrink-0"
                          aria-hidden="true"
                        >
                          <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.95L0 24l6.33-1.66a11.85 11.85 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42zm-8.46 18.3h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.84 9.84 0 0 1-1.51-5.24c0-5.45 4.44-9.89 9.91-9.89 2.64 0 5.13 1.03 7 2.9a9.82 9.82 0 0 1 2.9 7c0 5.45-4.44 9.87-9.89 9.87zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
                        </svg>
                        <span>{lang === 'hi' ? 'व्हाट्सएप पर शेयर' : 'Share on WhatsApp'}</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => copyText(linkCopyKey, getShareUrl(`donate-${account.id}`))}
                        className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                          copiedId === linkCopyKey
                            ? 'text-[#166534] bg-[#F0FDF4] border-[#BBF7D0]'
                            : 'text-stone-700 bg-stone-50 hover:bg-stone-100 border-stone-200'
                        }`}
                      >
                        {copiedId === linkCopyKey ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#2E7D32] shrink-0" aria-hidden="true" />
                            <span>{lang === 'hi' ? 'लिंक कॉपी हुआ' : 'Link Copied'}</span>
                          </>
                        ) : (
                          <>
                            <Link2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{lang === 'hi' ? 'शेयर लिंक कॉपी' : 'Copy Share Link'}</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => handlePlatformShare(account)}
                        className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                          copiedId === shareKey
                            ? 'text-[#166534] bg-[#F0FDF4] border-[#BBF7D0]'
                            : 'text-[#1A237E] bg-[#EEF2FF]/70 hover:bg-[#E0E7FF] border-[#C7D2FE]'
                        }`}
                      >
                        {copiedId === shareKey ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#2E7D32] shrink-0" aria-hidden="true" />
                            <span>{lang === 'hi' ? 'शेयर हेतु कॉपी हुआ' : 'Copied to Share'}</span>
                          </>
                        ) : (
                          <>
                            <Share2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{lang === 'hi' ? 'अन्य पर शेयर करें' : 'Share Elsewhere'}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
