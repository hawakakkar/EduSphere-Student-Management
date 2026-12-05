import React, { useState } from "react";
import CourseDetails from "./CourseDetails";
import {
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  Star,
  Search,
  CirclePlay,
  ArrowRight,
  MoreVertical,
  ChartLine,
  BookBookmark,
  Atom,
  Sigma,
  Laptop,
  DatabaseSearch,
  Bot,
  Earth,
} from "lucide-react";

import DashboardLayout from "../layouts/DashboardLayout";
import Course1 from "../assets/Dashboard-images/Course1.jpg";
import Course2 from "../assets/Dashboard-images/Course2.jpg";
import Course3 from "../assets/Dashboard-images/Course3.jpg";
import Course4 from "../assets/Dashboard-images/Course4.jpg";
import Course5 from "../assets/Dashboard-images/Course5.jpg";
import Course6 from "../assets/Dashboard-images/Course6.jpg";
import ai from "../assets/Dashboard-images/ai.jpg";
import Instructor1 from "../assets/Dashboard-images/instructor1.jpg";
import Instructor2 from "../assets/Dashboard-images/instructor2.jpg";
import Instructor3 from "../assets/Dashboard-images/instructor3.jpg";
import Instructor4 from "../assets/Dashboard-images/instructor4.jpg";
import Instructor5 from "../assets/Dashboard-images/instructor5.jpg";
import Instructor6 from "../assets/Dashboard-images/instructor6.jpg";

const courses = [
  {
    title: "Mathematics",
    teacher: "Prof. David Yang",
    progress: 0,
    status: "Not Started",
    image: Course1,
    icon: Sigma,
    videoId: "GAN-jgzYsIo",
  },
  {
    title: "Physics",
    teacher: "Prof. Jane Hooper",
    progress: 0,
    status: "Not Started",
    image: Course2,
    icon: Atom,
    videoId: "",
  },
  {
    title: "Computer Science",
    teacher: "Prof. Randy Pearl",
    progress: 0,
    status: "Not Started",
    image: Course3,
    icon: Laptop,
    videoId: "",
  },
  {
    title: "English Language",
    teacher: "Dr. Rebecca Gutosky",
    progress: 0,
    status: "Not Started",
    image: Course4,
    icon: Earth,
    videoId: "",
  },
  {
    title: "Data Structures",
    teacher: "Prof. Mary Franco",
    progress: 0,
    status: "Not Started",
    image: Course5,
    icon: DatabaseSearch,
    videoId: "",
  },
  {
    title: "Machine Learning",
    teacher: "Prof. John Bach",
    progress: 0,
    status: "Not Started",
    image: Course6,
    icon: Bot,
    videoId: "",
  },
];
const instructors = [
  {
    name: "Prof. David Yang",
    role: "Instructor",
    course: "Mathematics",
    image: Instructor5,
  },
  {
    name: "Prof. Jane Hooper ",
    role: "Instructor",
    course: "Physics",
    image: Instructor2,
  },
  {
    name: "Prof. Randy Pearl",
    role: "Instructor",
    course: "Computer Science",
    image: Instructor3,
  },
  {
    name: "Dr. Rebecca Gutosky",
    role: "Instructor",
    course: "English Language",
    image: Instructor4,
  },
  {
    name: "Prof. Mary Franco",
    role: "Instructor",
    course: "Data Structures",
    image: Instructor1,
  },
  {
    name: "Prof. John Bach",
    role: "Instructor",
    course: "Machine Learning",
    image: Instructor6,
  },
];
// Assignments
const assignments = [];

// Upcoming Classes
const upcomingClasses = [];

// Grades
// gpaPoints: امتیاز واقعی هر نمره در مقیاس GPA
const grades = [];

const filters = ["All Courses", "In Progress", "Completed", "Archived"];

