import { type FormEvent, type ReactNode, useEffect, useRef, useState } from 'react';
import { RotateCcw, Send, X } from 'lucide-react';
import balRamAvatarUrl from '../assets/images/bal_ram_avatar_1797410259412.jpg';

interface RamjiAssistantProps {
  lang: 'en' | 'hi';
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  isError?: boolean;
}

const INITIAL_GREETING = {
  hi: 'सादर प्रणाम जी! मैं रामजी हूँ। आप मुझसे नरसिंह खेल महोत्सव 2026-27, मणिनागेंद्र सिंह सैनिक स्कूल, विधायक पाठशाला, स्वयंसेवक डिजिटल कार्ड या फाउंडेशन के फेसबुक अपडेट्स के बारे में हिन्दी अथवा अंग्रेज़ी में विनम्रतापूर्वक पूछ सकते हैं।',
  en: 'Warm greetings! I am Ramji. Feel free to ask me in English or Hindi about Narsingh Khel Mahotsav 2026-27, Mani Nagendra Singh Sainik School, Vidhayak Pathshala, Volunteer Digital Cards, or Foundation Facebook updates.',
} as const;

const SUGGESTED_PROMPTS = {
  hi: [
    'नरसिंह खेल महोत्सव 2026-27 की जानकारी दें',
    'मणिनागेंद्र सिंह सैनिक स्कूल के बारे में बताएं',
    'स्वयंसेवक डिजिटल कार्ड कैसे बनेगा?',
    'फाउंडेशन के फेसबुक अपडेट्स व प्रमुख कार्य बताएं',
  ],
  en: [
    'Tell me about Narsingh Khel Mahotsav 2026-27',
    'Tell me about Mani Nagendra Singh Sainik School',
    'How to get a Volunteer Digital Card?',
    'Share Foundation Facebook updates & works',
  ],
} as const;

function RamjiAvatarIcon({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <img
      src={balRamAvatarUrl}
      alt="रामजी सहायक"
      referrerPolicy="no-referrer"
      className={`${className} rounded-full object-cover border border-[#FFB300] bg-[#1A237E] select-none`}
    />
  );
}

function renderFormattedLine(line: string, lineKey: string): ReactNode[] {
  const tokenRegex = /(\*\*[^*]+\*\*|https?:\/\/[^\s)]+)/g;
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push(line.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(
        <strong key={`${lineKey}-b-${match.index}`} className="font-bold text-[#1A237E]">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith('http://') || token.startsWith('https://')) {
      parts.push(
        <a
          key={`${lineKey}-u-${match.index}`}
          href={token}
          target="_blank"
          rel="noopener noreferrer"
          className="underline text-[#E65100] hover:text-[#BF360C] break-all font-medium"
        >
          {token}
        </a>
      );
    }
    lastIndex = match.index + token.length;
  }

  if (lastIndex < line.length) {
    parts.push(line.slice(lastIndex));
  }

  return parts;
}

function FormattedMessageText({ text, isUser }: { text: string; isUser: boolean }) {
  if (isUser) {
    return <span className="whitespace-pre-wrap">{text}</span>;
  }

  const lines = text.split('\n');
  return (
    <div className="space-y-1 leading-relaxed">
      {lines.map((rawLine, idx) => {
        const line = rawLine.trim();
        if (!line) {
          return <div key={`sp-${idx}`} className="h-1" />;
        }
        return (
          <p key={`ln-${idx}`} className="break-words">
            {renderFormattedLine(rawLine, `ln-${idx}`)}
          </p>
        );
      })}
    </div>
  );
}

