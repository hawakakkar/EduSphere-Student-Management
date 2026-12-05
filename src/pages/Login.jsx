import { useNavigate } from "react-router-dom";
import React, { useState, useEffect } from "react";
import {
  FaGraduationCap,
  FaUser,
  FaChalkboardTeacher,
  FaShieldAlt,
  FaUsers,
  FaBookOpen,
  FaTrophy,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaArrowRight,
  FaMicrosoft,
  FaApple,
  FaSpinner,
  FaHeart,
} from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import school from "../assets/login-images/school-bg.png";
import logo from "/logo-images/logo.png";

const STORAGE_KEY = "smartEducationLogin";
const getSavedData = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : {};
  } catch {
    return {};
  }
};

const Login = () => {
  const navigate = useNavigate();
  const savedData = getSavedData();

  const [role, setRole] = useState(savedData.role || "student");
  const [email, setEmail] = useState(savedData.email || "");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(savedData.rememberMe || false);

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // Save preferences in LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          role,
          email,
          rememberMe,
        }),
      );
    } catch (err) {
      console.error("LocalStorage error:", err);
    }
  }, [role, email, rememberMe]);

  // Login Handler
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    setError("");
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);

      if (email === "test@test.com" && password === "123456") {
        try {
          localStorage.setItem(
            "smartEducationSession",
            JSON.stringify({
              email,
              role,
              isAuthenticated: true,
              loginTime: new Date().toISOString(),
            }),
          );
        } catch (err) {
          console.error("Session storage error:", err);
        }

        alert(`Login Successful! Welcome ${role}.`);
      } else {
        setError("Invalid email or password. (Try test@test.com / 123456)");
      }
    }, 1500);
  };

  return (
    <div
      className="relative flex min-h-screen w-full flex-col overflow-hidden bg-cover bg-center bg-no-repeat font-sans"
      style={{ backgroundImage: `url(${school})` }}
    >
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-blue-50/10 backdrop-blur-[1px]" />

      {/* Main Content */}
      <main className="relative z-10 flex w-full flex-1">
        {/* LEFT SIDE */}
        <section className="hidden w-[58%] flex-col justify-between px-10 py-9 text-slate-900 lg:flex xl:w-[59%] xl:px-16 xl:py-10">
          {/* Logo */}
          <div className="ml-9 mt-15 flex items-center gap-3">
            <img
              src={logo}
              alt="Logo"
              className="h-[90px] w-[90px] object-contain"
            />

            <div>
              <h1 className="text-[20px] font-extrabold tracking-tight text-[#071d49]">
                EduSphere
              </h1>

              <p className="text-[14px] font-medium text-slate-600">
                Smart Education Platform
              </p>
            </div>
          </div>

          {/* Welcome Content */}
          <div className="ml-12 mt-8 max-w-1xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/55 px-3 py-1 text-[12px] font-bold text-blue-800 shadow-[0_4px_15px_rgba(31,38,135,0.10)] backdrop-blur-xl">
              <FaGraduationCap className="text-[17px] text-[#0953CB]" />
              Welcome Back!
            </span>

            <h2 className="mb-4 mt-3 text-[40px] font-bold leading-[1.08] tracking-tight text-[#071d49] xl:text-[56px]">
              Smart Education
              <br />
              <span className="text-[#0953CB]">Brighter Future</span>
            </h2>

            <p className="max-w-xl text-[15px] font-medium leading-[1.8] text-[#203d6c] xl:text-[16px]">
              Continue your learning journey with Your Name, the smart platform
              for students, teachers and schools.
            </p>
          </div>

          {/* Statistics Cards */}
          <div className="ml-10 mt-5 mb-50 flex items-center  gap-8">
            {/*Students*/}
            <div className="h-[120px] w-[155px] shrink-0  rounded-[22px] border border-white/75 bg-white/45 p-4 text-center shadow-[0_5px_20px_rgba(31,38,135,0.10)] backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1 hover:bg-white/65">
              <FaUsers className="mx-auto mb-2 text-[25px] text-[#082050]" />

              <h3 className="text-[20px] font-bold text-[#082050]">10K+</h3>

              <p className="mt-1 text-xs font-medium text-slate-600">
                Happy Students
              </p>
            </div>

            <div className="  h-[120px] w-[155px] shrink-0 rounded-[22px] border border-white/75 bg-white/45 p-4 text-center shadow-[0_5px_20px_rgba(31,38,135,0.10)] backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1 hover:bg-white/65">
              <FaBookOpen className="mx-auto mb-2 text-[25px] text-[#082050]" />

              <h3 className="text-[20px] font-bold text-[#082050]">2K+</h3>

              <p className="mt-1 text-xs font-medium text-slate-600">
                Teachers
              </p>
            </div>

            <div className="h-[120px] w-[155px] shrink-0 rounded-[22px] border border-white/75 bg-white/45 p-4 text-center shadow-[0_5px_20px_rgba(31,38,135,0.10)] backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1 hover:bg-white/65">
              <FaTrophy className="mx-auto mb-2 text-[25px] text-[#082050]" />

              <h3 className="text-[20px] font-bold text-[#082050]">1.5K+</h3>

              <p className="mt-1 text-xs font-medium text-slate-600">Courses</p>
            </div>
          </div>
          <div>
            <button
              type="button"
              onClick={() => navigate("/")}
              className={`h-[40px] w-[170px] shrink-0 flex flex-1 items-center ml-7  justify-center gap-1 rounded-full border border-white/70 bg-white/60 px-6 py-4 text-[10px] font-semibold transition-all duration-300 sm:text-[10px]`}
            >
              Back to home
              <FaArrowRight className="mt-1 mx-auto items-center text-[15px] text-[#082050]" />
            </button>
          </div>
        </section>

        {/* RIGHT SIDE - LOGIN */}
        <section className="flex flex-1 items-center justify-center px-4 py-7 sm:px-8 lg:w-[42%] lg:flex-none lg:justify-start lg:py-8 lg:pl-5 lg:pr-8 xl:pl-10">
          <div className="w-full mt-25 max-h-[650px] max-w-[480px] rounded-[30px] border border-white/75 bg-white/45 p-6 shadow-[0_8px_35px_rgba(31,38,135,0.16)] backdrop-blur-2xl transition-all duration-300 sm:p-7 lg:ml-3 xl:ml-5 xl:p-8">
            {/* Login Header */}
            <div className="mb-8 mt-1 flex flex-col items-center text-center">
              {/* Logo */}
              <img
                src={logo}
                alt="Logo"
                className="mb-2  h-[75px] w-[85px] object-contain"
              />

              {/* Title */}
              <h2 className="text-[14px] font-bold  tracking-tight text-[#071d49] sm:text-[22px]">
                Login to Your Account
              </h2>

              {/* Subtitle */}
              <p className="mt-1 text-[11px] font-medium text-slate-600 sm:text-[12px]">
                Access your account to continue
              </p>
            </div>

            {/* Role Selection */}
            <div className="mb-6 flex item-center gap-1 ">
              <button
                type="button"
                onClick={() => setRole("student")}
                className={` h-[40px] w-[100px] shrink-0 flex flex-1 items-center justify-center gap-2 rounded-full border border-white/70 px-2 py-3 text-[12px] font-semibold transition-all duration-300 sm:text-[13px] ${
                  role === "student"
                    ? "border-[#071d49] bg-[#071d49] text-white shadow-[0_5px_15px_rgba(7,29,73,0.25)]"
                    : "bg-white/40 text-[#071d49] shadow-sm backdrop-blur-xl hover:bg-white/70"
                }`}
              >
                <FaUser className="text-[15px]" />
                Student
              </button>

              <button
                type="button"
                onClick={() => setRole("teacher")}
                className={`h-[40px] w-[100px] shrink-0 flex flex-1 items-center justify-center gap-2 rounded-full border border-white/70 px-2 py-3 text-[12px] font-semibold transition-all duration-300 sm:text-[13px] ${
                  role === "teacher"
                    ? "border-[#071d49] bg-[#071d49] text-white shadow-[0_5px_15px_rgba(7,29,73,0.25)]"
                    : "bg-white/40 text-[#071d49] shadow-sm backdrop-blur-xl hover:bg-white/70"
                }`}
              >
                <FaChalkboardTeacher className="text-[15px]" />
                Teacher
              </button>

              <button
                type="button"
                onClick={() => setRole("admin")}
                className={`h-[40px] w-[100px] shrink-0 flex flex-1 items-center justify-center gap-2 rounded-full border border-white/70 px-2 py-3 text-[12px] font-semibold transition-all duration-300 sm:text-[13px] ${
                  role === "admin"
                    ? "border-[#071d49] bg-[#071d49] text-white shadow-[0_5px_15px_rgba(7,29,73,0.25)]"
                    : "bg-white/40 text-[#071d49] shadow-sm backdrop-blur-xl hover:bg-white/70"
                }`}
              >
                <FaShieldAlt className="text-[15px]" />
                Admin
              </button>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-4 rounded-xl border border-red-300 bg-red-50/80 px-4 py-3 text-center text-[13px] font-semibold text-red-600 backdrop-blur-lg">
                {error}
              </div>
            )}

            {/* Login Form */}
            <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
              {/* Email */}
              <div className="relative">
                <FaEnvelope className="absolute left-5 top-1/2  -translate-y-1/2 text-[15px] text-slate-600" />

                <input
                  type="email"
                  placeholder="Email Address"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-[45px] w-full rounded-full border placeholder:text-[14px] border-white/80 bg-white/45 pl-14 pr-6 text-[10px] font-medium text-[#071d49] shadow-[0_3px_12px_rgba(31,38,135,0.07)] outline-none backdrop-blur-xl transition-all placeholder:text-slate-500 focus:border-blue-400 focus:bg-white/75 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Password */}
              <div className="relative">
                <FaLock className="absolute left-5 top-1/2 -translate-y-1/2 text-[17px] text-slate-600" />

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-[45px] w-full rounded-full border placeholder:text-[14px] border-white/80 bg-white/45 pl-14 pr-12 text-[13px] font-medium text-[#071d49] shadow-[0_3px_12px_rgba(31,38,135,0.07)] outline-none backdrop-blur-xl transition-all placeholder:text-slate-500 focus:border-blue-400 focus:bg-white/75 focus:ring-2 focus:ring-blue-100"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-[17px] text-slate-600 transition-colors hover:text-[#071d49]"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="mt-1 flex items-center justify-between gap-2 px-2">
                <label className="flex cursor-pointer items-center gap-2 text-[13px] font-semibold text-[#082050]">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-[18px] w-[18px] cursor-pointer rounded border-slate-300 accent-[#082050]"
                  />
                  Remember Me
                </label>

                <a
                  href="/forgot-password"
                  className="text-[12px] font-bold text-[#082050] transition-colors hover:text-[#0953CB] hover:underline sm:text-[13px]"
                >
                  Forgot Password?
                </a>
              </div>

              {/* Sign In */}
              <button
                type="submit"
                disabled={isLoading}
                className="mt-2 flex h-[45px] w-full items-center justify-center gap-4 rounded-full bg-[#082050] text-[14px] font-semibold text-white shadow-[0_5px_18px_rgba(7,29,73,0.20)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0953CB] hover:shadow-xl active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isLoading ? (
                  <>
                    <FaSpinner className="animate-spin text-[17px]" />
                    Signing in...
                  </>
                ) : (
                  <>
                    <FaArrowRight className="text-[18px]" />
                    Sign In
                  </>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="my-6 flex items-center gap-3">
              <div className="mb-10 h-px flex-1 bg-slate-400/40" />

              <span className="mb-12 whitespace-nowrap text-[13px] font-medium text-slate-600">
                or continue with
              </span>

              <div className="mb-10 h-px flex-1 bg-slate-400/40" />
            </div>

            {/* Social Login */}
            <div className="flex items-center gap-2 top-1/2 -translate-y-3/2">
              <button
                type="button"
                className="h-[34px] w-[85px] shrink-0 flex flex-1 items-center justify-center gap-1 rounded-full border border-white/80 bg-white/45 px-1 py-1 text-[10px] font-semibold text-[#071d49] shadow-sm backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:bg-white/75"
              >
                <FcGoogle size={13} />
                Google
              </button>

              <button
                type="button"
                className="h-[34px] w-[85px] shrink-0 flex flex-1 items-center justify-center gap-1 rounded-full border border-white/80 bg-white/45 px-1 py-1 text-[10px] font-semibold text-[#071d49] shadow-sm backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:bg-white/75"
              >
                <FaMicrosoft size={15} color="#00a4ef" />
                Microsoft
              </button>

              <button
                type="button"
                className="h-[34px] w-[85px] shrink-0 flex flex-1 items-center justify-center gap-1 rounded-full border border-white/80 bg-white/45 px-1 py-1 text-[10px] font-semibold text-[#071d49] shadow-sm backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:bg-white/75"
              >
                <FaApple size={16} />
                Apple
              </button>
            </div>

            {/* Sign Up */}
            <p className=" -translate-y-3/2 text-center text-[13px] font-medium text-slate-700">
              Don't have an account?
              <a
                href="/signup"
                className="ml-2 font-extrabold text-[#082050] transition-colors hover:text-[#0953CB] hover:underline"
              >
                Sign Up
              </a>
            </p>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="relative z-10 flex flex-col items-center justify-between gap-4 border-t border-white/80 bg-white/55 px-6 py-4 shadow-[0_-5px_25px_rgba(15,35,90,0.08)] backdrop-blur-2xl md:flex-row md:px-10 lg:px-14">
        {/* Security */}
        <div className="flex items-center gap-3">
          <FaShieldAlt className="text-[27px] text-[#071d49]" />

          <div>
            <h4 className="text-[13px] font-extrabold text-[#071d49]">
              Secure & Reliable
            </h4>

            <p className="text-[11px] text-slate-600">
              Your data is always safe with us.
            </p>
          </div>
        </div>

        {/* Powered By */}
        <div className="hidden items-center gap-3 border-l border-slate-400/50 pl-8 md:flex">
          <FaHeart className="text-[27px] text-[#071d49]" />

          <div>
            <h4 className="text-[13px] font-extrabold text-[#071d49]">
              Powered by EduSphere
            </h4>

            <p className="text-[11px] text-slate-600">
              Your future is bright with us.
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center">
          <p className="text-[11px] font-medium text-slate-600">
            © 2025 Your Name. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Login;