// Mini Trend Chart
function MiniTrend({ index }) {
  const paths = [
    "M0 55 L15 45 L27 49 L42 32 L54 38 L68 17 L82 24 L100 4",
    "M0 53 L15 42 L28 47 L43 28 L55 34 L70 15 L84 21 L100 3",
    "M0 55 L14 48 L28 38 L42 42 L56 27 L70 31 L85 12 L100 5",
    "M0 54 L14 44 L27 49 L42 33 L55 38 L70 20 L83 25 L100 4",
  ];

  const path = paths[index];
  const pathId = `trendPath-${index}`;
  const gradientId = `trendGradient-${index}`;

  return (
    <svg
      viewBox="0 0 100 65"
      className="absolute bottom-0 right-0 h-[75px] w-[108px]"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4d91f7" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#4d91f7" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Animated Area */}
      <path d={`${path} L100 65 L0 65 Z`} fill={`url(#${gradientId})`}>
        <animate
          attributeName="opacity"
          values="0.35;0.8;0.35"
          dur="3s"
          repeatCount="indefinite"
        />
      </path>

      {/* Animated Vector Line */}
      <path
        id={pathId}
        d={path}
        fill="none"
        stroke="#4b91f5"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="160"
        strokeDashoffset="160"
      >
        <animate
          attributeName="stroke-dashoffset"
          values="160;0;0"
          keyTimes="0;0.65;1"
          dur="3s"
          repeatCount="indefinite"
        />
      </path>

      {/* Moving Glowing Point */}
      <circle r="3" fill="#0861e9">
        <animateMotion
          dur="3s"
          repeatCount="indefinite"
          path={path}
          rotate="auto"
        />
      </circle>

      {/* Glow Effect */}
      <circle r="5" fill="#60a5fa" opacity="0.35">
        <animateMotion dur="3s" repeatCount="indefinite" path={path} />
        <animate
          attributeName="r"
          values="3;6;3"
          dur="1.5s"
          repeatCount="indefinite"
        />
      </circle>
    </svg>
  );
}

