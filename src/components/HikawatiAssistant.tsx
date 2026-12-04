import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Loader2, Send, Sparkles, X } from 'lucide-react';
import type {
  HikawatiActionType,
  HikawatiChatMessage,
  HikawatiLanguage,
  Language,
} from '../types/exhibition';
import { HIKAWATI_UI } from '../data/brandStory';

interface HikawatiAssistantProps {
  siteLang: Language;
  reducedMotion: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onExecuteAction: (action: HikawatiActionType) => void;
}

const WELCOME_COPY: Record<HikawatiLanguage, string> = {
  ar: HIKAWATI_UI.welcome.ar,
  en: HIKAWATI_UI.welcome.en,
  fr: 'Bienvenue dans l’exposition Al Ameen Ayesh. Je suis Hikawati — posez-moi vos questions sur nos racines à Naplouse depuis 1927, notre tahini, la halawa, la qizha ou notre vision envisagée au Canada.',
};

const SUBTITLE_COPY: Record<HikawatiLanguage, string> = {
  ar: 'دليلك إلى المذاق الفلسطيني',
  en: 'Your guide to Palestinian taste.',
  fr: 'Votre guide du goût palestinien.',
};

const PLACEHOLDER_COPY: Record<HikawatiLanguage, string> = {
  ar: 'اسأل عن التراث أو المنتجات أو كندا...',
  en: 'Ask about heritage, craft, tahini, or Canada...',
  fr: 'Posez une question sur Naplouse, le tahini ou le Canada...',
};

function HikawatiAvatar({ animate }: { animate: boolean }) {
  return (
    <span className="relative inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#721F25] ring-1 ring-[#C3A064]/70">
      <svg viewBox="0 0 36 36" className="h-7 w-7" aria-hidden="true">
        <circle
          cx="18"
          cy="18"
          r="15"
          fill="none"
          stroke="#C3A064"
          strokeWidth="1"
          strokeDasharray="3 3"
          className={animate ? 'origin-center animate-[spin_22s_linear_infinite]' : undefined}
        />
        <path
          d="M18 7 C22 14, 24 20, 18 27 C12 20, 14 14, 18 7 Z"
          fill="#EDE1CA"
          fillOpacity="0.92"
        />
        <circle cx="18" cy="18" r="2.3" fill="#C3A064" />
      </svg>
    </span>
  );
}

