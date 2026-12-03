import background from "../../assets/Features-images/background.jpg";
import campus from "../../assets/Features-images/campus.jpg";
import student from "../../assets/Features-images/student.jpg";
import ai from "../../assets/Features-images/ai.jpg";
import teacher from "../../assets/Features-images/teacher.jpg";
import attendance from "../../assets/Features-images/attendance.jpg";

import {
  ArrowRight,
  BarChart3,
  GraduationCap,
  Users,
  Stars,
  CalendarCheck,
} from "lucide-react";

export default function Features() {
  const features = [
    {
      title: "Student Management",
      description: "Easily manage student records and track their progress.",
      image: student,
      icon: Users,
    },
    {
      title: "Teacher Management",
      description: "Organize and manage teachers efficiently.",
      image: teacher,
      icon: GraduationCap,
    },
    {
      title: "Attendance Tracking",
      description: "Track attendance instantly and generate reports.",
      image: attendance,
      icon: CalendarCheck,
    },
    {
      title: "AI Analytics",
      description: "Get smart insights with AI analytics and reports.",
      image: ai,
      icon: BarChart3,
    },
  ];

  return (
    <section
      id="feature"
      className="min-h-screen bg-cover bg-center bg-no-repeat px-5 pb-20 pt-24 lg:px-8 lg:pt-28"
      style={{ backgroundImage: `url(${background})` }}
    >
      {/* Main Content */}
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-8">
        {/* Feature Text */}
        <div className="max-w-[620px]">
          <div className="mt-15 mb-3 inline-flex items-center gap-2 rounded-full border border-blue-200/50 bg-[#082050]/90 px-5 py-3 text-sm font-bold text-[#fff] shadow-lg shadow-blue-900/10 backdrop-blur-md">
            <Stars size={15} fill="currentColor" />
            Our Features
          </div>

          <h2 className="mb-6 text-4xl font-black leading-[1.15] tracking-tight text-[#0b1f49] sm:text-5xl lg:text-[54px]">
            Powerful Features for{" "}
            <span className="block bg-gradient-to-r from-[#0953CB] to-[#347ee8] bg-clip-text text-transparent">
              Smart Education
            </span>
          </h2>

          <p className="mb-8 max-w-[540px] text-base font-medium leading-7 text-[#17366f] sm:text-lg">
            Everything you need to manage and enhance the educational
            experience.
          </p>

          <a
            href="#about"
            className="inline-flex items-center gap-4 rounded-full bg-[#0b1f49] px-8 py-4 text-base font-bold text-white shadow-xl shadow-blue-950/20 transition duration-300 hover:-translate-y-1 hover:bg-[#0953CB]"
          >
            Learn More
            <ArrowRight size={21} />
          </a>
        </div>

        {/* Students Image - Split into Multiple Frames */}
        <div className="mx-auto h-[390px] w-full max-w-[680px] sm:h-[460px] lg:h-[500px]">
          <div className="grid h-full grid-cols-4 grid-rows-4 gap-2 sm:gap-3">
            {/* Image Frame 1 */}
            <div className="col-start-1 row-start-2 row-span-2 overflow-hidden rounded-2xl shadow-lg sm:rounded-3xl">
              <img
                src={campus}
                alt="Campus building"
                className="h-full w-full object-cover object-left"
              />
            </div>

            {/* Image Frame 2 */}
            <div className="col-start-2 row-start-1 row-span-3 overflow-hidden rounded-2xl shadow-lg sm:rounded-3xl">
              <img
                src={campus}
                alt="Campus building"
                className="h-full w-full object-cover object-center"
              />
            </div>

            {/* Image Frame 3 */}
            <div className="col-start-3 row-start-1 row-span-2 overflow-hidden rounded-2xl shadow-lg sm:rounded-3xl">
              <img
                src={campus}
                alt="Campus building"
                className="h-full w-full object-cover object-right"
              />
            </div>

            {/* Image Frame 4 */}
            <div className="col-start-4 row-start-1 row-span-3 overflow-hidden rounded-2xl shadow-lg sm:rounded-3xl">
              <img
                src={campus}
                alt="Campus building"
                className="h-full w-full object-cover object-center"
              />
            </div>

            {/* Image Frame 5 */}
            <div className="col-start-3 row-start-3 row-span-2 overflow-hidden rounded-2xl shadow-lg sm:rounded-3xl">
              <img
                src={campus}
                alt="Campus building"
                className="h-full w-full object-cover object-bottom"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Features Cards */}
      <div className="mx-auto mt-16 grid max-w-7xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <article
              key={feature.title}
              className="group rounded-3xl border border-[#082050] bg-white/80 p-3 shadow-lg backdrop-blur-md transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="relative overflow-hidden rounded-2xl border border-[#082050] bg-blue-50">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="h-44 w-full object-cover transition duration-500 group-hover:scale-105"
                />

                <div className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#0b1f49] text-white shadow-lg">
                  <Icon size={20} />
                </div>
              </div>

              <div className="px-3 pb-3 pt-5">
                <h3 className="text-base font-extrabold text-[#0b1f49]">
                  {feature.title}
                </h3>

                <p className="mt-2 min-h-12 text-sm leading-5 text-slate-500">
                  {feature.description}
                </p>

                <a
                  href="#contact"
                  className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-[#0b1f49] hover:text-[#527bb9]"
                >
                  Learn More
                  <ArrowRight size={15} />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
