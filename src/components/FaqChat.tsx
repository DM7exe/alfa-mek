import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { MessageCircle, Send, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SITE, waLink } from '../data/site';
import {
  BOT_LANGS,
  CHIP_IDS,
  FALLBACK,
  WELCOME,
  entryById,
  findEntry,
  type BotLang,
} from '../data/chatFaq';

type Message =
  | { id: number; from: 'user'; text: string }
  | { id: number; from: 'bot'; kind: 'welcome' | 'fallback' | 'answer'; entryId?: string };

const UI = {
  fr: {
    title: 'Assistant ALFA MEK',
    subtitle: 'Extincteurs · réponse immédiate',
    placeholder: 'Écrivez votre question…',
    hint: 'Réponses automatiques. Pour un cas précis, écrivez sur WhatsApp.',
    open: 'Ouvrir l’assistant extincteurs',
    close: 'Fermer',
    whatsapp: 'Continuer sur WhatsApp',
  },
  ar: {
    title: 'مساعد ALFA MEK',
    subtitle: 'طفايات الحريق · جواب فوري',
    placeholder: 'اكتب سؤالك…',
    hint: 'أجوبة تلقائية. للحالات الخاصة راسلنا على واتساب.',
    open: 'افتح مساعد الطفايات',
    close: 'إغلاق',
    whatsapp: 'المتابعة على واتساب',
  },
  da: {
    title: 'مساعد ALFA MEK',
    subtitle: 'الطفايات · جواب دغيا',
    placeholder: 'كتب سؤالك…',
    hint: 'أجوبة أوتوماتيكية. للحالات الخاصة صيفط لينا فواتساب.',
    open: 'حل مساعد الطفايات',
    close: 'سد',
    whatsapp: 'كمل فواتساب',
  },
} satisfies Record<BotLang, Record<string, string>>;

const botText = (msg: Message, botLang: BotLang): string => {
  if (msg.from === 'user') return msg.text;
  if (msg.kind === 'answer') return entryById(msg.entryId ?? '')?.a[botLang] ?? FALLBACK[botLang];
  if (msg.kind === 'fallback') return FALLBACK[botLang];
  return WELCOME[botLang];
};

/**
 * Small FAQ chat, above the WhatsApp button.
 * Answers come from a local knowledge base: no API, no key, works offline.
 */
export const FaqChat: React.FC = () => {
  const { lang } = useApp();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [botLang, setBotLang] = useState<BotLang>(lang === 'ar' ? 'ar' : 'fr');
  const [messages, setMessages] = useState<Message[]>([{ id: 0, from: 'bot', kind: 'welcome' }]);
  const [draft, setDraft] = useState('');
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const hidden = pathname === '/panier';
  const t = UI[botLang];
  const rtl = botLang !== 'fr';

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 80);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' });
  }, [messages, open, botLang]);

  const push = (next: Message[]) => setMessages((prev) => [...prev, ...next]);

  const ask = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    const nextId = Date.now();
    const entry = findEntry(clean);
    push([
      { id: nextId, from: 'user', text: clean },
      entry
        ? { id: nextId + 1, from: 'bot', kind: 'answer', entryId: entry.id }
        : { id: nextId + 1, from: 'bot', kind: 'fallback' },
    ]);
    setDraft('');
  };

  if (hidden) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={UI[botLang].open}
        aria-expanded={open}
        className={`no-print fixed bottom-24 end-5 z-40 inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#0f2342] text-white shadow-lg shadow-slate-900/25 hover:bg-[#16305a] cursor-pointer ${
          open ? 'ring-2 ring-[#fe3106]' : ''
        }`}
      >
        <MessageCircle className="w-6 h-6" />
        <span className="absolute -top-0.5 -end-0.5 min-w-5 h-5 px-1 rounded-full bg-[#fe3106] text-[10px] font-extrabold flex items-center justify-center">
          FAQ
        </span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label={t.title}
          dir={rtl ? 'rtl' : 'ltr'}
          className="no-print fixed bottom-40 end-3 sm:end-5 z-50 flex flex-col w-[min(94vw,384px)] h-[min(72vh,560px)] rounded-2xl bg-white border border-gray-200 shadow-2xl overflow-hidden"
        >
          <div className="bg-[#0f2342] text-white px-4 py-3 flex items-start gap-2">
            <div className="flex-1 min-w-0">
              <div className="font-extrabold text-sm leading-tight">{t.title}</div>
              <div className="text-[11px] text-white/70 mt-0.5">{t.subtitle}</div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t.close}
              className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-1 px-3 py-2 border-b border-gray-100 bg-white">
            {BOT_LANGS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setBotLang(item.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer ${
                  botLang === item.id
                    ? 'bg-[#fe3106] border-[#fe3106] text-white'
                    : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3 bg-[#f9f9fb]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`max-w-[88%] px-3 py-2 rounded-2xl text-[13px] leading-relaxed whitespace-pre-line ${
                  msg.from === 'user'
                    ? 'ms-auto bg-[#fe3106] text-white rounded-br-md'
                    : 'bg-white text-[#141617] border border-gray-200 rounded-bl-md'
                }`}
              >
                {botText(msg, botLang)}
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <div className="px-3 pt-2 pb-1 flex gap-1.5 overflow-x-auto bg-white border-t border-gray-100">
            {CHIP_IDS.map((id) => {
              const entry = entryById(id);
              if (!entry) return null;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => ask(entry.q[botLang])}
                  className="shrink-0 px-2.5 py-1 rounded-full border border-gray-200 text-[11px] font-semibold text-[#0f2342] hover:border-[#0f2342] cursor-pointer"
                >
                  {entry.q[botLang]}
                </button>
              );
            })}
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              ask(draft);
            }}
            className="px-3 pb-2 pt-1 bg-white flex items-center gap-2"
          >
            <input
              ref={inputRef}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder={t.placeholder}
              aria-label={t.placeholder}
              className="flex-1 min-w-0 px-3 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-[#0f2342]"
            />
            <button
              type="submit"
              aria-label="Envoyer"
              className="shrink-0 w-10 h-10 rounded-xl bg-[#fe3106] hover:bg-[#e02401] text-white flex items-center justify-center cursor-pointer"
            >
              <Send className={`w-4 h-4 ${rtl ? 'rotate-180' : ''}`} />
            </button>
          </form>

          <div className="px-3 pb-3 bg-white space-y-1.5">
            <p className="text-[10px] leading-snug text-gray-500">{t.hint}</p>
            <a
              href={waLink(botLang === 'fr' ? 'fr' : 'ar')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#1eb257] hover:underline"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              {t.whatsapp} · {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </>
  );
};