export function HikawatiAssistant({
  siteLang,
  reducedMotion,
  open,
  onOpenChange,
  onExecuteAction,
}: HikawatiAssistantProps) {
  const [chatLang, setChatLang] = useState<HikawatiLanguage>(siteLang);
  const [messages, setMessages] = useState<HikawatiChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: WELCOME_COPY[siteLang],
      mode: 'knowledge-fallback',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  // Sync chat language cleanly when main site language toggles (preserving FR if chosen manually while unchanged)
  useEffect(() => {
    setChatLang(siteLang);
    setMessages((prev) =>
      prev.length === 1 && prev[0].id === 'welcome'
        ? [{ ...prev[0], content: WELCOME_COPY[siteLang] }]
        : prev
    );
  }, [siteLang]);

  useEffect(() => {
    if (!open || !scrollRef.current) return;
    scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, open, loading]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const userMsg: HikawatiChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setErrorText(null);
    setLoading(true);

    try {
      const response = await fetch('/api/hikawati', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language: chatLang,
          messages: nextHistory
            .filter((m) => m.id !== 'welcome')
            .map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      if (!response.ok) {
        const errPayload = await response.json().catch(() => ({}));
        throw new Error(
          typeof errPayload?.error === 'string'
            ? errPayload.error
            : `HTTP ${response.status}`
        );
      }

      const data = await response.json();
      const assistantMsg: HikawatiChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: typeof data?.reply === 'string' ? data.reply : WELCOME_COPY[chatLang],
        mode: data?.mode === 'ai' ? 'ai' : 'knowledge-fallback',
        action: data?.action,
        previewImage: data?.previewImage,
        previewCaption: data?.previewCaption,
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch {
      setErrorText(
        chatLang === 'ar'
          ? 'تعذّر الاتصال بدليل الحكواتي حالياً. حاول مرة أخرى.'
          : chatLang === 'fr'
            ? 'Impossible de joindre Hikawati pour le moment. Réessayez.'
            : 'Unable to reach Hikawati right now. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  if (!open) {
    return (
      <div className="fixed bottom-5 end-5 z-40">
        <button
          type="button"
          onClick={() => onOpenChange(true)}
          aria-label="Open Hikawati AI storyteller"
          className="group inline-flex items-center gap-3 rounded-sm border border-[#C3A064]/65 bg-[#721F25] px-4 py-2.5 text-[#EDE1CA] shadow-2xl transition hover:border-[#C3A064] hover:bg-[#5E191E]"
        >
          <HikawatiAvatar animate={!reducedMotion} />
          <div className="text-start">
            <span className="block font-display text-sm font-semibold leading-tight">
              {siteLang === 'ar' ? 'حكواتي' : 'Hikawati'}
            </span>
            <span className="block text-[10px] text-[#C3A064]">
              {siteLang === 'ar' ? 'دليلك للمذاق' : 'Storyteller'}
            </span>
          </div>
        </button>
      </div>
    );
  }

  return (
    <aside
      dir={chatLang === 'ar' ? 'rtl' : 'ltr'}
      lang={chatLang}
      aria-label="Hikawati Storyteller Assistant"
      className="fixed bottom-4 end-4 z-50 flex h-[540px] max-h-[82vh] w-[calc(100%-2rem)] max-w-[400px] flex-col overflow-hidden rounded-sm border border-[#C3A064]/60 bg-[#1B110D] text-[#EDE1CA] shadow-2xl sm:bottom-5 sm:end-5"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2 border-b border-[#C3A064]/25 bg-gradient-to-r from-[#2B1B14] via-[#3D2920] to-[#2B1B14] px-4 py-3">
        <div className="flex items-center gap-2.5">
          <HikawatiAvatar animate={!reducedMotion} />
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-display text-base font-semibold text-[#EDE1CA]">
                {chatLang === 'ar' ? 'حكواتي' : 'Hikawati'}
              </h2>
              <Sparkles className="h-3.5 w-3.5 text-[#C3A064]" aria-hidden="true" />
            </div>
            <p className="text-[11px] text-[#C3A064]">{SUBTITLE_COPY[chatLang]}</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <div
            role="group"
            aria-label="Assistant language"
            className="flex items-center rounded-sm border border-[#C3A064]/30 bg-[#140C09] p-0.5 text-[10px]"
          >
            {(['ar', 'en', 'fr'] as HikawatiLanguage[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setChatLang(code)}
                className={`rounded-[2px] px-1.5 py-0.5 font-semibold uppercase transition ${
                  chatLang === code
                    ? 'bg-[#C3A064] text-[#1E130E]'
                    : 'text-[#EDE1CA]/70 hover:text-[#EDE1CA]'
                }`}
              >
                {code === 'ar' ? 'ع' : code.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onOpenChange(false)}
            aria-label="Close Hikawati"
            className="inline-flex h-7 w-7 items-center justify-center rounded-sm border border-[#C3A064]/30 text-[#EDE1CA]/80 transition hover:border-[#C3A064] hover:text-[#EDE1CA]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Starter Prompt Chips */}
      <div className="flex gap-1.5 overflow-x-auto border-b border-[#C3A064]/15 bg-[#140C09]/60 px-3 py-2">
        {HIKAWATI_UI.suggestions[chatLang].map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => sendMessage(q)}
            disabled={loading}
            className="shrink-0 rounded-sm border border-[#C3A064]/30 bg-[#2B1B14]/80 px-2.5 py-1 text-[11px] text-[#EDE1CA]/85 transition hover:border-[#C3A064] hover:bg-[#3D2920] disabled:opacity-50"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Conversation History */}
      <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-3">
        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[90%] rounded-sm px-3.5 py-2.5 text-xs leading-relaxed sm:text-[13px] ${
                  isUser
                    ? 'bg-[#721F25] text-[#EDE1CA]'
                    : 'border border-[#C3A064]/30 bg-[#271812] text-[#EDE1CA]/92'
                }`}
              >
                <p>{msg.content}</p>

                {!isUser && msg.previewImage && (
                  <div className="mt-2.5 flex items-center gap-2.5 rounded-sm border border-[#C3A064]/20 bg-[#180E0B] p-2">
                    <img
                      src={msg.previewImage}
                      alt={msg.previewCaption ?? ''}
                      className="h-12 w-12 shrink-0 rounded-sm object-cover"
                    />
                    {msg.previewCaption && (
                      <p className="text-[11px] leading-snug text-[#EDE1CA]/80">
                        {msg.previewCaption}
                      </p>
                    )}
                  </div>
                )}

                {!isUser && msg.action && (
                  <button
                    type="button"
                    onClick={() => {
                      onExecuteAction(msg.action!.type);
                      if (window.innerWidth < 768) onOpenChange(false);
                    }}
                    className="mt-2.5 inline-flex w-full items-center justify-between gap-2 rounded-sm border border-[#C3A064]/50 bg-[#C3A064]/15 px-3 py-1.5 text-[11px] font-semibold text-[#C3A064] transition hover:bg-[#C3A064] hover:text-[#1E130E]"
                  >
                    <span>{msg.action.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </button>
                )}
              </div>

              {!isUser && msg.mode && msg.id !== 'welcome' && (
                <span className="mt-1 text-[9px] tracking-[0.16em] text-[#EDE1CA]/45 uppercase">
                  {msg.mode === 'ai'
                    ? chatLang === 'ar'
                      ? 'راوٍ ذكي موثّق'
                      : 'AI Narrator'
                    : chatLang === 'ar'
                      ? 'أرشيف العلامة'
                      : 'Brand Archive'}
                </span>
              )}
            </div>
          );
        })}

        {loading && (
          <div className="flex items-center gap-2 text-xs text-[#C3A064]">
            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            <span>
              {chatLang === 'ar'
                ? 'حكواتي يسترجع الذاكرة...'
                : chatLang === 'fr'
                  ? 'Hikawati consulte les archives...'
                  : 'Hikawati is recalling the story...'}
            </span>
          </div>
        )}

        {errorText && (
          <p role="alert" className="rounded-sm bg-[#721F25]/50 px-3 py-2 text-xs text-[#EDE1CA]">
            {errorText}
          </p>
        )}
      </div>

      {/* Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        className="flex items-center gap-2 border-t border-[#C3A064]/25 bg-[#140C09] p-3"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={PLACEHOLDER_COPY[chatLang]}
          className="flex-1 rounded-sm border border-[#C3A064]/30 bg-[#241711] px-3 py-2 text-xs text-[#EDE1CA] placeholder-[#EDE1CA]/45 focus:border-[#C3A064] focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          aria-label="Send message"
          className="inline-flex h-8 w-8 items-center justify-center rounded-sm bg-[#C3A064] text-[#1E130E] transition hover:bg-[#D8B87E] disabled:opacity-45"
        >
          <Send className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </form>
    </aside>
  );
}