function MyCoursesContent() {
  const [activeFilter, setActiveFilter] = useState("All Courses");
  const [search, setSearch] = useState("");

  // Selected Course
  const [selectedCourse, setSelectedCourse] = useState(null);

  // Show All Instructors
  const [showAllInstructors, setShowAllInstructors] = useState(false);

  // Course Statistics
  const totalCourses = courses.length;

  const completedCourses = courses.filter(
    (course) => course.progress === 100,
  ).length;

  const inProgressCourses = courses.filter(
    (course) => course.progress > 0 && course.progress < 100,
  ).length;

  const notStartedCourses = courses.filter(
    (course) => course.progress === 0,
  ).length;

  const overallProgress =
    totalCourses === 0
      ? 0
      : Math.round(
          courses.reduce((total, course) => total + course.progress, 0) /
            totalCourses,
        );

  // Course Progress Percentages
  const completedPercentage =
    totalCourses === 0 ? 0 : (completedCourses / totalCourses) * 100;

  const inProgressPercentage =
    totalCourses === 0 ? 0 : (inProgressCourses / totalCourses) * 100;

  // Upcoming Classes
  const currentDate = new Date();

  const totalUpcomingClasses = upcomingClasses.filter(
    (item) => new Date(item.date) > currentDate,
  ).length;

  // Assignments
  const totalAssignments = assignments.length;

  // GPA
  const gpa =
    grades.length === 0
      ? "—"
      : (
          grades.reduce((total, grade) => total + grade.gpaPoints, 0) /
          grades.length
        ).toFixed(2);

  const filteredCourses = courses.filter((course) => {
    const matchesFilter =
      activeFilter === "All Courses" || course.status === activeFilter;

    const matchesSearch = course.title
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  // Open Course Details Page
  if (selectedCourse) {
    return (
      <CourseDetails
        course={selectedCourse}
        onBack={() => setSelectedCourse(null)}
      />
    );
  }

  const stats = [
    {
      icon: <BookOpen />,
      number: totalCourses,
      label: "My Courses",
      change: "Enrolled Courses",
    },
    {
      icon: <CalendarDays />,
      number: totalUpcomingClasses,
      label: "Upcoming Classes",
      change: "Scheduled Classes",
    },
    {
      icon: <ClipboardCheck />,
      number: totalAssignments,
      label: "Assignments",
      change: "Recorded Assignments",
    },
    {
      icon: <Star />,
      number: gpa,
      label: "My GPA",
      change: grades.length === 0 ? "No grades recorded" : "Current GPA",
    },
  ];

  return (
    <div className="min-h-screen w-full px-4 py-6 sm:px-6 lg:px-8">
      {/* Page Heading */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold text-[#071d49] sm:text-4xl">
            My Courses
          </h1>
          <p className="mt-1 text-sm font-medium text-[#40547c] sm:text-base">
            Access your courses and track your progress.
          </p>
        </div>

        <div className="flex items-center gap-2 text-[16px] font-Extrabold text-[#082050]">
          <span>
            <BookBookmark size={18} />
          </span>
          <span className="text-slate-400">/</span>
          <span>My Courses</span>
        </div>
      </div>

      {/* Statistics - Updated Design */}
      <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item, index) => (
          <div
            key={index}
            className="relative flex h-[103px] items-center gap-3 overflow-hidden rounded-[20px] border border-[#e1e7f5] bg-white/90 px-4 shadow-[0_4px_12px_rgba(31,60,120,0.09)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_7px_18px_rgba(31,60,120,0.13)]"
          >
            {/* Mini Chart */}
            <MiniTrend index={index} />

            {/* Icon */}
            <div className="relative z-10 flex h-[66px] w-[66px] shrink-0 items-center justify-center rounded-full bg-[#092453] text-[27px] text-white shadow-[0_5px_12px_rgba(7,29,73,0.22)]">
              {item.icon}
            </div>

            {/* Information */}
            <div className="relative z-10 min-w-0">
              <h3 className="text-[25px] font-extrabold leading-none tracking-tight text-[#071d49]">
                {item.number}
              </h3>

              <p className="mt-1 whitespace-nowrap text-[14px] font-semibold leading-tight text-[#203b70]">
                {item.label}
              </p>

              <p className="mt-1 whitespace-nowrap text-[12px] font-bold text-emerald-600">
                {item.change}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Courses and Right Column */}
      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1fr)_345px]">
        <div>
          {/* Filters and Search */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-full border border-[#e0e7fb] bg-white/70 p-2 shadow-sm">
            <div className="flex flex-wrap gap-2">
              {filters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                    activeFilter === filter
                      ? "bg-[#0861e9] text-white shadow-md"
                      : "bg-white/70 text-[#082050] hover:bg-blue-50"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            <div className="flex h-[40px] min-w-[190px] flex-1 items-center gap-2 rounded-full border border-[#e0e7fb] bg-[#f5f7ff] px-4 sm:max-w-[240px]">
              <Search className="text-[#082050]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search courses..."
                className="w-full bg-transparent text-sm text-[#082050] outline-none placeholder:text-slate-500"
              />
            </div>
          </div>

          {/* Course Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((course) => (
              <div
                key={course.title}
                className="overflow-hidden rounded-[19px] border border-[#dce5ff] bg-white shadow-[0_4px_14px_rgba(31,60,120,0.10)] transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                {/* Course Image */}
                <div className="relative h-[190px] overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="h-full w-full object-cover"
                  />

                  <span
                    className={`absolute right-3 top-3 rounded-full px-3 py-1 text-[11px] font-bold ${
                      course.status === "Completed"
                        ? "bg-purple-100 text-purple-700"
                        : course.status === "Not Started"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-emerald-100 text-emerald-700"
                    }`}
                  >
                    {course.status}
                  </span>
                </div>

                {/* Course Information */}
                <div className="p-4">
                  <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-[39px] w-[39px] shrink-0 items-center justify-center rounded-xl bg-[#082050] text-sm font-extrabold text-white shadow-md">
                      <course.icon size={18} strokeWidth={2} />
                    </div>

                    <div className="min-w-0">
                      <h3 className="truncate text-[15px] font-extrabold text-[#071d49]">
                        {course.title}
                      </h3>
                      <p className="truncate text-xs font-medium text-[#52658b]">
                        {course.teacher}
                      </p>
                    </div>
                  </div>

                  {/* Progress */}
                  <div className="mb-4 flex items-center gap-2">
                    <div className="h-[7px] flex-1 overflow-hidden rounded-full bg-[#dfe7fb]">
                      <div
                        className="h-full rounded-full bg-[#0861e9] transition-all"
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                    <span className="text-xs font-extrabold text-[#071d49]">
                      {course.progress}%
                    </span>
                  </div>

                  {/* Course Actions */}
                  <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                    <button
                      type="button"
                      onClick={() => setSelectedCourse(course)}
                      className="flex items-center gap-2 text-xs font-bold text-[#082050] transition hover:text-blue-600"
                    >
                      <CirclePlay className="text-[21px] text-blue-600" />
                      {course.progress === 100
                        ? "Review Course"
                        : course.progress === 0
                          ? "Start Course"
                          : "Continue Learning"}
                      <ArrowRight />
                    </button>

                    <button
                      type="button"
                      aria-label={`More options for ${course.title}`}
                      className="p-1 text-slate-400 hover:text-[#082050]"
                    >
                      <MoreVertical />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {filteredCourses.length === 0 && (
              <p className="col-span-full rounded-xl bg-white p-6 text-center text-sm text-slate-500">
                No courses found.
              </p>
            )}
          </div>
        </div>

        {/* Right Column */}
        <aside className="flex flex-col gap-4">
          {/* AI Assistant */}
          <div className="relative flex min-h-[197px] items-center overflow-hidden rounded-[22px] bg-[#071d49] p-5 text-white shadow-lg">
            <div className="absolute inset-0 bg-gradient-to-r from-[#071d49] via-[#092b68] to-[#124b9c]" />

            <div className="relative z-10 max-w-[65%]">
              <h3 className="text-xl font-extrabold">AI Assistant</h3>
              <p className="mt-2 text-sm leading-6 text-blue-100">
                Get help with your studies, anytime!
              </p>
              <button
                type="button"
                className="mt-4 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-[#082050] transition hover:bg-blue-100"
              >
                Chat Now <ArrowRight />
              </button>
            </div>

            <div className="absolute -right-2 bottom-0 text-[95px] opacity-45">
              <img
                src={ai}
                alt="Graduation Cap and Diploma"
                className="relative z-10 mb-[2px] h-[240px] max-h-[75%] w-full object-contain object-center"
              />
            </div>
          </div>

          {/* Course Progress */}
          <div className="rounded-[22px] min-h-[180px] border border-[#dce5ff] bg-white p-5 shadow-[0_4px_14px_rgba(31,60,120,0.09)]">
            <h3 className="mb-5 flex items-center gap-2 font-extrabold text-[#071d49]">
              <ChartLine className="text-lg" />
              Course Progress
            </h3>

            <div className="flex flex-wrap items-center justify-around gap-4">
              <div
                className="relative flex h-[135px] w-[135px] items-center justify-center rounded-full"
                style={{
                  background: `conic-gradient(
                    #0861e9 0% ${completedPercentage}%,
                    #60a5fa ${completedPercentage}% ${
                      completedPercentage + inProgressPercentage
                    }%,
                    #dce6ff ${completedPercentage + inProgressPercentage}% 100%
                  )`,
                }}
              >
                <div className="flex h-[105px] w-[105px] flex-col items-center justify-center rounded-full bg-white">
                  <strong className="text-[29px] font-extrabold text-[#071d49]">
                    {overallProgress}%
                  </strong>
                  <span className="text-[10px] font-semibold text-[#52658b]">
                    Overall Progress
                  </span>
                </div>
              </div>

              <div className="space-y-4 text-xs font-semibold text-[#203b70]">
                <p>
                  <span className="mr-2 text-blue-600">●</span>
                  Completed
                  <b className="ml-2">{completedCourses}</b>
                </p>
                <p>
                  <span className="mr-2 text-blue-300">●</span>
                  In Progress
                  <b className="ml-2">{inProgressCourses}</b>
                </p>
                <p>
                  <span className="mr-2 text-indigo-200">●</span>
                  Not Started
                  <b className="ml-2">{notStartedCourses}</b>
                </p>
              </div>
            </div>
          </div>
          {/* Your Instructors */}
          <div className="rounded-[22px] border border-[#dce5ff] bg-white p-5 shadow-[0_4px_14px_rgba(31,60,120,0.09)]">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-[#071d49]">
                Your Instructors
              </h3>
            </div>

            <div className="space-y-2">
              {instructors
                .slice(0, showAllInstructors ? 6 : 3)
                .map((instructor, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <img
                      src={instructor.image}
                      alt={instructor.name}
                      className="h-[48px] w-[48px] shrink-0 rounded-full border-2 border-[#172a5a] object-cover"
                    />

                    <div className="min-w-0 flex-1">
                      <h4 className="truncate text-sm font-extrabold text-[#071d49]">
                        {instructor.name}
                      </h4>

                      <p className="mt-1 text-xs font-medium text-[#8a96ad]">
                        {instructor.role}
                      </p>

                      <p className="mt-1 truncate text-[11px] font-semibold text-[#52658b]">
                        {instructor.course}
                      </p>
                    </div>
                  </div>
                ))}
            </div>

            <div className="mt-2 border-t border-[#edf0f7] pt-2 text-center">
              <button
                type="button"
                onClick={() => setShowAllInstructors((prev) => !prev)}
                className="text-sm font-bold text-[#52658b] transition hover:text-[#0861e9]"
              >
                {showAllInstructors ? "Show Less" : "See All"}
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default function MyCourses() {
  return (
    <DashboardLayout>
      <MyCoursesContent />
    </DashboardLayout>
  );
}
