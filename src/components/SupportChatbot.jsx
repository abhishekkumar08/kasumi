import { useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { Send, X } from "lucide-react";

const ACCESS_TOKEN_KEY = "ya_access_token";
const MAX_ATTACHMENT_BYTES = 1_500_000;

function resolveApiBaseUrl() {
  if (typeof window === "undefined") return "";
  const configuredApi = import.meta.env.VITE_API_BASE_URL;
  if (configuredApi) return configuredApi.replace(/\/$/, "");

  const { protocol, hostname, port, origin } = window.location;
  if (hostname === "localhost" || hostname === "127.0.0.1") {
    if (port === "8080") return origin;
    return `${protocol}//${hostname}:3005`;
  }
  return origin;
}

function buildTicketTitle(appName, category, message) {
  const normalized = message.trim().replace(/\s+/g, " ");
  const preview =
    normalized.length > 80 ? `${normalized.slice(0, 77)}...` : normalized;
  return `[${appName}] ${category}: ${preview}`;
}

function SupportBotIcon({ className = "" }) {
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      className={className}
      fill="none"
    >
      <rect x="10" y="14" width="28" height="24" rx="10" fill="currentColor" />
      <path
        d="M24 14V8M19 8h10"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <rect x="16" y="22" width="6" height="6" rx="3" fill="white" />
      <rect x="26" y="22" width="6" height="6" rx="3" fill="white" />
      <path
        d="M18 32c3.5 3 8.5 3 12 0"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M8 25H5M43 25h-3"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="24" cy="8" r="3" fill="currentColor" />
    </svg>
  );
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(reader.error || new Error("Read failed"));
    reader.readAsDataURL(file);
  });
}

/**
 * @param {{
 *   appName?: string;
 *   currentUser?: { email?: string | null } | null;
 *   className?: string;
 * }} props
 */
