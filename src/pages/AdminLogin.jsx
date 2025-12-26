import {
  Loader2,
  UserCheck,
  XCircle,
  Lock,
  Building,
  Chrome,
} from "lucide-react";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider, microsoftProvider } from "../firebase";

const AdminLogin = ({ setUserEmail }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const [Loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const validatePassword = (password) => {
    const minLength = 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

    if (password.length < minLength)
      return "Password must be at least 8 characters long.";
    if (!hasUpperCase)
      return "Password must contain at least one uppercase letter.";
    if (!hasLowerCase)
      return "Password must contain at least one lowercase letter.";
    if (!hasNumbers) return "Password must contain at least one number.";
    if (!hasSpecialChar)
      return "Password must contain at least one special character.";

    return null;
  };

  useEffect(() => {
    if (success) {
      navigate("/admin-dashboard");
    }
  }, [success, navigate]);

  // FIXED: Function is now used in handleSubmit
  const getNameFromEmail = (email) => {
    if (!email) return "Guest User";
    const namePart = email.split("@")[0];
    return (
      namePart
        .replace(/[0-9]/g, "")
        .replace(/[._]/g, " ")
        .replace(/\b\w/g, (l) => l.toUpperCase())
        .trim() || "User"
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter both email and password");
      return;
    }

    const passwordError = validatePassword(password);
    if (passwordError) {
      setError(passwordError);
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      const adminName = getNameFromEmail(email); // <-- FIXED (now used)
      console.log("Logged in Admin:", adminName);

      setUserEmail(email);
      navigate("/admin-dashboard");
    }, 800);
  };

  const handleGoogleSignup = async () => {
    setLoading(true);
    setError("");

    try {
      const result = await signInWithPopup(auth, googleProvider);
      console.log("Google User:", result.user);
      setSuccess(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleMicrosoftSignup = async () => {
    setLoading(true);
    setError("");

    try {
      const result = await signInWithPopup(auth, microsoftProvider);
      console.log("Microsoft User:", result.user);
      setSuccess(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen font-inter bg-white">
      <div className="hidden md:block w-1/3 h-screen relative p-0 m-0 overflow-hidden">
        <button
          onClick={() => navigate("/")}
          className="absolute top-6 left-6 z-20 text-white hover:text-gray-300 flex items-center gap-2 font-medium transition-colors"
        >
          ← Back
        </button>

        <div>
          <img
            src="/image 1.png"
            alt="Admin Portal Background"
            className="absolute inset-0 w-full h-full rounded-r-4xl object-cover"
            onError={(e) => {
              e.target.src =
                "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80";
            }}
          />
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-8">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center flex flex-col items-center justify-center">
            <img
              src="/Group 4.jpg"
              alt="Uptoskills Logo"
              className="h-20 mb-2 object-contain"
              onError={(e) => {
                e.target.style.display = "none";
                e.target.nextSibling.style.display = "block";
              }}
            />
            <h1 className="text-3xl font-bold text-teal-800 hidden">
              UPTOSKILLS
            </h1>
            <h2 className="text-xl font-bold text-slate-800 tracking-widest mt-2">
              ADMIN
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              Secure Management Gateway
            </p>
          </div>

          {/* Social Logins */}
          <div className="space-y-3 mt-4">
            <button
              onClick={handleMicrosoftSignup}
              className="flex items-center justify-center w-full py-2.5 px-4 border border-gray-300 rounded-lg shadow-sm text-gray-700 hover:bg-gray-100 transition-colors"
            >
              <Building className="w-5 h-5 text-gray-600 mr-3" />
              <span className="font-medium">Sign up with Microsoft</span>
            </button>
            <button
              onClick={handleGoogleSignup}
              className="flex items-center justify-center w-full py-2.5 px-4 border border-gray-300 rounded-lg shadow-sm text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <Chrome className="w-5 h-5 text-blue-600 mr-3" />
              <span className="font-medium">Sign up with Google</span>
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center my-6">
            <hr className="flex-grow border-gray-300" />
            <span className="mx-4 text-gray-400 font-medium text-sm">OR</span>
            <hr className="flex-grow border-gray-300" />
          </div>

          <div className="pt-4">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Admin ID
                </label>
                <div className="relative">
                  <UserCheck className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                  <input
                    type="email"
                    placeholder="admin@uptoskill.com"
                    className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Passkey
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              {error && (
                <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg flex items-center animate-pulse">
                  <XCircle className="w-4 h-4 mr-2" />
                  {error}
                </div>
              )}

              <button
                disabled={Loading}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 rounded-lg transition-all transform active:scale-[0.98] flex items-center justify-center shadow-lg"
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  "Access Dashboard"
                )}
              </button>
            </form>
          </div>

          <div className="text-center pt-4">
            <p className="text-xs text-slate-400">
              Unauthorized access is prohibited.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
