import {
  ArrowRight,
  Play,
  Users,
  GraduationCap,
  BookOpen,
  TrendingUp,
  Stars,
} from "lucide-react";

const statistics = [
  { number: "10K+", label: "Happy Students", icon: Users },
  { number: "2K+", label: "Teachers", icon: GraduationCap },
  { number: "1.5K+", label: "Courses", icon: BookOpen },
  { number: "98%", label: "Satisfaction", icon: TrendingUp },
];

const avatars = [
  "photo-1500648767791-00dcc994a43e",
  "photo-1534528741775-53994a69daeb",
  "photo-1506794778202-cad84cf45f1d",
  "photo-1531123897727-8f129e1688ce",
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate min-h-[780px] overflow-hidden bg-transparent text-white"
    >
      {/* Hero Main Content */}
      <div className="mx-auto grid max-w-[1450px] items-center gap-8 px-5 pb-36 pt-16 md:px-8 lg:min-h-[700px] lg:grid-cols-[0.85fr_1.35fr] lg:gap-3 lg:pt-10">
        {/* LEFT CONTENT */}
        <div className="relative z-20 max-w-[560px]">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-300/30 bg-[#082050]/90 px-4 py-2 text-sm font-semibold text-blue-50 shadow-lg backdrop-blur-md">
            <span className="text-xl">
              <Stars size={19} />
            </span>
            Empowering Education
          </div>

          <h1 className="text-4xl font-black leading-[1.15] tracking-tight sm:text-5xl lg:text-[62px]">
            Smart Student
            <span className="block bg-gradient-to-r from-[#082050]/70 via-[#0953CB] to-white bg-clip-text text-transparent">
              Management System
            </span>
          </h1>

          <p className="mt-6 max-w-[510px] text-sm leading-7 text-blue-50/95 sm:text-base">
            Manage students, teachers, courses and track academic performance
            with the power of modern technology and AI.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="/signup"
              className="inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-[#082050] shadow-[0_0_25px_rgba(255,255,255,0.25)] transition duration-300 hover:-translate-y-1 hover:bg-blue-100"
            >
              Get Started
              <ArrowRight size={19} />
            </a>

            <a
              href="#feature"
              className="group inline-flex items-center gap-3 text-sm font-semibold text-white"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/70 transition group-hover:bg-white group-hover:text-[#082050]">
                <Play size={19} fill="currentColor" />
              </span>
              Explore Features
            </a>
          </div>

          {/* Trusted Students */}
          <div className="mt-9 flex items-center gap-4">
            <div className="flex -space-x-3">
              {avatars.map((photo, index) => (
                <img
                  key={photo}
                  src={`https://images.unsplash.com/${photo}?auto=format&fit=crop&w=100&h=100&q=85`}
                  alt={`Student ${index + 1}`}
                  className="h-12 w-12 rounded-full border-[3px] border-[#082050] object-cover shadow-lg"
                />
              ))}
            </div>

            <p className="text-xs leading-5 text-white/90 sm:text-sm">
              Trusted by 10,000+ Students
              <br />
              and Educators
            </p>
          </div>
        </div>

        {/* RIGHT SIDE - BACKGROUND ONLY */}
        <div className="hidden lg:block" />
      </div>

      {/* STATISTICS BAR */}
      <div className="absolute bottom-5 left-0 right-0 z-30 mx-auto w-[94%] max-w-[1450px]">
        <div className="grid grid-cols-2 divide-x divide-white/20 overflow-hidden rounded-full border border-white/40 bg-[#082050]/65 px-2 py-3 shadow-[0_0_30px_rgba(9,83,203,0.3)] backdrop-blur-xl md:grid-cols-4 md:px-5">
          {statistics.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className={`flex items-center justify-center gap-3 py-2 ${
                  index > 1 ? "border-t border-white/20 md:border-t-0" : ""
                }`}
              >
                <Icon
                  size={34}
                  strokeWidth={2.2}
                  className="shrink-0 text-white sm:h-10 sm:w-10"
                />

                <div>
                  <h3 className="text-xl font-black text-white sm:text-2xl">
                    {item.number}
                  </h3>

                  <p className="text-[10px] text-blue-50 sm:text-sm">
                    {item.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
