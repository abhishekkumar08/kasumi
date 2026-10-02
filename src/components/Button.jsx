export function Button({
  children,
  variant = "primary",
  size = "default",
  className = "",
  disabled = false,
  loading = false,
  ...props
}) {
  const baseStyles =
    "inline-flex items-center justify-center font-semibold rounded-md transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

  // `default` and `link` exist because callers already pass them (pagination's
  // active page, the statement-link toggle, text actions). Without them
  // `variants[variant]` was `undefined` and the string "undefined" landed in
  // the class list, rendering those buttons completely unstyled.
  //
  // `primary` and `default` are the same near-black deliberately: a solid
  // slate-950 fill is the strongest "this is a financial product" signal
  // available, and it leaves emerald free to mean one thing only — money in.
  const variants = {
    default:
      "bg-slate-950 text-white hover:bg-slate-800 focus-visible:ring-slate-950 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200",
    link: "text-slate-600 underline-offset-4 hover:text-slate-950 hover:underline dark:text-slate-400 dark:hover:text-white",
    primary:
      "bg-slate-950 text-white hover:bg-slate-800 focus-visible:ring-slate-950 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200",
    secondary:
      "bg-gray-200 text-gray-900 hover:bg-gray-300 focus:ring-gray-500 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600",
    outline:
      "border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 focus:ring-primary-500",
    ghost:
      "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 focus:ring-gray-500",
    destructive:
      "bg-red-700 text-white hover:bg-red-800 focus:ring-red-500 dark:bg-red-700 dark:hover:bg-red-800",
    success:
      "bg-green-600 text-white hover:bg-green-700 focus:ring-green-500 dark:bg-green-500 dark:hover:bg-green-600",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    default: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
    // Bare `p-2` around a 16px icon is a 32px tap target — under the ~40-44px
    // minimum, and this size is used for every row-action and dialog-close
    // button across the transactions/statements/categories/merchant-rules
    // screens, where mis-taps in dense rows are the most likely to happen.
    icon: "h-10 w-10",
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        // currentColor, not white: primary inverts to a white fill in dark
        // mode, where a white spinner would be invisible.
        <div className="animate-spin rounded-full h-4 w-4 border-2 border-current border-t-transparent mr-2" />
      )}
      {children}
    </button>
  );
}
