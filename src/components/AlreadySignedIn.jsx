import { useState } from "react";
import { UserCheck } from "lucide-react";
import { Alert } from "./Alert.jsx";
import { Button } from "./Button.jsx";

/**
 * Shown when someone opens the sign-in page while a session is already active.
 *
 * Every app used to redirect straight to the dashboard from a `useEffect`, so
 * the form never rendered and there was no way to reach it. That looks like the
 * login being ignored: you type different credentials, nothing happens, and you
 * are still on the previous account. It is worse than cosmetic on a phone, where
 * the sidebar holding the logout control is hidden entirely — the cached account
 * becomes the only one reachable.
 *
 * So state the situation and offer both real choices: keep this session, or drop
 * it and sign in as somebody else.
 */
export function AlreadySignedIn({
  user,
  onContinue,
  onSignOut,
  continueLabel = "Continue",
}) {
  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState("");

  const signOut = async () => {
    setSigningOut(true);
    setError("");
    try {
      await onSignOut();
    } catch (signOutError) {
      setError(
        signOutError?.message || "Could not sign out. Please try again."
      );
      setSigningOut(false);
    }
  };

  const name = user?.displayName || user?.email || "your account";

  return (
    <div className="text-center py-12 px-6">
      <div className="flex justify-center mb-4">
        <UserCheck
          className="w-12 h-12 text-emerald-600 dark:text-emerald-400"
          aria-hidden
        />
      </div>
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
        You are already signed in
      </h2>
      <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-sm mx-auto">
        This device is signed in as <strong>{name}</strong>. To use a different
        account, sign out first.
      </p>
      {error && <Alert className="mb-4">{error}</Alert>}
      {/* `Button`, not the app-local `.btn` classes: those resolve differently
          in each app, which is why this panel used to render a green gradient
          in one app and a flat grey in the next. */}
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Button type="button" onClick={onContinue} disabled={signingOut}>
          {continueLabel}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={signOut}
          disabled={signingOut}
        >
          {signingOut ? "Signing out…" : "Use a different account"}
        </Button>
      </div>
    </div>
  );
}
