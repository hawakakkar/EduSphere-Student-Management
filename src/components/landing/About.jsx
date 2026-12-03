import background from "../../assets/About-images/background.jpg";
import image from "../../assets/About-images/image.jpg";
import image2 from "../../assets/About-images/image2.jpg";

import {
  CheckCircle2,
  GraduationCap,
  Users,
  BookOpen,
  Stars,
  ChartNoAxesColumnIncreasing,
  CalendarDays,
  ArrowRight,
} from "lucide-react";
const benefits = [
  "Advanced AI-powered analytics",
  "Easy-to-use and responsive design",
  "Secure and reliable platform",
];
const statistics = [
  { number: "50K+", label: "Students Enrolled", icon: GraduationCap },
  { number: "5K+", label: "Active Teachers", icon: Users },
  { number: "1K+", label: "Courses Available", icon: BookOpen },
  { number: "4.9/5", label: "User Rating", icon: Stars },
];
const features = [
  {
    name: "Manage Students",
    label: "Handle student data effortlessy",
    icon: Users,
  },
  {
    name: "Track Progress",
    label: "Monitor performance in real-time",
    icon: ChartNoAxesColumnIncreasing,
  },
  {
    name: "Automate Process",
    label: "Simplify administrative tasks",
    icon: CalendarDays,
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen bg-cover bg-center bg-no-repeat px-5 pb-20 pt-24 lg:px-8 lg:pt-28"
      style={{ backgroundImage: `url(${background})` }}
    >
      {/* Main Content */}
      {/* About Title - Outside the Card */}
      <div className="mx-auto w-full max-w-[1400px]">
        <h2 className="mb-3 mt-19 text-center text-3xl font-black leading-tight tracking-tight text-[#0b1f49] sm:text-4xl">
          About Us
        </h2>
      </div>

      {/* Main About Card */}
      <div className="mx-auto mt-25 grid min-h-[350px] w-full max-w-[1400px] grid-cols-1 items-center gap-8 rounded-[35px] bg-[#0953CB]/10 p-6 shadow-xl lg:grid-cols-[1.15fr_0.85fr_0.65fr] lg:gap-7 lg:p-7">
        <img
          src={image}
          alt="Students studying together"
          className="h-[340px] w-full rounded-[25px] object-cover shadow-xl sm:h-[300px] lg:col-start-1 lg:row-start-1 lg:row-span-4 lg:h-[340px]"
        />

        {/* About Text */}
        <div className="w-full lg:contents">
          <span className="mt-2 w-fit inline-flex items-center gap-2 rounded-full bg-[#082050]/90 px-4 py-2 text-xs font-bold text-[#fff] lg:col-start-2 lg:row-start-1 lg:justify-self-start">
            <Stars size={15} fill="currentColor" /> About EduSphere
          </span>

          <h2 className="mt-5 text-3xl font-black leading-tight text-[#082050] lg:col-start-2 lg:row-start-2 lg:mt-0 lg:text-[28px] lg:leading-[1.15]">
            Building a Smarter Education Tomorrow
          </h2>

          <p className="mt-5 text-sm leading-6 text-slate-600 lg:col-start-2 lg:row-start-3 lg:mt-0 lg:text-[13px] lg:leading-[1.5]">
            EduSphere is a modern and intelligent platform designed to simplify
            academic management and enhance the learning experience for
            students, teachers and administrators.
          </p>

          <ul className="mt-6 space-y-2 lg:col-start-2 lg:row-start-4 lg:mt-0">
            {benefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-center gap-2 text-sm font-medium text-slate-700 lg:text-[13px]"
              >
                <CheckCircle2
                  size={18}
                  className="shrink-0 fill-[#0b1f49] text-white"
                />
                {benefit}
              </li>
            ))}
          </ul>

          {/* Statistics Cards */}
          <div className="mt-8 grid grid-cols-2 gap-3 lg:col-start-3 lg:row-start-1 lg:row-span-4 lg:mt-0 lg:grid-cols-1 lg:content-center lg:gap-2 lg:border-l-2 lg:border-[#0953CB]/50 lg:py-1 lg:pl-6">
            {statistics.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="flex min-h-[70px] items-center gap-3 rounded-2xl border border-slate-100 bg-[#f8faff] px-3 py-2 shadow-md lg:min-h-[70px] lg:gap-3 lg:px-3 lg:py-2"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#0b1f49] shadow-sm">
                    <Icon size={25} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-xl font-black text-[#0b1f49]">
                      {item.number}
                    </h3>

                    <p className="text-[11px] leading-tight text-slate-500">
                      {item.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      {/* Main About Card */}
      <div className="mx-auto mt-6 grid min-h-[290px] w-full max-w-[1400px] grid-cols-1 items-center gap-8 rounded-[35px] bg-[#082050] p-7 shadow-xl lg:grid-cols-[0.95fr_1.05fr_1.2fr] lg:gap-7 lg:p-8">
        {/* About Text */}
        <div className="w-full lg:contents">
          <h2 className=" text-3xl font-black leading-tight text-white lg:col-start-1 lg:row-start-1 lg:mt-0 lg:text-[32px] lg:leading-tight">
            Student Management{" "}
            <span className="block text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#0953CB] to-white">
              Systems
            </span>
          </h2>

          <p className="mt-5 text-sm leading-6 text-white lg:col-start-1 lg:row-start-2 lg:mt-0 lg:text-[13px] lg:leading-5">
            EduSphere is a modern and intelligent platform designed to simplify
            academic management and enhance the learning experience for
            students, teachers and administrators.
          </p>
          <a
            href="#about"
            className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-[#fff] px-4 py-2 text-sm font-bold text-[#082050] shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#0953CB] lg:col-start-1 "
          >
            Discover More
            <ArrowRight size={21} />
          </a>

          <img
            src={image2}
            alt="Students studying together"
            className="h-[250px] w-full rounded-[25px] object-cover shadow-xl sm:h-[300px] lg:col-start-3 lg:row-span-3 lg:row-start-1 lg:h-[235px] lg:min-h-[235px]"
          />
          {/* features Cards */}
          <div className="mt-8 grid grid-cols-1 gap-5 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:mt-0 lg:grid-cols-1 lg:content-center lg:gap-5 lg:border-l-2 lg:border-white/40 lg:py-2 lg:pl-7">
            {features.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-3 shadow-sm"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#17366f] text-white shadow-md">
                    <Icon size={25} />
                  </div>

                  <div>
                    <h3 className="text-base font-black text-white">
                      {item.name}
                    </h3>

                    <p className="text-[12px] text-white/75">{item.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
