import { useEffect, useState } from "react";

import campus from "../../assets/Hero-images/campus.jpg";
import library from "../../assets/Hero-images/library.jpg";
import smartLearning from "../../assets/Hero-images/smartLearning.jpg";
import studentLife from "../../assets/Hero-images/studentLife.jpg";
import teachers from "../../assets/Hero-images/teachers.jpg";

import {
  ArrowRight,
  Play,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Heart,
  GraduationCap,
  Users,
  BookOpen,
  TrendingUp,
  Stars,
} from "lucide-react";

const slides = [
  {
    title: "Our Campus",
    subtitle: "Build Your Future",
    footer: "Modern Campus, Better Learning",
    image: campus,
  },
  {
    title: "Library",
    subtitle: "Knowledge Hub",
    footer: "Discover Knowledge Every Day",
    image: library,
  },
  {
    title: "Student Life",
    subtitle: "Be Part of Us",
    footer: "Create Your Best Memories",
    image: studentLife,
  },
  {
    title: "Smart Learning",
    subtitle: "Online & Offline",
    footer: "Learn Without Limits",
    image: smartLearning,
  },
  {
    title: "Our Teachers",
    subtitle: "Expert Guidance",
    footer: "Learn From The Best",
    image: teachers,
  },
];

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
  const [active, setActive] = useState(0);

  // Automatic slider
  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 4500);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setActive((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setActive((prev) => (prev - 1 + slides.length) % slides.length);
  };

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
              href="#features"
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

        {/* RIGHT 3D CAROUSEL */}
        <div className="relative mt-8 min-w-0 lg:mt-0">
          <div className="relative mx-auto h-[430px] w-full max-w-[850px] sm:h-[500px] lg:h-[540px]">
            <div className="absolute inset-0 [perspective:1400px]">
              {slides.map((slide, index) => {
                let offset = index - active;

                if (offset > 2) offset -= slides.length;
                if (offset < -2) offset += slides.length;

                const distance = Math.abs(offset);

                const scale = distance === 0 ? 1 : distance === 1 ? 0.87 : 0.74;

                const opacity =
                  distance === 0 ? 1 : distance === 1 ? 0.88 : 0.7;

                return (
                  <div
                    key={slide.title}
                    onClick={() => setActive(index)}
                    className={`absolute left-1/2 top-1/2 w-[250px] cursor-pointer overflow-hidden rounded-[22px] border border-white/60 shadow-[0_15px_50px_rgba(0,0,0,0.4)] transition-all duration-700 ease-in-out sm:w-[290px] lg:w-[330px] ${
                      offset !== 0 ? "hidden md:block" : ""
                    }`}
                    style={{
                      height: "min(450px, 88%)",
                      transform: `translate(-50%, -50%) translateX(${offset * 165}px) scale(${scale}) rotateY(${
                        offset * -10
                      }deg)`,
                      opacity,
                      zIndex: 10 - distance,
                      filter:
                        distance === 0 ? "brightness(1)" : "brightness(0.8)",
                    }}
                  >
                    {/* Card Image */}
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="absolute inset-0 h-full w-full object-cover"
                    />

                    {/* Card Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-b from-[#082050]/40 via-transparent to-[#082050]/80" />

                    {/* Card Header */}
                    <div className="absolute left-0 right-0 top-0 flex items-center justify-between p-5 text-white">
                      <div>
                        <div className="flex items-center gap-2 text-lg font-bold">
                          <MapPin size={23} />
                          {slide.title}
                        </div>
                        <p className="mt-1 pl-8 text-xs text-white/90">
                          {slide.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Card Footer */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl border border-white/40 bg-[#082050]/45 p-4 text-white shadow-xl backdrop-blur-xl">
                      <div className="flex items-center gap-3">
                        <GraduationCap size={30} />
                        <p className="max-w-[160px] text-xs font-medium leading-5">
                          {slide.footer}
                        </p>
                      </div>

                      {offset === 0 && (
                        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/80">
                          <ArrowRight size={21} />
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Thumbnail Navigation */}
          <div className="relative z-30 mx-auto -mt-2 flex max-w-[740px] items-center justify-between gap-2 rounded-full border border-white/40 bg-white/15 px-3 py-3 shadow-xl backdrop-blur-xl sm:px-5">
            <button
              onClick={prevSlide}
              aria-label="Previous slide"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/40 transition hover:bg-white hover:text-[#082050]"
            >
              <ChevronLeft size={25} />
            </button>

            <div className="flex flex-1 items-center justify-around gap-1 sm:gap-3">
              {slides.map((slide, index) => (
                <button
                  key={slide.title}
                  onClick={() => setActive(index)}
                  className="group flex min-w-0 flex-col items-center gap-1"
                >
                  <span
                    className={`h-12 w-12 overflow-hidden rounded-full border-2 transition-all duration-300 sm:h-14 sm:w-14 ${
                      active === index
                        ? "scale-110 border-[#0953CB] shadow-[0_0_18px_#38A5FF]"
                        : "border-white/50 group-hover:border-white"
                    }`}
                  >
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="h-full w-full object-cover"
                    />
                  </span>

                  <span className="hidden text-[10px] font-semibold text-white sm:block">
                    {slide.title}
                  </span>
                </button>
              ))}
            </div>

            <button
              onClick={nextSlide}
              aria-label="Next slide"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/40 transition hover:bg-white hover:text-[#082050]"
            >
              <ChevronRight size={25} />
            </button>
          </div>
        </div>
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
