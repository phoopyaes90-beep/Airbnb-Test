import { useState, type SyntheticEvent } from "react";
import { X } from "lucide-react";
import type { AuthModalProps } from "../../types/authType";



const AuthModal = ({ isOpen, onClose }: AuthModalProps) => {
  const [contact, setContact] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!contact.trim()) return;
    console.log("Continue with:", contact);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/45 px-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[500px] rounded-[28px] border border-gray-200 bg-white px-8 pb-9 pt-7 shadow-[0_24px_60px_rgba(0,0,0,0.22)]"
        onClick={(e) => e.stopPropagation()}
      >
        
        <button
          type="button"
          onClick={onClose}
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
          Log in or sign up
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-3.5">
          <input
            type="text"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="Phone number or email"
            className="h-14 w-full rounded-xl border border-gray-300 px-4 text-[15px] text-gray-900 placeholder:text-gray-500 focus:border-gray-900 focus:outline-none focus:ring-1 focus:ring-gray-900"
          />

          <button
            type="submit"
            className="h-12 w-full rounded-lg bg-[#DF1463] text-[15px] font-semibold text-white transition hover:bg-[#C60E55]"
          >
            Continue
          </button>
        </form>

        {/* Divider */}
        <div className="my-5 flex items-center gap-3.5">
          <div className="h-px flex-1 bg-gray-200" />
          <span className="text-[12px] font-medium text-gray-500">or</span>
          <div className="h-px flex-1 bg-gray-200" />
        </div>

                {/* Social Buttons */}
        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            className="flex h-12 w-20 items-center justify-center rounded-xl border border-gray-300 bg-white transition hover:bg-gray-50"
            aria-label="Continue with Google"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path
                fill="#4285F4"
                d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.5-1.14 2.77-2.4 3.62v3.01h3.88c2.27-2.09 3.54-5.17 3.54-8.87z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.94-2.91l-3.88-3.01c-1.08.72-2.45 1.16-4.06 1.16-3.12 0-5.77-2.11-6.72-4.96H1.22v3.1C3.2 21.31 7.29 24 12 24z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.28c-.24-.72-.38-1.49-.38-2.28s.14-1.56.38-2.28V6.62H1.22A11.98 11.98 0 0 0 0 12c0 1.94.46 3.77 1.22 5.38l4.06-3.1z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.29 0 3.2 2.69 1.22 6.62l4.06 3.1c.95-2.85 3.6-4.97 6.72-4.97z"
              />
            </svg>
          </button>

          <button
            type="button"
            className="flex h-12 w-20 items-center justify-center rounded-xl border border-gray-300 bg-white transition hover:bg-gray-50"
            aria-label="Continue with Apple"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5 fill-gray-900"
              aria-hidden="true"
            >
              <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
            </svg>
          </button>
        </div>

      </div>
    </div>
  );
};

export default AuthModal;
