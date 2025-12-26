import { Shield, TrendingUp, User } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router";

const LandingPage = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 font-sans">
      <div className="text-center max-w-2xl mb-12">
        <div className="flex justify-center mb-4">
          <div className="bg-teal-400 p-3 rounded-xl -ml-6">
            <TrendingUp className="w-10 h-10 text-white" />
          </div>
        </div>
        <img
          src="/Group 4.jpg" // <-- put your image path here
          alt="UptoSkill Logo"
          className="h-16 w-auto my-4 gap-6" // adjust size as needed
        />
        <p className="text-lg text-slate-600 -ml-3 font-semibold">
          Lead Generation & CRM Platform
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-8 w-full max-w-4xl">
        <div
          onClick={() => navigate("/login")}
          className="bg-amber-50 p-8 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer border border-slate-200 group"
        >
          <div className="bg-indigo-50 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:bg-indigo-100 transition-colors">
            <User className="w-8 h-8 text-indigo-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">
            User Portal
          </h2>
          <p className="text-slate-500">
            Access your personal dashboard and tools.
          </p>
          <div className="mt-6 text-indigo-600 font-medium flex items-center">
            Login as User →
          </div>
        </div>
        <div
          onClick={() => navigate("/admin-login")}
          className="bg-amber-50 p-8 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer border border-slate-200 group relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 bg-slate-900 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
            MANAGEMENT
          </div>
          <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:bg-slate-200 transition-colors">
            <Shield className="w-8 h-8 text-slate-800" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">
            Admin Console
          </h2>
          <p className="text-slate-500">Manage users and settings.</p>
          <div className="mt-6 text-slate-800 font-medium flex items-center">
            Login as Admin →
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