export function RamjiAssistant({ lang }: RamjiAssistantProps) {
  const isHi = lang === 'hi';
  // Clicking X minimizes the chat window back to the persistent bottom-right icon
  // so visitors can always reopen and chat with Ramji anytime.
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isSending, setIsSending] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      inputRef.current?.focus();
    }
  }, [isOpen, messages, isSending]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isSending) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const assistantId = `a-${Date.now() + 1}`;
    const historyPayload = messages
      .filter((m) => !m.isError)
      .slice(-8)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsSending(true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 20000);

    try {
      const response = await fetch('/api/ramji/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: historyPayload,
          uiLang: lang,
        }),
        signal: controller.signal,
      });

      const contentType = response.headers.get('content-type') || '';

      if (!response.ok || !contentType.includes('text/event-stream') || !response.body) {
        const data = (await response.json().catch(() => ({}))) as { reply?: string; error?: string };
        const fallbackErr =
          data.error ||
          (isHi
            ? 'क्षमा करें जी, अभी रामजी सेवा से जुड़ने में समस्या आ रही है। कृपया थोड़ी देर बाद प्रयास करें।'
            : 'Apologies, Ramji could not connect right now. Please try again in a moment.');
        setMessages((prev) => [
          ...prev,
          {
            id: `e-${Date.now()}`,
            role: 'assistant',
            text: fallbackErr,
            isError: true,
          },
        ]);
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let streamCreated = false;
      let streamError: string | null = null;

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const events = buffer.split('\n\n');
        buffer = events.pop() ?? '';

        for (const evt of events) {
          const lines = evt
            .split('\n')
            .filter((l) => l.startsWith('data: '))
            .map((l) => l.slice(6));

          for (const rawJson of lines) {
            let parsed: { delta?: string; done?: boolean; error?: string };
            try {
              parsed = JSON.parse(rawJson) as { delta?: string; done?: boolean; error?: string };
            } catch {
              continue;
            }

            if (parsed.error) {
              streamError = parsed.error;
              break;
            }

            if (parsed.delta) {
              if (!streamCreated) {
                streamCreated = true;
                setIsSending(false);
                setMessages((prev) => [
                  ...prev,
                  {
                    id: assistantId,
                    role: 'assistant',
                    text: parsed.delta as string,
                  },
                ]);
              } else {
                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === assistantId ? { ...m, text: m.text + (parsed.delta as string) } : m
                  )
                );
              }
            }
          }
        }
      }

      if (streamError) {
        setMessages((prev) => [
          ...prev,
          {
            id: `e-${Date.now()}`,
            role: 'assistant',
            text: streamError,
            isError: true,
          },
        ]);
      } else if (!streamCreated) {
        setMessages((prev) => [
          ...prev,
          {
            id: `e-${Date.now()}`,
            role: 'assistant',
            text: isHi
              ? 'क्षमा करें जी, उत्तर प्राप्त नहीं हो सका। कृपया पुनः प्रयास करें।'
              : 'Apologies, no response could be generated. Please try again.',
            isError: true,
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: 'assistant',
          text: isHi
            ? 'क्षमा करें जी, नेटवर्क विलंब के कारण उत्तर नहीं मिल सका। कृपया पुनः प्रयास करें।'
            : 'Apologies, the request timed out or lost connection. Please try again.',
          isError: true,
        },
      ]);
    } finally {
      window.clearTimeout(timeoutId);
      setIsSending(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(inputValue);
  };

  return (
    <div className="fixed bottom-20 right-3.5 lg:bottom-5 sm:right-5 z-40 flex flex-col items-end">
      {/* COMPACT EXPANDED CHATBOX (RIGHT CORNER) */}
      {isOpen && (
        <section
          aria-label={isHi ? 'रामजी डिजिटल सहायक चैटबॉट' : 'Ramji Digital Assistant Chat'}
          className="mb-2.5 w-[calc(100vw-1.75rem)] sm:w-[330px] h-[min(430px,calc(100vh-9.5rem))] lg:h-[min(430px,calc(100vh-5.5rem))] bg-white border border-[#1A237E]/25 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Compact Chatbox Header */}
          <div className="bg-gradient-to-r from-[#1A237E] via-[#212D94] to-[#E65100] px-3 py-2 text-white flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <RamjiAvatarIcon className="w-8 h-8 shrink-0" />
              <div className="min-w-0">
                <h2
                  className={`text-xs sm:text-sm font-extrabold leading-tight truncate ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {isHi ? 'रामजी · डिजिटल सहायक' : 'Ramji · Digital Assistant'}
                </h2>
                <p className="text-[10px] text-[#FFE082] truncate">
                  {isHi ? 'मणिनागेंद्र सिंह फाउंडेशन' : 'Mani Nagendra Singh Foundation'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-0.5 shrink-0">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={() => setMessages([])}
                  title={isHi ? 'नयी बातचीत शुरू करें' : 'Reset conversation'}
                  aria-label={isHi ? 'नयी बातचीत शुरू करें' : 'Reset conversation'}
                  className="w-7 h-7 rounded-full text-white/85 hover:text-white hover:bg-white/15 inline-flex items-center justify-center transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title={isHi ? 'चैट बंद करें' : 'Minimize chat'}
                aria-label={isHi ? 'चैट बंद करें' : 'Minimize chat'}
                className="w-7 h-7 rounded-full text-white/90 hover:text-white hover:bg-white/20 inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 overflow-y-auto p-3 space-y-2.5 bg-[#FAFAFA]">
            {/* Initial Polite Greeting */}
            <div className="flex items-start gap-2">
              <RamjiAvatarIcon className="w-6 h-6 shrink-0 mt-0.5" />
              <div
                className={`max-w-[85%] rounded-2xl rounded-tl-sm bg-white border border-stone-200 px-3 py-2 text-xs text-stone-800 shadow-2xs leading-relaxed ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                {isHi ? INITIAL_GREETING.hi : INITIAL_GREETING.en}
              </div>
            </div>

            {/* Compact Suggested Prompt Chips */}
            {messages.length === 0 && (
              <div className="pl-8 space-y-1 pt-0.5">
                <p className="text-[10px] font-semibold text-stone-500">
                  {isHi ? 'त्वरित प्रश्न:' : 'Quick questions:'}
                </p>
                <div className="flex flex-col gap-1">
                  {(isHi ? SUGGESTED_PROMPTS.hi : SUGGESTED_PROMPTS.en).map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className={`text-left px-2.5 py-1.5 text-[11px] font-medium text-[#1A237E] bg-[#EEF2FF] hover:bg-[#E0E7FF] border border-[#C7D2FE] rounded-lg transition-colors cursor-pointer ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Chat History */}
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex items-start gap-2 ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  {!isUser && <RamjiAvatarIcon className="w-6 h-6 shrink-0 mt-0.5" />}
                  <div
                    className={`max-w-[85%] rounded-2xl px-3 py-2 text-xs ${
                      isUser
                        ? 'rounded-tr-sm bg-[#1A237E] text-white'
                        : msg.isError
                          ? 'rounded-tl-sm bg-amber-50 border border-amber-200 text-amber-900'
                          : 'rounded-tl-sm bg-white border border-stone-200 text-stone-800 shadow-2xs'
                    }`}
                  >
                    <FormattedMessageText text={msg.text} isUser={isUser} />
                  </div>
                </div>
              );
            })}

            {/* Polite Typing Indicator */}
            {isSending && (
              <div className="flex items-start gap-2">
                <RamjiAvatarIcon className="w-6 h-6 shrink-0 mt-0.5" />
                <div className="rounded-2xl rounded-tl-sm bg-white border border-stone-200 px-3 py-2 text-[11px] text-stone-600">
                  {isHi ? 'रामजी उत्तर लिख रहे हैं...' : 'Ramji is typing...'}
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Compact Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="p-2.5 bg-white border-t border-stone-200 flex items-center gap-1.5 shrink-0"
          >
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={isSending}
              maxLength={1500}
              placeholder={
                isHi ? 'हिन्दी या अंग्रेज़ी में प्रश्न पूछें...' : 'Ask Ramji in English or Hindi...'
              }
              className="flex-1 px-3 py-2 text-xs bg-[#FAFAFA] border border-stone-300 rounded-lg focus:outline-none focus:border-[#1A237E] focus:ring-2 focus:ring-[#1A237E]/20 disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isSending || !inputValue.trim()}
              aria-label={isHi ? 'संदेश भेजें' : 'Send message'}
              className="w-9 h-9 rounded-lg bg-[#E65100] hover:bg-[#BF360C] disabled:opacity-50 text-white inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      {/* PERSISTENT COMPACT BOTTOM-RIGHT BAL-RAM LAUNCHER ICON (NEVER HIDDEN) */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        title={isHi ? 'रामजी से बात करें' : 'Chat with Ramji'}
        aria-label={isHi ? 'रामजी डिजिटल सहायक से बात करें' : 'Chat with Ramji Digital Assistant'}
        aria-expanded={isOpen}
        className="group relative flex flex-col items-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#E65100] rounded-full"
      >
        <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-full p-0.5 bg-gradient-to-br from-[#FFB300] via-[#E65100] to-[#1A237E] shadow-lg group-hover:shadow-xl group-hover:scale-105 transition-all duration-150">
          <img
            src={balRamAvatarUrl}
            alt={isHi ? 'बाल रामजी सहायक' : 'Ramji Assistant'}
            referrerPolicy="no-referrer"
            className="w-full h-full rounded-full object-cover bg-[#1A237E]"
          />
        </div>
        <span
          className={`-mt-2 px-1.5 py-0.5 rounded-md bg-[#1A237E] text-[#FFE082] border border-[#FFB300]/70 text-[10px] font-extrabold leading-none shadow-sm ${
            isHi ? 'font-devanagari' : ''
          }`}
        >
          {isHi ? 'रामजी' : 'Ramji'}
        </span>
      </button>
    </div>
  );
}
