import { useState } from "react";
import {
  Search,
  Sun,
  Moon,
  Bell,
  ChevronDown,
  UserRound,
  Settings,
  CircleHelp,
  LogOut,
} from "lucide-react";

const Header = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const toggleTheme = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);

    document.documentElement.classList.toggle("dark", newMode);
  };

  return (
    <header className="sticky top-0 z-40 flex h-[74px] w-full items-center justify-between rounded-bl-[45px] rounded-br-[45px] gap-4 border-b border-[#dce3ef] bg-[#fff] px-5 rounded-5xl shadow-[0_2px_8px_rgba(8,32,80,0.04)] sm:px-7 lg:px-9">
      {/* Search Box */}
      <div className="flex h-[43px] w-full max-w-[420px] items-center gap-3 rounded-full bg-[#eaf0ff] px-4 transition-all duration-200 focus-within:ring-2 focus-within:ring-blue-200">
        <Search size={20} className="shrink-0 text-[#082050]" />

        <input
          type="text"
          placeholder="Search anything..."
          className="h-full w-full bg-transparent text-[13px] font-medium text-[#082050] outline-none placeholder:text-[#52709f]"
        />
      </div>

      {/* Right Side Actions */}
      <div className="flex shrink-0 items-center gap-3 sm:gap-4">
        {/* Dark / Light Mode */}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle dark mode"
          className="flex h-[43px] w-[43px] items-center justify-center rounded-full bg-[#eaf0ff] text-[#082050] transition-all duration-200 hover:bg-[#dce7ff]"
        >
          {darkMode ? <Moon size={21} /> : <Sun size={21} />}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfile(false);
            }}
            aria-label="Notifications"
            className="relative flex h-[43px] w-[43px] items-center justify-center rounded-full bg-[#eaf0ff] text-[#082050] transition-all duration-200 hover:bg-[#dce7ff]"
          >
            <Bell size={21} />

            <span className="absolute right-[2px] top-[-3px] flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#ef3349] px-1 text-[10px] font-bold text-white">
              2
            </span>
          </button>

          {showNotifications && (
            <div className="absolute right-0 top-[53px] w-[260px] rounded-2xl border border-[#e3eafa] bg-white p-4 text-[#082050] shadow-xl">
              <h3 className="mb-3 text-[14px] font-bold">Notifications</h3>

              <div className="border-b border-slate-100 py-2 text-[12px]">
                <p className="font-semibold">New assignment</p>
                <p className="mt-1 text-slate-500">
                  You have a new assignment.
                </p>
              </div>

              <div className="py-2 text-[12px]">
                <p className="font-semibold">Upcoming class</p>
                <p className="mt-1 text-slate-500">
                  Your next class is coming soon.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setShowProfile(!showProfile);
              setShowNotifications(false);
            }}
            className="flex h-[48px] items-center gap-2 rounded-full bg-[#eaf0ff] px-2.5 py-1.5 transition-all duration-200 hover:bg-[#dce7ff] sm:gap-3 sm:px-3"
          >
            {/* User Avatar */}
            <div className="flex h-[36px] w-[36px] shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-white bg-[#cbd9f5] text-[#082050]">
              <UserRound size={22} />
            </div>

            {/* User Name */}
            <div className="hidden text-left sm:block">
              <p className="whitespace-nowrap text-[12px] font-bold text-[#082050]">
                Sadaf Rahimi
              </p>

              <p className="text-[10px] font-medium text-[#52709f]">Student</p>
            </div>

            <ChevronDown
              size={17}
              className={`ml-1 text-[#082050] transition-transform duration-200 ${
                showProfile ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Dropdown Menu */}
          {showProfile && (
            <div className="absolute right-0 top-[58px] w-[220px] overflow-hidden rounded-[18px] border border-[#e3eafa] bg-white p-2 text-[#082050] shadow-[0_8px_25px_rgba(7,29,73,0.16)]">
              {/* Profile Info */}
              <div className="flex items-center gap-3 border-b border-slate-100 px-3 py-3">
                <div className="flex h-[38px] w-[38px] items-center justify-center rounded-full bg-[#dce7ff]">
                  <UserRound size={21} />
                </div>

                <div>
                  <p className="text-[12px] font-bold">Sadaf Rahimi</p>
                  <p className="text-[10px] text-slate-500">Student</p>
                </div>
              </div>

              {/* Dropdown Links */}
              <button
                type="button"
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[12px] font-semibold transition-colors hover:bg-[#edf3ff]"
              >
                <UserRound size={17} />
                My Profile
              </button>

              <button
                type="button"
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[12px] font-semibold transition-colors hover:bg-[#edf3ff]"
              >
                <Settings size={17} />
                Settings
              </button>

              <button
                type="button"
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[12px] font-semibold transition-colors hover:bg-[#edf3ff]"
              >
                <CircleHelp size={17} />
                Help & Support
              </button>

              <div className="my-1 border-t border-slate-100" />

              <button
                type="button"
                onClick={() => {
                  localStorage.removeItem("smartEducationSession");
                  window.location.href = "/login";
                }}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[12px] font-bold text-[#e33448] transition-colors hover:bg-red-50"
              >
                <LogOut size={17} />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
