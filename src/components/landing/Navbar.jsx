import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Search, Sun, ArrowRight } from "lucide-react";

export default function Navbar() {
  const [activeTab, setActiveTab] = useState("home");
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true",
  );

  useEffect(() => {
    const checkLogin = () => {
      setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");
    };

    window.addEventListener("storage", checkLogin);

    return () => {
      window.removeEventListener("storage", checkLogin);
    };
  }, []);

  return (
    <>
      <nav className="relative top-7 z-50 mx-auto flex w-full max-w-[1500px] items-center justify-between gap-5 px-8 py-2">
        {/*logo part*/}
        <div className="flex h-[76px] items-center gap-10 rounded-full border border-white/40 bg-white/15 px-5 py-1 shadow-lg shadow-blue-950/10 backdrop-blur-xl">
          <a
            href="#home"
            className="logo flex shrink-0 items-center gap-3 text-[#071735]"
          >
            <img
              src="/logo-images/logo.png"
              alt="Student-Management-Sytem Logo"
              className="h-20 w-20  object-contain"
            />

            <div className="leading-tight">
              <h2 className="text-l font-extrabold tracking-tight">
                EduSphere
              </h2>
              <p className="mt-1 text-[10px] font-semibold text-[#071735]/75">
                Smart Education Platform
              </p>
            </div>
          </a>

          {/* Navagition Urls */}
          <div className="nav-link flex items-center gap-2">
            <a
              href="#home"
              onClick={() => setActiveTab("home")}
              className={`rounded-full px-5 py-2 text-sm font-bold transition ${
                activeTab === "home"
                  ? "bg-[#071735] text-white shadow-md"
                  : "text-[#071735] hover:bg-white/20"
              }`}
            >
              Home
            </a>

            <a
              href="#feature"
              onClick={() => setActiveTab("features")}
              className={`flex items-center gap-1 rounded-full px-5 py-2 text-sm font-bold transition ${
                activeTab === "features"
                  ? "bg-[#071735] text-white shadow-md"
                  : "text-[#071735] hover:bg-white/20"
              }`}
            >
              Features
            </a>

            <a
              href="#about"
              onClick={() => setActiveTab("about")}
              className={`rounded-full px-5 py-2 text-sm font-bold transition ${
                activeTab === "about"
                  ? "bg-[#071735] text-white shadow-md"
                  : "text-[#071735] hover:bg-white/20"
              }`}
            >
              About
            </a>
            <a
              href="#feedbacks"
              onClick={() => setActiveTab("feedbacks")}
              className={`rounded-full px-5 py-2 text-sm font-bold transition ${
                activeTab === "feedbacks"
                  ? "bg-[#071735] text-white shadow-md"
                  : "text-[#071735] hover:bg-white/20"
              }`}
            >
              Feedback
            </a>

            <a
              href="#contact"
              onClick={() => setActiveTab("contact")}
              className={`rounded-full px-5 py-2 text-sm font-bold transition ${
                activeTab === "contact"
                  ? "bg-[#071735] text-white shadow-md"
                  : "text-[#071735] hover:bg-white/20"
              }`}
            >
              Contact
            </a>
          </div>
        </div>

        {/*Search and Authentication Part*/}
        <div className="nav-actions flex h-[76px] shrink-0 items-center gap-3 rounded-full border border-white/40 bg-white/20 px-7 shadow-lg shadow-blue-950/10 backdrop-blur-xl">
          <div className="search-box flex w-52items-center gap-1 rounded-full border border-white/40 bg-white/15 px-6 py-2 text-[#071735]">
            <Search
              size={15}
              className="shrink-0 relative top-1.5 -translate-x-2"
            />
            <input
              type="text"
              placeholder="Search anything..."
              className="w-full min-w-0 bg-transparent text-sm font-medium outline-none placeholder:text-[#071735]/65"
            />
          </div>

          <button
            type="button"
            aria-label="Change theme"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/50 bg-white/15 text-[#082050] shadow-sm transition hover:bg-white/50"
          >
            <Sun size={19} />
          </button>

          {isLoggedIn ? (
            <Link
              to="/pages/Dashboard"
              className="rounded-full bg-[#082050] px-5 py-2 text-sm font-bold text-white shadow-md transition hover:bg-[#0b2c68]"
            >
              Dashboard
            </Link>
          ) : (
            <>
              <Link
                to="/pages/login"
                className="login-btn rounded-full border border-white/60 bg-[#082050] px-4 py-2 text-sm font-bold text-[#fff] shadow-sm transition hover:bg-[#0b2c68]"
              >
                Login
              </Link>

              <Link
                to="./pages/SignUp"
                className="signup-btn flex items-center gap-2 whitespace-nowrap rounded-full bg-[#082050] px-4 py-2 text-sm font-bold text-white shadow-md transition hover:bg-[#0b2c68]"
              >
                Sign Up <ArrowRight size={16} />
              </Link>
            </>
          )}
        </div>
      </nav>
    </>
  );
}
