import {
  AlertCircle,
  Building,
  ChevronDown,
  Chrome,
  Eye,
  EyeOff,
  Globe,
  Loader2,
} from "lucide-react";
import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider, microsoftProvider } from "../firebase";

const Login = ({ setUserEmail }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState("English (UK)");
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const languages = ["English (UK)", "English (US)", "Español", "Français"];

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
      navigate("/user-dashboard");
    }
  }, [success, navigate]);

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
      const userName = getNameFromEmail(email);

      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userName", userName);

      setUserEmail(email);

      navigate("/user-dashboard");
      setIsLoading(false);
    }, 1500);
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
      <div className="hidden md:block w-[40%] lg:w-[35%] relative overflow-hidden rounded-tr-4xl rounded-br-4xl shadow-xl z-10">
        <img
          src="/image 1.png"
          alt="Background"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-teal-900/20 mix-blend-overlay"></div>
      </div>

      <div className="flex-1 flex flex-col relative">
        <div className="absolute top-6 right-6 z-20">
          <div className="relative">
            <button
              onClick={() => setIsLangOpen(!isLangOpen)}
              className="flex items-center space-x-2 text-gray-600 hover:text-teal-600 transition-colors text-sm font-medium px-3 py-2 rounded-md hover:bg-gray-50"
            >
              <Globe className="w-4 h-4" />
              <span>{selectedLang}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  isLangOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isLangOpen && (
              <div className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-lg border border-gray-100 py-1">
                {languages.map((lang) => (
                  <button
                    key={lang}
                    onClick={() => {
                      setSelectedLang(lang);
                      setIsLangOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-teal-50 hover:text-teal-700"
                  >
                    {lang}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center p-8 lg:p-16">
          <div className="w-full max-w-md space-y-8">
            <div className="text-center flex flex-col items-center justify-center">
              <img
                src="/Group 4.jpg"
                alt="Uptoskills Logo"
                className="h-16 mb-2 object-contain"
              />
              <span className="sr-only">UPTOSKILLS</span>
            </div>

            <div className="text-center mb-6">
              <div className="text-2xl font-bold text-teal-600">
                WELCOME{" "}
                <span className="text-2xl font-bold text-orange-400">BACK</span>
              </div>
              <p className="text-gray-500 text-sm mt-1">
                Please enter your details and continue your journey with us.
              </p>
            </div>

            <div className="space-y-3 mb-6">
              <button
                onClick={handleMicrosoftSignup}
                className="flex items-center justify-center w-full py-2.5 px-4 border border-gray-300 rounded-lg shadow-sm text-gray-700 hover:bg-gray-100 transition-colors"
              >
                <Building className="w-5 h-5 text-gray-600 mr-3" />
                <span className="font-medium">Login with Microsoft</span>
              </button>

              <button
                onClick={handleGoogleSignup}
                className="flex items-center justify-center w-full py-2.5 px-4 border border-gray-300 rounded-lg shadow-sm text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <Chrome className="w-5 h-5 text-blue-600 mr-3" />
                <span className="font-medium">Login with Google</span>
              </button>
            </div>

            <div className="flex items-center my-6">
              <hr className="flex-grow border-gray-300" />
              <span className="mx-4 text-gray-400 font-medium text-sm">OR</span>
              <hr className="flex-grow border-gray-300" />
            </div>

            {error && (
              <div className="mb-4 flex items-center p-3.5 rounded-lg bg-red-50 border border-red-300 text-red-500">
                <AlertCircle className="w-5 h-5 mr-3" />
                <span>{error}</span>
              </div>
            )}

            <form className="space-y-5" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  E-mail
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-teal-400"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Password
                </label>
                <div className="relative">
                  <input
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-teal-400"
                    type={showPassword ? "text" : "password"}
                    placeholder=".........."
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 bg-teal-800 text-white font-semibold rounded-lg hover:bg-teal-700 flex items-center justify-center"
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-6 animate-spin" />
                ) : (
                  "Log In"
                )}
              </button>
            </form>

            <p className="text-center text-sm text-gray-600 mt-8">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="font-semibold text-amber-500 hover:underline"
              >
                Sign Up!
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
