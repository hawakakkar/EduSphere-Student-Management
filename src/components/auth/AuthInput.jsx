import React, { useState } from "react";
import {
  GraduationCap,
  User,
  Mail,
  BookOpen,
  ShieldCheck,
  ArrowRight,
  UserPlus,
} from "lucide-react";
import AuthInput from "./AuthInput";
import PasswordInput from "./PasswordInput";

export default function AuthInput() {
  // نگهداری نقش انتخاب شده (دانشجو، استاد یا ادمین)
  const [role, setRole] = useState("Student");

  return (
    <div className="w-full max-w-md bg-white/85 backdrop-blur-md p-8 rounded-3xl shadow-xl border border-white">
      {/* لوگو و تیتر بالای فرم */}
      <div className="flex flex-col items-center text-center mb-6">
        <div className="text-slate-900 mb-2">
          <GraduationCap size={44} strokeWidth={2.2} />
        </div>
        <h2 className="text-2xl font-bold text-slate-900">
          Sign Up to Your Account
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Fill in the details below to get started
        </p>
      </div>

      {/* دکمه‌های انتخاب نقش (Student / Teacher / Admin) */}
      <div className="grid grid-cols-3 gap-2 mb-6">
        {[
          { name: "Student", icon: User },
          { name: "Teacher", icon: BookOpen },
          { name: "Admin", icon: ShieldCheck },
        ].map((item) => {
          const IconComponent = item.icon;
          const isSelected = role === item.name;

          return (
            <button
              key={item.name}
              type="button"
              onClick={() => setRole(item.name)}
              className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-full text-sm font-medium transition ${
                isSelected
                  ? "bg-[#0f294a] text-white shadow-md"
                  : "bg-white text-slate-700 hover:bg-slate-100"
              }`}
            >
              <IconComponent size={16} />
            </button>
          );
        })}
      </div>

      {/* فیلدهای فرم که در مراحل قبل ساختیم */}
      <form>
        <AuthInput icon={User} type="text" placeholder="Full Name" />
        <AuthInput icon={Mail} type="email" placeholder="Email Address" />
        <PasswordInput placeholder="Password" />
        <PasswordInput placeholder="Confirm Password" />

        {/* چک‌باکس قوانین */}
        <div className="flex items-center gap-2 mb-6 text-sm text-slate-600">
          <input
            type="checkbox"
            id="terms"
            className="w-4 h-4 rounded accent-[#0f294a]"
          />
          <label htmlFor="terms">
            I agree to the{" "}
            <span className="font-semibold text-slate-900">
              Terms & Conditions
            </span>{" "}
            and{" "}
            <span className="font-semibold text-slate-900">Privacy Policy</span>
          </label>
        </div>

        {/* دکمه اصلی ساخت حساب */}
        <button
          type="submit"
          className="w-full py-3.5 bg-[#0f294a] hover:bg-[#173b69] text-white font-semibold rounded-full flex items-center justify-center gap-2 shadow-lg transition"
        >
          <UserPlus size={20} />
          <span>Create Account</span>
          <ArrowRight size={20} />
        </button>
      </form>

      {/* لینک ورود */}
      <p className="text-center text-sm text-slate-600 mt-6">
        Already have an account?{" "}
        <a href="#" className="font-bold text-[#0f294a] hover:underline">
          Sign In
        </a>
      </p>
    </div>
  );
}
