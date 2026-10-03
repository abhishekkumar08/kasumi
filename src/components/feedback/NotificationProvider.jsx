import { useCallback, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle,
  Info,
  X,
  XCircle,
} from "lucide-react";
import { NotificationContext } from "./NotificationContext.js";

const variants = {
  success: {
    icon: CheckCircle,
    toast:
      "border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900/50 dark:bg-emerald-950 dark:text-emerald-100",
    iconClass: "text-emerald-600 dark:text-emerald-400",
    button: "bg-emerald-600 hover:bg-emerald-700 text-white",
  },
  error: {
    icon: XCircle,
    toast:
      "border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-900/50 dark:bg-rose-950 dark:text-rose-100",
    iconClass: "text-rose-600 dark:text-rose-400",
    button: "bg-rose-600 hover:bg-rose-700 text-white",
  },
  warning: {
    icon: AlertTriangle,
    toast:
      "border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900/50 dark:bg-amber-950 dark:text-amber-100",
    iconClass: "text-amber-600 dark:text-amber-400",
    button: "bg-amber-600 hover:bg-amber-700 text-white",
  },
  info: {
    icon: Info,
    toast:
      "border-sky-200 bg-sky-50 text-sky-900 dark:border-sky-900/50 dark:bg-sky-950 dark:text-sky-100",
    iconClass: "text-sky-600 dark:text-sky-400",
    button: "bg-sky-600 hover:bg-sky-700 text-white",
  },
};

export function NotificationProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const [dialog, setDialog] = useState(null);
  const dialogResolver = useRef(null);

  const dismissToast = useCallback((id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const notify = useCallback(
    (message, variant = "info") => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
      setToasts((current) => [
        ...current,
        { id, message, variant: variants[variant] ? variant : "info" },
      ]);
      window.setTimeout(() => dismissToast(id), 4500);
    },
    [dismissToast]
  );

  const closeDialog = useCallback((result) => {
    const resolve = dialogResolver.current;
    dialogResolver.current = null;
    setDialog(null);
    resolve?.(result);
  }, []);

  const confirmAction = useCallback((options = {}) => {
    return new Promise((resolve) => {
      dialogResolver.current = resolve;
      setDialog({
        type: "confirm",
        variant: "warning",
        title: "Confirm action",
        description: "This action cannot be undone.",
        confirmText: "Confirm",
        cancelText: "Cancel",
        ...options,
      });
    });
  }, []);

  const promptAction = useCallback((options = {}) => {
    return new Promise((resolve) => {
      dialogResolver.current = resolve;
      setDialog({
        type: "prompt",
        variant: "warning",
        title: "Confirm action",
        description: "",
        confirmText: "Confirm",
        cancelText: "Cancel",
        placeholder: "",
        value: "",
        ...options,
      });
    });
  }, []);

  const value = useMemo(
    () => ({ notify, confirmAction, promptAction }),
    [confirmAction, notify, promptAction]
  );

  const dialogVariant = dialog
    ? variants[dialog.variant] || variants.warning
    : variants.warning;
  const DialogIcon = dialogVariant.icon || AlertCircle;

  const overlays = (
    <>
      <div
        className="fixed right-4 top-4 flex w-[min(24rem,calc(100vw-2rem))] flex-col gap-3"
        style={{ zIndex: 10020 }}
      >
        {toasts.map((toast) => {
          const variant = variants[toast.variant] || variants.info;
          const ToastIcon = variant.icon;
          return (
            <div
              key={toast.id}
              className={`flex items-start gap-3 rounded-lg border px-4 py-3 shadow-lg ${variant.toast}`}
              role="status"
            >
              <ToastIcon className={`mt-0.5 h-5 w-5 ${variant.iconClass}`} />
              <p className="min-w-0 flex-1 text-sm font-medium">
                {toast.message}
              </p>
              <button
                type="button"
                aria-label="Dismiss notification"
                className="rounded p-1 text-slate-500 hover:bg-black/5 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
                onClick={() => dismissToast(toast.id)}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </div>

      {dialog && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
          style={{ zIndex: 10010 }}
        >
          <div
            className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl dark:border-slate-800 dark:bg-slate-900 dark:text-white"
            role="dialog"
            aria-modal="true"
            aria-labelledby="notification-dialog-title"
          >
            <div className="mb-4 flex items-start gap-3">
              <DialogIcon
                className={`mt-0.5 h-6 w-6 flex-shrink-0 ${dialogVariant.iconClass}`}
              />
              <div>
                <h2
                  id="notification-dialog-title"
                  className="text-lg font-semibold"
                >
                  {dialog.title}
                </h2>
                {dialog.description && (
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    {dialog.description}
                  </p>
                )}
              </div>
            </div>

            {dialog.type === "prompt" && (
              <input
                autoFocus
                value={dialog.value}
                placeholder={dialog.placeholder}
                onChange={(event) =>
                  setDialog((current) => ({
                    ...current,
                    value: event.target.value,
                  }))
                }
                className="mb-5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:ring-sky-900"
              />
            )}

            <div className="flex justify-end gap-3">
              <button
                type="button"
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                onClick={() =>
                  closeDialog(dialog.type === "prompt" ? null : false)
                }
              >
                {dialog.cancelText}
              </button>
              <button
                type="button"
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${dialogVariant.button}`}
                onClick={() =>
                  closeDialog(
                    dialog.type === "prompt" ? dialog.value.trim() : true
                  )
                }
              >
                {dialog.confirmText}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );

  return (
    <NotificationContext.Provider value={value}>
      {children}
      {typeof document === "undefined"
        ? overlays
        : createPortal(overlays, document.body)}
    </NotificationContext.Provider>
  );
}
