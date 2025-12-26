import React, { useState, useEffect } from "react";
import { Eye, EyeOff, ChevronDown, AlertCircle, Loader2 } from "lucide-react";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider, microsoftProvider } from "../firebase";

import { useNavigate } from "react-router-dom";

export default function App() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (success) {
      navigate("/user-dashboard");
    }
  }, [success, navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { email, password, firstName, lastName } = formData;

    // Basic Validation
    if (!email || !password || !firstName || !lastName) {
      setError("Please fill in all fields.");
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError("Password should be at least 6 characters.");
      setLoading(false);
      return;
    }

    try {
      // --- ALTERNATIVE: REST API SIMULATION ---
      await new Promise((resolve) => setTimeout(resolve, 2000)); // Simulate API delay

      // Simulate specific error for demo purposes
      if (email.includes("error")) {
        throw new Error("Simulation: This email triggers an error.");
      }

      // Mock Success: Store user in localStorage for demo
      const user = { firstName, lastName, email };
      localStorage.setItem("currentUser", JSON.stringify(user));

      setSuccess(true);
      setFormData({ firstName: "", lastName: "", email: "", password: "" });
      console.log("User registered successfully:", user);
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to create account. Please try again.");
    } finally {
      setLoading(false);
    }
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
    // 1. Wrapper: Full screen, white background, prevent scrolling with h-screen and overflow-hidden
    <div className="h-screen w-full bg-white font-sans overflow-hidden">
      {/* 2. Main Container: Full height flex layout */}
      <div className="w-full h-full flex flex-col md:flex-row">
        {/* Left Side - Image Section 
            - Changed: md:w-1/3 (Exactly 33.33% width)
            - Kept: rounded-tr-[3rem] rounded-br-[3rem]
        */}
        <div className="relative hidden md:block md:w-1/3 bg-sky-100 rounded-tr-[3rem] rounded-br-[3rem] overflow-hidden h-full">
          <div className="absolute inset-0">
            <img
              src="image 1.png"
              alt="Signup Visual"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.style.display = "none";
                e.target.parentElement.classList.add(
                  "flex",
                  "items-center",
                  "justify-center",
                  "text-gray-400",
                  "bg-sky-50"
                );
                e.target.parentElement.innerHTML =
                  '<div class="text-center p-8"><div>Image not found</div><div class="text-sm opacity-75">image 1.png</div></div>';
              }}
            />
          </div>
        </div>

        {/* Right Side - Form Section 
            - Changed: md:w-2/3 (Takes up remaining 66.66% width)
        */}
        <div className="w-full md:w-2/3 p-6 md:p-10 lg:p-16 relative flex flex-col justify-center h-full overflow-y-auto">
          {/* Language Selector Top Right */}
          <div className="absolute top-6 right-6 md:top-8 md:right-8 flex items-center text-gray-400 text-sm cursor-pointer hover:text-gray-600 z-10">
            <span>English (UK)</span>
            <ChevronDown size={16} className="ml-1" />
          </div>

          <div className="max-w-md mx-auto w-full flex flex-col justify-center">
            {/* Header & Logo */}
            <div className="text-center mb-6 md:mb-8">
              <div className="h-14 md:h-16 mb-4 flex items-center justify-center">
                <img
                  src="Group 4.jpg"
                  alt="Uptoskills Logo"
                  className="h-full object-contain"
                  onError={(e) => {
                    e.target.style.display = "none";
                    e.target.parentElement.innerHTML =
                      '<span class="text-2xl font-bold text-teal-500">Uptoskills</span>';
                  }}
                />
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-teal-400 tracking-wide mb-2">
                WELCOME
              </h1>
              <p className="text-gray-400 text-xs md:text-sm">
                Please enter your details and start your
                <br />
                journey with us
              </p>
            </div>

            {/* Social Login Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <button
                onClick={handleMicrosoftSignup}
                className="flex-1 flex items-center justify-center gap-2 border border-gray-300 py-2.5 px-4 rounded-lg hover:bg-gray-50 transition-colors text-xs font-medium text-gray-600"
              >
                <i className="fab fa-microsoft text-blue-500 text-lg"></i>
                <span>Sign up with Microsoft</span>
              </button>
              <button
                onClick={handleGoogleSignup}
                className="flex-1 flex items-center justify-center gap-2 border border-gray-300 py-2.5 px-4 rounded-lg hover:bg-gray-50 transition-colors text-xs font-medium text-gray-600"
              >
                <i className="fab fa-google text-red-500 text-lg"></i>
                <span>Sign up with Google</span>
              </button>
            </div>

            {/* Divider */}
            <div className="relative flex items-center justify-center mb-6">
              <div className="border-t border-gray-200 w-full absolute"></div>
              <span className="bg-white px-3 relative z-10 text-gray-400 text-xs">
                -- OR --
              </span>
            </div>

            {/* Error Message Display */}
            {error && (
              <div className="mb-4 p-3 bg-red-50 text-red-500 text-xs rounded-lg flex items-center border border-red-200">
                <AlertCircle size={16} className="mr-2 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Success Message Display */}
            {success && (
              <div className="mb-4 p-3 bg-green-50 text-green-600 text-xs rounded-lg flex items-center justify-center text-center border border-green-200">
                Account created successfully! (Mock)
              </div>
            )}

            {/* Form Inputs */}
            <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      placeholder=" "
                      required
                      className="peer w-full border-b border-gray-300 py-2 text-gray-900 focus:outline-none focus:border-teal-400 placeholder-transparent bg-transparent"
                    />
                    <label className="absolute left-0 -top-3.5 text-gray-500 text-xs transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-gray-600 peer-focus:text-xs">
                      First Name
                    </label>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="relative">
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      placeholder=" "
                      required
                      className="peer w-full border-b border-gray-300 py-2 text-gray-900 focus:outline-none focus:border-teal-400 placeholder-transparent bg-transparent"
                    />
                    <label className="absolute left-0 -top-3.5 text-gray-500 text-xs transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-gray-600 peer-focus:text-xs">
                      Last Name
                    </label>
                  </div>
                </div>
              </div>

              <div className="relative pt-2">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder=" "
                  required
                  className="peer w-full border-b border-gray-300 py-2 text-gray-900 focus:outline-none focus:border-teal-400 placeholder-transparent bg-transparent"
                />
                <label className="absolute left-0 -top-1.5 text-gray-500 text-xs transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-4 peer-focus:-top-1.5 peer-focus:text-gray-600 peer-focus:text-xs">
                  E-mail
                </label>
                <span className="absolute right-0 top-4 text-gray-400 text-xs pointer-events-none opacity-0 peer-focus:opacity-100 transition-opacity hidden sm:block">
                  @gmail.com
                </span>
              </div>

              <div className="relative pt-2">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder=" "
                  required
                  minLength={6}
                  className="peer w-full border-b border-gray-300 py-2 text-gray-900 focus:outline-none focus:border-teal-400 placeholder-transparent pr-8 bg-transparent"
                />
                <label className="absolute left-0 -top-1.5 text-gray-500 text-xs transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-4 peer-focus:-top-1.5 peer-focus:text-gray-600 peer-focus:text-xs">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-0 top-4 text-gray-400 hover:text-gray-600 focus:outline-none"
                >
                  {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                </button>
              </div>

              <div className="pt-6 md:pt-8">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-teal-100 text-teal-800 font-bold py-3 px-4 rounded-lg shadow-sm hover:bg-teal-200 transition-all transform hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center text-sm md:text-base"
                  style={{
                    background: loading
                      ? "#e5e7eb"
                      : "linear-gradient(90deg, #d1fae5 0%, #a7f3d0 100%)",
                  }}
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin mr-2 h-4 w-4" />
                      Creating Account...
                    </>
                  ) : (
                    "CREATE ACCOUNT"
                  )}
                </button>
              </div>

              <div className="text-center pt-4 pb-4 md:pb-0">
                <p className="text-xs text-gray-500">
                  Already have an account?{" "}
                  <a
                    href="/login"
                    className="text-red-400 hover:text-red-500 font-semibold"
                  >
                    Login
                  </a>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
