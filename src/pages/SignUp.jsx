import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaGraduationCap,
  FaBookOpen,
  FaChartBar,
  FaTrophy,
  FaShieldAlt,
  FaHeart,
  FaArrowRight,
} from "react-icons/fa";

import SignUpForm from "../components/auth/SignUpForm";
import school from "../assets/login-images/school-bg.png";
import logo from "/logo-images/logo.png";

export default function SignUp() {
  const navigate = useNavigate();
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
              Join Our Community
            </span>

            <h2 className="mb-1 mt-3 text-[40px] font-bold leading-[1.08] tracking-tight text-[#071d49] xl:text-[56px]">
              Create Your Account
              <br />
              <span className="text-[#0953CB]">
                Start Your Learning Journey
              </span>
            </h2>

            <p className="max-w-xl text-[15px] font-medium leading-[1.8] text-[#203d6c] xl:text-[16px]">
              Be a part of our smart education platform and
              <br />
              unlock endless learning opportunities.
            </p>
          </div>

          {/* Statistics Cards */}
          <div className="ml-10 mb-50 mt-5 flex items-center gap-8">
            <div className="h-[120px] w-[155px] shrink-0 rounded-[22px] border border-white/75 bg-white/45 p-4 text-center shadow-[0_5px_20px_rgba(31,38,135,0.10)] backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1 hover:bg-white/65">
              <FaBookOpen className="mx-auto mb-2 text-[25px] text-[#082050]" />

              <h3 className="text-[20px] font-bold text-[#082050]">Access</h3>

              <p className="mt-1 text-xs font-medium text-slate-600">
                Quality Courses
              </p>
            </div>

            <div className="h-[120px] w-[155px] shrink-0 rounded-[22px] border border-white/75 bg-white/45 p-4 text-center shadow-[0_5px_20px_rgba(31,38,135,0.10)] backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1 hover:bg-white/65">
              <FaChartBar className="mx-auto mb-2 text-[25px] text-[#082050]" />

              <h3 className="text-[20px] font-bold text-[#082050]">
                Track Your
              </h3>

              <p className="mt-1 text-xs font-medium text-slate-600">
                Progress
              </p>
            </div>

            <div className="h-[120px] w-[155px] shrink-0 rounded-[22px] border border-white/75 bg-white/45 p-4 text-center shadow-[0_5px_20px_rgba(31,38,135,0.10)] backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1 hover:bg-white/65">
              <FaTrophy className="mx-auto mb-2 text-[25px] text-[#082050]" />

              <h3 className="text-[20px] font-bold text-[#082050]">Achieve</h3>

              <p className="mt-1 text-xs font-medium text-slate-600">
                Your Goals
              </p>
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

        {/* RIGHT SIDE - SIGN UP */}
        <section className="flex flex-1 items-center justify-center px-4 py-7 sm:px-8 lg:w-[42%] lg:flex-none lg:justify-start lg:py-8 lg:pl-5 lg:pr-8 xl:pl-10">
          <SignUpForm />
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
}
