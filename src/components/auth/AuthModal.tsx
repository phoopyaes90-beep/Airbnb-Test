import { useState, type SyntheticEvent } from "react";
import { X } from "lucide-react";
import type { AuthModalProps } from "../../services/auth/schema";

import { useAuth } from "../../contexts/authContext";

const DEFAULT_REGISTER_ROLE = "MEMBER" as const;

const AuthModal = ({ isOpen, onClose }: AuthModalProps) => {
  const { login, register } = useAuth();

  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const resetAndClose = () => {
    setName("");
    setEmail("");
    setPassword("");
    setError(null);
    setSuccessMessage(null);
    setIsSubmitting(false);
    onClose();
  };

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);

    const trimmedEmail = email.trim();
    const trimmedName = name.trim();

    if (!trimmedEmail || !password) {
      setError("Email and password are required.");
      return;
    }

    if (mode === "register" && !trimmedName) {
      setError("Name is required for registration.");
      return;
    }

    setIsSubmitting(true);
    try {
      if (mode === "login") {
        await login({ email: trimmedEmail, password });
        resetAndClose();
      } else {
        await register({
          name: trimmedName,
          email: trimmedEmail,
          password,
          role: DEFAULT_REGISTER_ROLE,
        });
        setSuccessMessage("register successfully");
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Authentication failed. Try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/45 px-4"
      onClick={resetAndClose}
    >
      <div
        className="relative w-full max-w-[500px] rounded-[28px] border border-gray-200 bg-white px-8 pb-9 pt-7 shadow-[0_24px_60px_rgba(0,0,0,0.22)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full text-gray-800 transition hover:bg-gray-100"
        >
          <X size={20} strokeWidth={2} />
        </button>

        {/* Logo */}
        <div className="mt-1 flex justify-center">
          <img
            src="/Frame(1).svg"
            alt="Logo"
            className="h-9 w-auto object-contain"
          />
        </div>

        {/* Heading */}
        <h2 className="mt-5 text-center text-[22px] font-semibold tracking-[-0.02em] text-gray-900">
          {mode === "login" ? "Log in" : "Create your account"}
        </h2>

        {/* Mode Switcher */}
        <div className="mt-4 grid grid-cols-2 gap-1.5 rounded-xl bg-gray-100 p-1 text-sm font-medium">
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setError(null);
              setSuccessMessage(null);
            }}
            className={`rounded-lg py-2 transition ${
              mode === "login"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Log in
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("register");
              setError(null);
              setSuccessMessage(null);
            }}
            className={`rounded-lg py-2 transition ${
              mode === "register"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Sign up
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
          {mode === "register" && (
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full name"
              required
              className="h-13 w-full rounded-xl border border-gray-300 px-4 text-[15px] text-gray-900 placeholder:text-gray-500 focus:border-gray-900 focus:outline-none focus:ring-1 focus:ring-gray-900"
            />
          )}

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            required
            className="h-13 w-full rounded-xl border border-gray-300 px-4 text-[15px] text-gray-900 placeholder:text-gray-500 focus:border-gray-900 focus:outline-none focus:ring-1 focus:ring-gray-900"
          />

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            required
            className="h-13 w-full rounded-xl border border-gray-300 px-4 text-[15px] text-gray-900 placeholder:text-gray-500 focus:border-gray-900 focus:outline-none focus:ring-1 focus:ring-gray-900"
          />

          {error && (
            <p className="rounded-lg bg-red-50 px-3.5 py-2 text-sm text-red-600">
              {error}
            </p>
          )}

          {successMessage && (
            <p className="rounded-lg bg-emerald-50 px-3.5 py-2 text-sm font-medium text-emerald-700">
              {successMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="h-12 w-full rounded-lg bg-[#DF1463] text-[15px] font-semibold text-white transition hover:bg-[#C60E55] disabled:opacity-60"
          >
            {isSubmitting
              ? "Please wait..."
              : mode === "login"
                ? "Log in"
                : "Sign up"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AuthModal;