export function SupportChatbot({
  appName = "MoneyWise",
  currentUser = null,
  className = "",
}) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [severity, setSeverity] = useState("P2");
  const [category, setCategory] = useState("Feedback");
  const [status, setStatus] = useState("idle");
  const [result, setResult] = useState("");
  const [pasteError, setPasteError] = useState("");

  const apiBaseUrl = useMemo(resolveApiBaseUrl, []);
  const canSubmit = message.trim().length >= 8 && status !== "submitting";
  const portalTarget =
    typeof document !== "undefined" ? document.body : undefined;

  async function submitFeedback(event) {
    event.preventDefault();
    if (!canSubmit) return;

    setStatus("submitting");
    setResult("");

    try {
      const token =
        typeof window !== "undefined"
          ? localStorage.getItem(ACCESS_TOKEN_KEY)
          : null;
      const response = await fetch(
        `${apiBaseUrl}/api/company-os/support-tickets`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          body: JSON.stringify({
            title: buildTicketTitle(appName, category, message),
            message,
            severity,
            category,
            app: appName,
            channel: "global-chatbot",
            pageUrl: typeof window !== "undefined" ? window.location.href : "",
            userEmail: currentUser?.email,
          }),
        }
      );
      const payload = await response.json();
      if (!response.ok || !payload.success) {
        throw new Error(payload.error?.message || "Failed to create ticket");
      }
      setResult(`Support ticket ${payload.data.id} created.`);
      setMessage("");
      setStatus("sent");
    } catch (error) {
      setResult(
        error instanceof Error ? error.message : "Failed to send feedback"
      );
      setStatus("error");
    }
  }

  async function pasteIntoMessage(event) {
    const items = Array.from(event.clipboardData?.items || []);
    const imageItem = items.find((item) => item.type.startsWith("image/"));
    if (!imageItem) return;

    event.preventDefault();
    setPasteError("");

    const file = imageItem.getAsFile();
    if (!file) return;
    if (file.size > MAX_ATTACHMENT_BYTES) {
      setPasteError("Pasted screenshot must be below 1.5 MB.");
      return;
    }

    try {
      const dataUrl = await fileToDataUrl(file);
      const stamp = new Date().toISOString().replace(/[:.]/g, "-");
      const pastedText = [
        "",
        `[Pasted screenshot: screenshot-${stamp}.png]`,
        dataUrl,
      ].join("\n");
      setMessage((current) => `${current}${current ? "\n" : ""}${pastedText}`);
    } catch {
      setPasteError("Could not read pasted screenshot.");
    }
  }

  const widget = (
    <div
      style={{
        position: "fixed",
        right: 20,
        bottom: "var(--moneywise-support-bottom, 20px)",
        zIndex: 2147483000,
        maxWidth: "calc(100vw - 40px)",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
      }}
      className={`moneywise-support-widget ${className}`}
    >
      <style>{`
        .moneywise-modal-open .moneywise-support-widget {
          display: none !important;
        }
        @media (max-width: 1023px) {
          .moneywise-support-widget {
            --moneywise-support-bottom: 88px;
          }
        }
      `}</style>
      {open && (
        <form
          onSubmit={submitFeedback}
          className="mb-3 w-[min(92vw,400px)] rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_22px_64px_rgba(15,23,42,0.24)] dark:border-white/15 dark:bg-slate-950"
          style={{
            width: "min(92vw, 400px)",
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.98), rgba(248,250,252,0.98))",
            boxShadow: "0 22px 64px rgba(15, 23, 42, 0.24)",
          }}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-700 ring-1 ring-cyan-100">
                <SupportBotIcon className="h-8 w-8" />
              </span>
              <div>
                <p className="text-base font-bold text-slate-950 dark:text-white">
                  Customer support
                </p>
                <p className="mt-1 text-sm leading-5 text-slate-600 dark:text-slate-200">
                  Feedback becomes a Support Agent ticket in Company OS.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10"
              aria-label="Close support chat"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              Type
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold text-slate-950 shadow-sm outline-none focus:border-cyan-600 focus:ring-2 focus:ring-cyan-100 dark:border-white/20 dark:bg-slate-900 dark:text-white"
              >
                <option>Feedback</option>
                <option>Bug</option>
                <option>UX issue</option>
                <option>Feature request</option>
              </select>
            </label>
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              Severity
              <select
                value={severity}
                onChange={(event) => setSeverity(event.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold text-slate-950 shadow-sm outline-none focus:border-cyan-600 focus:ring-2 focus:ring-cyan-100 dark:border-white/20 dark:bg-slate-900 dark:text-white"
              >
                <option>P0</option>
                <option>P1</option>
                <option>P2</option>
              </select>
            </label>
          </div>

          <label className="mt-3 block text-xs font-semibold text-slate-700 dark:text-slate-200">
            Message
            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              onPaste={pasteIntoMessage}
              placeholder="Describe the issue. Paste screenshots directly here if needed."
              rows={6}
              className="mt-1.5 w-full resize-none rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm font-medium leading-6 text-slate-950 shadow-sm outline-none placeholder:text-slate-400 focus:border-cyan-600 focus:ring-2 focus:ring-cyan-100 dark:border-white/20 dark:bg-slate-900 dark:text-white dark:focus:ring-cyan-500/20"
            />
          </label>

          <p className="mt-2 text-xs font-medium text-slate-500 dark:text-slate-300">
            Screenshots are accepted by paste only and are stored inside the
            message text for agent context.
          </p>
          {pasteError && (
            <p className="mt-2 text-xs font-semibold text-red-700 dark:text-red-200">
              {pasteError}
            </p>
          )}

          {result && (
            <p
              className={`mt-3 rounded-xl px-3 py-2 text-xs font-semibold ${
                status === "error"
                  ? "bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-200"
                  : "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-200"
              }`}
            >
              {result}
            </p>
          )}

          <button
            type="submit"
            disabled={!canSubmit}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-3.5 text-sm font-bold text-white shadow-lg shadow-slate-900/15 transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400 disabled:opacity-80 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
            style={{
              minHeight: 48,
              borderRadius: 16,
              backgroundColor: canSubmit ? "#020617" : "#94a3b8",
              color: "#ffffff",
              opacity: canSubmit ? 1 : 0.72,
            }}
          >
            <Send className="h-4 w-4" />
            {status === "submitting" ? "Sending..." : "Send to support"}
          </button>
        </form>
      )}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="inline-flex h-14 items-center justify-center gap-3 rounded-full bg-slate-950 px-5 text-white shadow-[0_14px_42px_rgba(15,23,42,0.36)] ring-2 ring-white/90 transition hover:-translate-y-0.5 hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:ring-cyan-500/60"
        style={{
          height: 56,
          minWidth: 210,
          padding: "0 20px",
          borderRadius: 999,
          backgroundColor: "#020617",
          color: "#ffffff",
          boxShadow: "0 14px 42px rgba(15,23,42,0.36)",
          border: "2px solid rgba(255,255,255,0.92)",
          opacity: 1,
        }}
        aria-label={
          open ? "Close Feedback / Bug support chat" : "Feedback / Bug"
        }
        title="Report feedback or a bug to support"
      >
        <span
          className="flex h-9 w-9 items-center justify-center rounded-full bg-cyan-50 text-cyan-700"
          style={{
            width: 36,
            height: 36,
            borderRadius: 999,
            backgroundColor: "#ecfeff",
            color: "#0e7490",
          }}
        >
          <SupportBotIcon className="h-6 w-6" />
        </span>
        <span className="whitespace-nowrap text-base font-bold">
          Feedback / Bug
        </span>
      </button>
    </div>
  );

  return portalTarget ? createPortal(widget, portalTarget) : widget;
}
