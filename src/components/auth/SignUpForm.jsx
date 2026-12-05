import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUser,
  FaChalkboardTeacher,
  FaShieldAlt,
  FaArrowRight,
  FaUserPlus,
  FaMicrosoft,
  FaApple,
} from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { User, Mail } from "lucide-react";
import PasswordInput from "./PasswordInput";
import logo from "/logo-images/logo.png";

export default function SignUpForm() {
  const navigate = useNavigate();

  const [role, setRole] = useState("student");
  const [fullname, setfullname] = useState("");
  const [Email, setEmail] = useState("");
  const [agree, setAgree] = useState(false);

  const pattern = /^[A-Za-z\u0600-\u06FF\s]*$/;
  const patternEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const [err, seterr] = useState(false);
  const [errEmail, setErremail] = useState(false);

  const change = (event) => {
    const value = event.target.value;

    if (pattern.test(value)) {
      setfullname(value);
      seterr(false);
    } else {
      seterr(true);
    }
  };

  const ChangeEmail = (event) => {
    const emailValue = event.target.value;
    setEmail(emailValue);
    setErremail(!patternEmail.test(emailValue));
  };

  return (
    <div className="mt-25 h-auto min-h-[650px] w-full max-w-[480px] rounded-[30px] border border-white/75 bg-white/45 p-5 shadow-[0_8px_35px_rgba(31,38,135,0.16)] backdrop-blur-2xl transition-all duration-300 sm:p-6 lg:ml-3 lg:h-[650px] lg:min-h-0 xl:ml-5 xl:p-7">
      {/* Header */}
      <div className="mb-3 mt-0 flex flex-col items-center text-center">
        <img
          src={logo}
          alt="Logo"
          className="mb-1 h-[60px] w-[70px] object-contain"
        />

        <h2 className="text-[19px] font-bold tracking-tight text-[#071d49]">
          Sign Up to Your Account
        </h2>

        <p className="mt-1 text-[11px] font-medium text-slate-600">
          Fill in the details below to get started
        </p>
      </div>

      {/* Role Selection */}
      <div className="mb-3 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setRole("student")}
          className={`flex h-[38px] flex-1 items-center justify-center gap-1 rounded-full border border-white/70 px-1 text-[11px] font-semibold transition-all sm:text-[12px] ${
            role === "student"
              ? "border-[#071d49] bg-[#071d49] text-white shadow-[0_5px_15px_rgba(7,29,73,0.25)]"
              : "bg-white/40 text-[#071d49] shadow-sm hover:bg-white/70"
          }`}
        >
          <FaUser className="text-[13px]" />
          Student
        </button>

        <button
          type="button"
          onClick={() => setRole("teacher")}
          className={`flex h-[38px] flex-1 items-center justify-center gap-1 rounded-full border border-white/70 px-1 text-[11px] font-semibold transition-all sm:text-[12px] ${
            role === "teacher"
              ? "border-[#071d49] bg-[#071d49] text-white shadow-[0_5px_15px_rgba(7,29,73,0.25)]"
              : "bg-white/40 text-[#071d49] shadow-sm hover:bg-white/70"
          }`}
        >
          <FaChalkboardTeacher className="text-[13px]" />
          Teacher
        </button>

        <button
          type="button"
          onClick={() => setRole("admin")}
          className={`flex h-[38px] flex-1 items-center justify-center gap-1 rounded-full border border-white/70 px-1 text-[11px] font-semibold transition-all sm:text-[12px] ${
            role === "admin"
              ? "border-[#071d49] bg-[#071d49] text-white shadow-[0_5px_15px_rgba(7,29,73,0.25)]"
              : "bg-white/40 text-[#071d49] shadow-sm hover:bg-white/70"
          }`}
        >
          <FaShieldAlt className="text-[13px]" />
          Admin
        </button>
      </div>

      {/* Sign Up Form */}
      <form
        className="flex flex-col gap-2"
        onSubmit={(e) => {
          e.preventDefault();

          if (!fullname.trim() || !pattern.test(fullname)) {
            seterr(true);
            return;
          }

          if (!patternEmail.test(Email)) {
            setErremail(true);
            return;
          }

          if (!agree) {
            alert("Please accept Terms & Conditions.");
            return;
          }

          alert("Registration form submitted!");
        }}
      >
        {/* Full Name */}
        <div>
          <div className="relative flex h-[40px] items-center rounded-full border border-white/80 bg-white/45 shadow-[0_3px_12px_rgba(31,38,135,0.07)] backdrop-blur-xl transition-all focus-within:border-blue-400 focus-within:bg-white/75 focus-within:ring-2 focus-within:ring-blue-100">
            <User className="absolute left-5 text-[#082050]" size={17} />

            <input
              type="text"
              placeholder="Full Name"
              required
              value={fullname}
              onChange={change}
              className="h-full w-full rounded-full bg-transparent pl-12 pr-5 text-[13px] font-medium text-[#071d49] outline-none placeholder:text-slate-500"
            />
          </div>

          {err && (
            <p className="ml-5 mt-1 text-[10px] text-red-500">
              Invalid Full Name
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <div className="relative flex h-[40px] items-center rounded-full border border-white/80 bg-white/45 shadow-[0_3px_12px_rgba(31,38,135,0.07)] backdrop-blur-xl transition-all focus-within:border-blue-400 focus-within:bg-white/75 focus-within:ring-2 focus-within:ring-blue-100">
            <Mail className="absolute left-5 text-[#082050]" size={17} />

            <input
              type="email"
              placeholder="Email Address"
              required
              value={Email}
              onChange={ChangeEmail}
              className="h-full w-full rounded-full bg-transparent pl-12 pr-5 text-[13px] font-medium text-[#071d49] outline-none placeholder:text-slate-500"
            />
          </div>

          {errEmail && (
            <p className="ml-5 mt-1 text-[10px] text-red-500">Invalid Email</p>
          )}
        </div>

        {/* Password */}
        <PasswordInput />

        {/* Terms & Conditions */}
        <div className="mt-1 flex items-center gap-2 px-2">
          <input
            type="checkbox"
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
            className="h-[17px] w-[17px] shrink-0 cursor-pointer accent-[#0953CB]"
          />

          <p className="text-[10px] font-semibold text-[#082050]">
            I agree to the{" "}
            <span className="text-[#0953CB]">Terms & Conditions</span> and{" "}
            <span className="text-[#0953CB]">Privacy Policy</span>
          </p>
        </div>

        {/* Create Account */}
        <button
          type="submit"
          className="mt-1 flex h-[40px] w-full items-center justify-center gap-3 rounded-full bg-[#082050] text-[13px] font-semibold text-white shadow-[0_5px_18px_rgba(7,29,73,0.20)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0953CB] hover:shadow-xl active:scale-[0.98]"
        >
          <FaUserPlus className="text-[15px]" />
          Create Account
          <FaArrowRight className="text-[16px]" />
        </button>
      </form>

      {/* Divider */}
      <div className="my-3 flex items-center gap-3">
        <div className="h-px flex-1 bg-slate-400/40" />

        <span className="whitespace-nowrap text-[11px] font-medium text-slate-600">
          or sign up with
        </span>

        <div className="h-px flex-1 bg-slate-400/40" />
      </div>

      {/* Social Buttons */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="flex h-[34px] flex-1 items-center justify-center gap-1 rounded-full border border-white/80 bg-white/45 text-[10px] font-semibold text-[#071d49] shadow-sm backdrop-blur-xl transition hover:bg-white/75"
        >
          <FcGoogle size={15} />
          Google
        </button>

        <button
          type="button"
          className="flex h-[34px] flex-1 items-center justify-center gap-1 rounded-full border border-white/80 bg-white/45 text-[10px] font-semibold text-[#071d49] shadow-sm backdrop-blur-xl transition hover:bg-white/75"
        >
          <FaMicrosoft size={14} color="#00a4ef" />
          Microsoft
        </button>

        <button
          type="button"
          className="flex h-[34px] flex-1 items-center justify-center gap-1 rounded-full border border-white/80 bg-white/45 text-[10px] font-semibold text-[#071d49] shadow-sm backdrop-blur-xl transition hover:bg-white/75"
        >
          <FaApple size={15} />
          Apple
        </button>
      </div>

      {/* Sign In */}
      <p className="mt-3 text-center text-[11px] font-medium text-slate-700">
        Already have an account?
        <button
          type="button"
          onClick={() => navigate("/pages/login")}
          className="ml-2 font-extrabold text-[#082050] transition-colors hover:text-[#0953CB] hover:underline"
        >
          Sign In
        </button>
      </p>
    </div>
  );
}
