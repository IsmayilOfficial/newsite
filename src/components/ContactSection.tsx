import React, { useEffect, useState } from 'react';
import { CheckCircle2, AlertCircle, Mail, Trash2, Check, ArrowUpRight, Inbox } from 'lucide-react';
import { SavedMessage, SITE_PROFILE } from '../data/portfolioData';

const STORAGE_KEY = 'newsite_saved_messages_v1';

const TOPIC_OPTIONS = [
  'Full-Time QA Role (Baku / Hybrid)',
  'Freelance QA & Test Automation',
  'Data / BI Analysis Inquiry',
  'Web or AI Prototype Collaboration',
  'General Inquiry',
];

function formatTimestamp(iso: string): string {
  try {
    const date = new Date(iso);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  } catch {
    return iso;
  }
}

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(TOPIC_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [savedMessages, setSavedMessages] = useState<SavedMessage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusBanner, setStatusBanner] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadMessages() {
      let localList: SavedMessage[] = [];
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as unknown;
          if (Array.isArray(parsed)) {
            localList = parsed as SavedMessage[];
          }
        }
      } catch {
        localList = [];
      }

      try {
        const res = await fetch('/api/messages');
        if (res.ok) {
          const data = (await res.json()) as { messages?: SavedMessage[] };
          const serverList = Array.isArray(data.messages) ? data.messages : [];
          // Merge server and local messages by id without losing client reloads
          const byId = new Map<string, SavedMessage>();
          for (const item of [...serverList, ...localList]) {
            if (item && typeof item.id === 'string') {
              byId.set(item.id, item);
            }
          }
          const merged = Array.from(byId.values()).sort(
            (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
          if (!cancelled) {
            setSavedMessages(merged);
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
          }
        } else if (!cancelled) {
          setSavedMessages(localList);
        }
      } catch {
        if (!cancelled) {
          setSavedMessages(localList);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    loadMessages();
    return () => {
      cancelled = true;
    };
  }, []);

  const persistLocal = (next: SavedMessage[]) => {
    setSavedMessages(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusBanner(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMsg = message.trim();

    if (trimmedName.length < 2) {
      setStatusBanner({ type: 'error', text: 'Please enter your name (at least 2 characters).' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatusBanner({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }
    if (trimmedMsg.length < 5) {
      setStatusBanner({ type: 'error', text: 'Please write a short note (at least 5 characters).' });
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          topic,
          message: trimmedMsg,
        }),
      });

      const payload = (await res.json()) as { message?: SavedMessage; error?: string };
      if (!res.ok || !payload.message) {
        setStatusBanner({
          type: 'error',
          text: payload.error || 'Could not save your message. Please try again.',
        });
        return;
      }

      const next = [payload.message, ...savedMessages];
      persistLocal(next);
      setName('');
      setEmail('');
      setTopic(TOPIC_OPTIONS[0]);
      setMessage('');
      setStatusBanner({
        type: 'success',
        text: 'Message saved to your correspondence log.',
      });
    } catch {
      setStatusBanner({
        type: 'error',
        text: 'Network error while saving your message. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleToggleRead = async (item: SavedMessage) => {
    const nextRead = !item.read;
    const updated = savedMessages.map((msg) =>
      msg.id === item.id ? { ...msg, read: nextRead } : msg
    );
    persistLocal(updated);
    try {
      await fetch(`/api/messages/${encodeURIComponent(item.id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ read: nextRead }),
      });
    } catch {
      // Local state already updated cleanly
    }
  };

  const handleDelete = async (id: string) => {
    const updated = savedMessages.filter((msg) => msg.id !== id);
    persistLocal(updated);
    try {
      await fetch(`/api/messages/${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
    } catch {
      // Local state already updated cleanly
    }
  };

  return (
    <section aria-labelledby="contact-heading" className="space-y-10">
      <div className="max-w-2xl space-y-3">
        <p className="text-xs font-medium text-[#57534E]">Correspondence &amp; Links</p>
        <h2
          id="contact-heading"
          className="font-editorial text-3xl sm:text-4xl font-semibold text-[#18181B] tracking-tight text-balance"
        >
          Start a conversation or leave a saved note.
        </h2>
        <p className="text-base text-[#57534E] leading-relaxed">
          {SITE_PROFILE.availability} Messages submitted below are stored immediately so you can review or manage your inquiries anytime.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Form + Direct Links */}
        <div className="lg:col-span-6 space-y-6">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="bg-white border border-[#E5E5E2] rounded-2xl p-6 sm:p-8 space-y-5"
          >
            {statusBanner && (
              <div
                role="status"
                className={`flex items-start gap-2.5 p-3.5 rounded-xl border text-sm ${
                  statusBanner.type === 'success'
                    ? 'bg-[#F0F9FF] border-[#BAE6FD] text-[#0369A1]'
                    : 'bg-[#FEF2F2] border-[#FECACA] text-[#B91C1C]'
                }`}
              >
                {statusBanner.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                )}
                <span>{statusBanner.text}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-[#18181B] mb-1.5">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F7] border border-[#E5E5E2] rounded-lg text-[#18181B] placeholder:text-[#78716C] focus:outline-none focus:border-[#2563EB] focus:bg-white transition-colors"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-[#18181B] mb-1.5">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F7] border border-[#E5E5E2] rounded-lg text-[#18181B] placeholder:text-[#78716C] focus:outline-none focus:border-[#2563EB] focus:bg-white transition-colors"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-topic" className="block text-sm font-medium text-[#18181B] mb-1.5">
                Topic
              </label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F7] border border-[#E5E5E2] rounded-lg text-[#18181B] focus:outline-none focus:border-[#2563EB] focus:bg-white transition-colors"
              >
                {TOPIC_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-sm font-medium text-[#18181B] mb-1.5">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share a brief note about your project, timeline, or question..."
                className="w-full px-3.5 py-2.5 text-sm bg-[#F8F8F7] border border-[#E5E5E2] rounded-lg text-[#18181B] placeholder:text-[#78716C] focus:outline-none focus:border-[#2563EB] focus:bg-white transition-colors resize-y"
              />
            </div>

            <div className="flex items-center justify-between gap-4 pt-1">
              <span className="text-xs text-[#57534E]">
                Direct email:{' '}
                <a
                  href={`mailto:${SITE_PROFILE.email}`}
                  className="text-[#18181B] underline underline-offset-4 hover:text-[#2563EB]"
                >
                  {SITE_PROFILE.email}
                </a>
              </span>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer"
              >
                {isSubmitting ? 'Saving...' : 'Send Message'}
              </button>
            </div>
          </form>

          {/* Direct Social Directory */}
          <div className="bg-white border border-[#E5E5E2] rounded-2xl p-6 space-y-3">
            <h3 className="text-sm font-semibold font-sans text-[#18181B]">
              Elsewhere Online
            </h3>
            <div className="divide-y divide-[#E5E5E2]">
              <a
                href={`mailto:${SITE_PROFILE.email}`}
                className="py-3 flex items-center justify-between text-sm text-[#18181B] hover:text-[#2563EB] transition-colors"
              >
                <span className="flex items-center gap-2.5 font-medium">
                  <Mail className="w-4 h-4 text-[#57534E]" />
                  Email
                </span>
                <span className="font-mono text-xs text-[#57534E]">{SITE_PROFILE.email}</span>
              </a>
              {SITE_PROFILE.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="py-3 flex items-center justify-between text-sm text-[#18181B] hover:text-[#2563EB] transition-colors"
                >
                  <span className="font-medium">{social.label}</span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-[#57534E]">
                    {social.handle}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Saved Messages Panel */}
        <div className="lg:col-span-6 bg-white border border-[#E5E5E2] rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between gap-4 border-b border-[#E5E5E2] pb-4">
            <div>
              <h3 className="font-editorial text-xl font-semibold text-[#18181B]">
                Saved Messages
              </h3>
              <p className="text-xs text-[#57534E] mt-0.5">
                Messages recorded from this portfolio
              </p>
            </div>
            <span className="text-xs font-mono tabular-nums text-[#57534E]">
              {savedMessages.length} {savedMessages.length === 1 ? 'entry' : 'entries'}
            </span>
          </div>

          {isLoading ? (
            <div className="py-12 text-center text-sm text-[#57534E]">
              Loading saved messages...
            </div>
          ) : savedMessages.length === 0 ? (
            <div className="py-12 px-4 text-center space-y-2.5 bg-[#F8F8F7] rounded-xl border border-dashed border-[#D6D6D1]">
              <Inbox className="w-6 h-6 mx-auto text-[#78716C]" />
              <p className="text-sm font-medium text-[#18181B]">No saved messages yet</p>
              <p className="text-xs text-[#57534E] max-w-xs mx-auto leading-relaxed">
                Send an inquiry using the form to verify how visitor messages are captured and stored.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#E5E5E2]">
              {savedMessages.map((item) => (
                <article key={item.id} className="py-4 first:pt-0 last:pb-0 space-y-2.5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-0.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-sm">
                        <span className="font-semibold text-[#18181B]">{item.name}</span>
                        <span className="text-[#57534E]" aria-hidden="true">·</span>
                        <span className="text-xs font-mono text-[#57534E] truncate">{item.email}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E] font-mono tabular-nums">
                        <span>{item.topic}</span>
                        <span aria-hidden="true">·</span>
                        <span>{formatTimestamp(item.createdAt)}</span>
                        <span aria-hidden="true">·</span>
                        <span className={item.read ? 'text-[#57534E]' : 'text-[#2563EB] font-medium'}>
                          {item.read ? 'Reviewed' : 'New'}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleToggleRead(item)}
                        aria-label={item.read ? 'Mark message as new' : 'Mark message as reviewed'}
                        title={item.read ? 'Mark as new' : 'Mark as reviewed'}
                        className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E5E5E2] text-[#57534E] hover:text-[#18181B] hover:bg-[#F8F8F7] transition-colors cursor-pointer"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        aria-label="Delete saved message"
                        title="Delete saved message"
                        className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E5E5E2] text-[#57534E] hover:text-[#B91C1C] hover:bg-[#FEF2F2] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-[#3F3F46] leading-relaxed whitespace-pre-wrap">
                    {item.message}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
