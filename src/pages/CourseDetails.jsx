import React, { useEffect, useMemo, useState } from "react";
import {
  FaArrowLeft,
  FaBookOpen,
  FaClock,
  FaPlayCircle,
  FaChartBar,
  FaListUl,
  FaFolder,
  FaDownload,
  FaCheckCircle,
  FaChevronDown,
  FaChevronUp,
  FaLock,
  FaRobot,
  FaArrowRight,
  FaUserTie,
  FaClipboardList,
  FaCalendarAlt,
  FaExternalLinkAlt,
} from "react-icons/fa";

// Shared dates for ALL courses
const COURSE_START_DATE = "2027-01-01";
const COURSE_END_DATE = "2027-03-01";

const FINAL_EXAM_START_DATE = "2027-03-02";
const FINAL_EXAM_END_DATE = "2027-03-05";

const moduleTitles = [
  "Introduction and Fundamentals",
  "Core Concepts and Principles",
  "Practical Concepts and Applications",
  "Intermediate Topics",
  "Advanced Concepts",
  "Problem Solving and Practice",
  "Real-World Applications",
  "Review and Final Preparation",
];

const defaultLessons = [
  ["Course Introduction", "Fundamental Concepts", "Understanding the Basics"],
  [
    "Introduction to Core Concepts",
    "Important Principles",
    "Practical Examples",
    "Review and Practice",
  ],
  ["Key Topics", "Working with Examples", "Exercises and Applications"],
  [
    "Intermediate Concepts",
    "Detailed Explanation",
    "Practical Exercises",
    "Module Review",
  ],
  ["Advanced Introduction", "Advanced Concepts", "Working with Problems"],
  ["Problem Solving", "Practice Exercises", "Case Studies", "Module Review"],
  ["Real-World Examples", "Practical Applications", "Independent Practice"],
  ["Important Concepts Review", "Final Practice", "Exam Preparation"],
];

const getCourseId = (course) =>
  String(course?.id || course?.title || "course")
    .replace(/\s+/g, "-")
    .toLowerCase();

const lessonStorageKey = (courseId) => `edusphere:lessons:${courseId}`;

const assignmentStorageKey = (courseId, moduleIndex) =>
  `edusphere:assignment:${courseId}:${moduleIndex}`;

const getDateOnly = (date) => {
  if (!date) return null;

  const parts = String(date).split("-").map(Number);

  if (parts.length !== 3 || parts.some(Number.isNaN)) return null;

  return Date.UTC(parts[0], parts[1] - 1, parts[2]);
};

const addDays = (timestamp, days) => timestamp + days * 24 * 60 * 60 * 1000;

const formatDate = (timestamp) =>
  new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(timestamp);

const makeSearchLink = (text) =>
  `https://www.google.com/search?q=${encodeURIComponent(text)}`;

export default function CourseDetails({ course, onBack }) {
  const courseId = getCourseId(course);

  const [openModule, setOpenModule] = useState(0);
  const [currentLesson, setCurrentLesson] = useState(null);
  const [playingVideo, setPlayingVideo] = useState(false);

  const [completedLessons, setCompletedLessons] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem(lessonStorageKey(courseId)) || "[]",
      );
    } catch {
      return [];
    }
  });

  const [assignmentStatus, setAssignmentStatus] = useState(() => {
    const statuses = {};

    for (let i = 0; i < 8; i++) {
      statuses[i] =
        localStorage.getItem(assignmentStorageKey(courseId, i)) || "pending";
    }

    return statuses;
  });

  const modules = useMemo(() => {
    if (course?.modules?.length === 8) {
      return course.modules.map((module, index) => ({
        ...module,
        lessons: (module.lessons || []).map((lesson) =>
          typeof lesson === "string" ? { title: lesson } : lesson,
        ),
      }));
    }

    return moduleTitles.map((title, index) => ({
      title:
        course?.title?.toLowerCase() === "mathematics"
          ? [
              "Introduction to Mathematics",
              "Algebra and Equations",
              "Geometry",
              "Trigonometry",
              "Functions and Graphs",
              "Statistics and Probability",
              "Calculus",
              "Review and Exam Preparation",
            ][index]
          : title,

      lessons: defaultLessons[index].map((lesson, lessonIndex) => ({
        title: lesson,
        duration: `${15 + lessonIndex * 5} min`,
        videoId: "",
        description: `${lesson} introduces important topics in ${course?.title || "this course"}. Study the main concepts, review the examples and practise what you have learned.`,
        resources: [
          {
            title: `${lesson} - Learning Resources`,
            url: makeSearchLink(`${course?.title} ${lesson} tutorial`),
          },
          {
            title: `${lesson} - Practice Examples`,
            url: makeSearchLink(`${course?.title} ${lesson} exercises`),
          },
        ],
      })),

      duration: [
        "1h 30m",
        "2h 15m",
        "1h 20m",
        "2h 10m",
        "1h 45m",
        "2h",
        "1h 30m",
        "1h 15m",
      ][index],
    }));
  }, [course]);

  const courseStart = getDateOnly(COURSE_START_DATE);
  const courseEnd = getDateOnly(COURSE_END_DATE);

  const examStart = getDateOnly(FINAL_EXAM_START_DATE);
  const examEnd = getDateOnly(FINAL_EXAM_END_DATE);

  const now = new Date();

  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());

  const getModuleReleaseDate = (index) => addDays(courseStart, index * 7);

  const getModuleEndDate = (index) => addDays(courseStart, (index + 1) * 7);

  const getModuleLessons = (moduleIndex) => {
    const startIndex = modules
      .slice(0, moduleIndex)
      .reduce((sum, item) => sum + item.lessons.length, 0);

    return modules[moduleIndex].lessons.map((lesson, lessonIndex) => ({
      ...lesson,
      globalIndex: startIndex + lessonIndex,
    }));
  };

  const isModuleContentComplete = (moduleIndex) => {
    const lessons = getModuleLessons(moduleIndex);

    return lessons.every((lesson) =>
      completedLessons.includes(lesson.globalIndex),
    );
  };

  const isModuleComplete = (moduleIndex) =>
    isModuleContentComplete(moduleIndex) &&
    assignmentStatus[moduleIndex] === "approved";

  const isModuleUnlocked = (moduleIndex) => {
    if (moduleIndex === 0) {
      return today >= courseStart && today <= courseEnd;
    }

    if (today < getModuleReleaseDate(moduleIndex)) {
      return false;
    }

    if (today > courseEnd) {
      return false;
    }

    return isModuleComplete(moduleIndex - 1);
  };

  const isFinalExamUnlocked =
    today >= examStart && today <= examEnd && isModuleComplete(7);

  const totalLessons = modules.reduce(
    (total, module) => total + module.lessons.length,
    0,
  );

  const completedCount = completedLessons.length;

  const progress = totalLessons
    ? Math.round((completedCount / totalLessons) * 100)
    : 0;

  const activeLesson =
    currentLesson !== null
      ? modules
          .flatMap((module, moduleIndex) => getModuleLessons(moduleIndex))
          .find((lesson) => lesson.globalIndex === currentLesson)
      : null;

  const videoId = activeLesson?.videoId || course?.videoId || "";

  const toggleModule = (index) => {
    if (!isModuleUnlocked(index)) return;

    setOpenModule(openModule === index ? -1 : index);
  };

  const selectLesson = (lesson) => {
    setCurrentLesson(lesson.globalIndex);
    setPlayingVideo(false);
  };

  const markLessonComplete = (lessonIndex) => {
    setCompletedLessons((previous) => {
      const updated = previous.includes(lessonIndex)
        ? previous
        : [...previous, lessonIndex];

      localStorage.setItem(lessonStorageKey(courseId), JSON.stringify(updated));

      return updated;
    });
  };

  useEffect(() => {
    const updateAssignments = () => {
      const statuses = {};

      for (let i = 0; i < 8; i++) {
        statuses[i] =
          localStorage.getItem(assignmentStorageKey(courseId, i)) || "pending";
      }

      setAssignmentStatus(statuses);
    };

    window.addEventListener("storage", updateAssignments);
    window.addEventListener("focus", updateAssignments);

    return () => {
      window.removeEventListener("storage", updateAssignments);
      window.removeEventListener("focus", updateAssignments);
    };
  }, [courseId]);

  const assignmentLink = (moduleIndex) =>
    `/assignments?course=${encodeURIComponent(courseId)}&module=${moduleIndex + 1}`;

  const courseDescription =
    course?.description ||
    `${course.title} is an educational course designed to help students understand important concepts through structured lessons, practical examples and exercises.`;

  const instructor = course?.instructor || {
    name: "Course Instructor",
    title: "Subject Instructor",
    image: "",
    bio: "Your instructor will guide you through the course lessons, explain important concepts and support your learning journey.",
    resources: [
      {
        title: "Teaching and Learning Resources",
        url: makeSearchLink(`${course?.title} learning resources`),
      },
      {
        title: "Additional Course Tutorials",
        url: makeSearchLink(`${course?.title} tutorials`),
      },
    ],
    assignmentAdvice:
      "Read the assignment instructions carefully. Understand the topic before writing, organise your answer into clear sections, use reliable references and write in your own words. Review your work before submitting it.",
  };

  const lessonDescription =
    activeLesson?.description ||
    (activeLesson
      ? `${activeLesson.title} is an important topic in ${course?.title}. Review the lesson carefully, understand its main ideas and practise the examples before moving forward.`
      : "");

  const lessonResources = activeLesson?.resources || [
    {
      title: `${activeLesson?.title} - Tutorial`,
      url: makeSearchLink(`${course?.title} ${activeLesson?.title} tutorial`),
    },
    {
      title: `${activeLesson?.title} - Practice`,
      url: makeSearchLink(`${course?.title} ${activeLesson?.title} exercises`),
    },
  ];

  const instructorResources = instructor.resources || [];

  return (
    <div className="min-h-screen w-full px-4 py-6 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <div className="mb-5 flex items-center gap-3 text-sm font-semibold text-[#082050]">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
        >
          <FaArrowLeft />
          My Courses
        </button>

        <span className="text-slate-400">›</span>
        <span>{course.title}</span>
      </div>

      {/* Course Header */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-5 rounded-[22px] border border-[#dce5ff] bg-white/80 p-5 shadow-sm">
        <div className="flex min-w-0 items-center gap-5">
          <div className="flex h-[95px] w-[95px] shrink-0 items-center justify-center rounded-2xl bg-[#0861e9] text-4xl text-white shadow-lg">
            {course.icon || <FaBookOpen />}
          </div>

          <div>
            <span className="inline-block rounded-full border border-emerald-300 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
              {course.status || "In Progress"}
            </span>

            <h1 className="mt-2 text-2xl font-extrabold text-[#071d49] sm:text-3xl">
              {course.title}
            </h1>

            <p className="mt-1 text-sm text-[#52658b]">{courseDescription}</p>

            <div className="mt-3 flex flex-wrap items-center gap-5 text-xs font-bold text-[#203b70]">
              <span className="flex items-center gap-2">
                <FaClock className="text-blue-600" />
                {course.duration || "8 Weeks"}
              </span>

              <span className="flex items-center gap-2">
                <FaPlayCircle className="text-blue-600" />
                {totalLessons} Lessons
              </span>

              <span className="flex items-center gap-2">
                <FaChartBar className="text-blue-600" />
                Level: {course.level || "Beginner"}
              </span>
            </div>

            <div className="mt-3 flex flex-wrap gap-3 text-xs font-bold text-[#203b70]">
              <span className="rounded-lg bg-blue-50 px-3 py-2">
                <FaCalendarAlt className="mr-1 inline text-blue-600" />
                Start: {formatDate(courseStart)}
              </span>

              <span className="rounded-lg bg-blue-50 px-3 py-2">
                <FaCalendarAlt className="mr-1 inline text-blue-600" />
                End: {formatDate(courseEnd)}
              </span>
            </div>
          </div>
        </div>

        {/* Circular Progress */}
        <div className="flex justify-center">
          <div
            className="relative flex h-[135px] w-[135px] items-center justify-center rounded-full"
            style={{
              background: `conic-gradient(#0861e9 ${progress}%, #dce6ff ${progress}% 100%)`,
            }}
          >
            <div className="flex h-[113px] w-[113px] flex-col items-center justify-center rounded-full bg-white">
              <strong className="text-[29px] font-extrabold text-[#071d49]">
                {progress}%
              </strong>

              <span className="text-[11px] font-semibold text-[#52658b]">
                Overall Progress
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Schedule Notice */}
      <div className="mb-5 rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm font-semibold text-blue-800">
        <FaCalendarAlt className="mr-2 inline" />
        All courses run from January 1, 2027 to March 1, 2027. Final
        examinations take place from March 2 to March 5, 2027.
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1.7fr)_minmax(340px,1fr)]">
        {/* Left Column */}
        <div className="space-y-5">
          {/* YouTube Video */}
          <div className="overflow-hidden rounded-[20px] border border-[#dce5ff] bg-white shadow-md">
            <div className="relative aspect-video w-full bg-[#071d49]">
              {playingVideo && videoId ? (
                <iframe
                  className="absolute inset-0 h-full w-full"
                  src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
                  title={`${course.title} Video Lesson`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              ) : videoId ? (
                <button
                  type="button"
                  onClick={() => setPlayingVideo(true)}
                  className="group absolute inset-0 h-full w-full"
                  aria-label="Play video"
                >
                  <img
                    src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
                    alt="YouTube video thumbnail"
                    className="h-full w-full object-cover"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />

                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 transition group-hover:bg-black/35">
                    <span className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-white bg-blue-600/90 text-4xl text-white shadow-xl transition group-hover:scale-110">
                      <FaPlayCircle />
                    </span>
                  </div>
                </button>
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-3 text-white">
                  <FaPlayCircle className="text-5xl text-blue-300" />
                  <p className="text-sm font-semibold">Video coming soon</p>
                  <p className="text-xs text-blue-200">
                    A YouTube video will be added for this lesson.
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div>
                <h3 className="font-extrabold text-[#071d49]">
                  {activeLesson?.title || `${course.title} - Video Lessons`}
                </h3>

                <p className="mt-1 text-xs text-[#52658b]">
                  {activeLesson
                    ? `Lesson duration: ${activeLesson.duration || "15 min"}`
                    : "Select a lesson from the course content to start learning."}
                </p>
              </div>

              {activeLesson && (
                <button
                  onClick={() => markLessonComplete(activeLesson.globalIndex)}
                  disabled={completedLessons.includes(activeLesson.globalIndex)}
                  className="rounded-full bg-blue-50 px-4 py-2 text-xs font-bold text-blue-700 transition hover:bg-blue-100 disabled:bg-emerald-50 disabled:text-emerald-700"
                >
                  {completedLessons.includes(activeLesson.globalIndex)
                    ? "Lesson Completed ✓"
                    : "Mark as Complete"}
                </button>
              )}
            </div>
          </div>

          {/* Selected Lesson Description and Links */}
          {activeLesson && (
            <div className="rounded-[20px] border border-[#dce5ff] bg-white p-5 shadow-sm">
              <h3 className="mb-3 flex items-center gap-3 font-extrabold text-[#071d49]">
                <FaBookOpen className="text-xl text-blue-600" />
                Lesson Overview
              </h3>

              <h4 className="mb-2 font-bold text-[#203b70]">
                {activeLesson.title}
              </h4>

              <p className="text-sm leading-7 text-[#52658b]">
                {lessonDescription}
              </p>

              <h4 className="mt-5 mb-3 text-sm font-extrabold text-[#071d49]">
                Recommended Learning Links
              </h4>

              <div className="space-y-2">
                {lessonResources.map((resource, index) => (
                  <a
                    key={index}
                    href={resource.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between gap-3 rounded-xl bg-[#f5f7ff] p-3 text-xs font-semibold text-blue-700 hover:bg-blue-50"
                  >
                    <span>{resource.title}</span>
                    <FaExternalLinkAlt />
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* About Course */}
          <div className="rounded-[20px] border border-[#dce5ff] bg-white p-5 shadow-sm">
            <h3 className="mb-4 flex items-center gap-3 font-extrabold text-[#071d49]">
              <FaChartBar className="text-xl text-blue-600" />
              About This Course
            </h3>

            <p className="text-sm leading-7 text-[#52658b]">
              {courseDescription}
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <span className="rounded-full bg-blue-50 px-4 py-2 text-xs font-bold text-blue-700">
                Beginner Friendly
              </span>

              <span className="rounded-full bg-blue-50 px-4 py-2 text-xs font-bold text-blue-700">
                Practical Learning
              </span>

              <span className="rounded-full bg-blue-50 px-4 py-2 text-xs font-bold text-blue-700">
                8 Weekly Modules
              </span>
            </div>
          </div>

          {/* Instructor */}
          <div className="rounded-[20px] border border-[#dce5ff] bg-white p-5 shadow-sm">
            <h3 className="mb-4 flex items-center gap-3 font-extrabold text-[#071d49]">
              <FaUserTie className="text-xl text-blue-600" />
              About the Instructor
            </h3>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              {instructor.image ? (
                <img
                  src={instructor.image}
                  alt={instructor.name}
                  className="h-20 w-20 rounded-full object-cover"
                />
              ) : (
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-blue-50 text-3xl text-blue-600">
                  <FaUserTie />
                </div>
              )}

              <div>
                <h4 className="font-extrabold text-[#071d49]">
                  {instructor.name}
                </h4>

                <p className="mt-1 text-xs font-semibold text-blue-600">
                  {instructor.title}
                </p>

                <p className="mt-2 text-sm leading-6 text-[#52658b]">
                  {instructor.bio}
                </p>
              </div>
            </div>

            {/* Instructor Recommended Links */}
            <div className="mt-5">
              <h4 className="mb-3 text-sm font-extrabold text-[#071d49]">
                Instructor Recommended Links
              </h4>

              <div className="space-y-2">
                {instructorResources.map((resource, index) => (
                  <a
                    key={index}
                    href={resource.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between gap-3 rounded-xl bg-[#f5f7ff] p-3 text-xs font-semibold text-blue-700 hover:bg-blue-50"
                  >
                    <span>{resource.title}</span>
                    <FaExternalLinkAlt />
                  </a>
                ))}
              </div>
            </div>

            {/* Instructor Assignment Advice */}
            <div className="mt-5 rounded-xl border border-blue-100 bg-[#f5f7ff] p-4">
              <h4 className="mb-2 flex items-center gap-2 text-sm font-extrabold text-[#071d49]">
                <FaClipboardList className="text-blue-600" />
                Instructor's Assignment Advice
              </h4>

              <p className="text-sm leading-7 text-[#52658b]">
                {instructor.assignmentAdvice}
              </p>
            </div>
          </div>

          {/* Resources */}
          <div className="rounded-[20px] border border-[#dce5ff] bg-white p-5 shadow-sm">
            <h3 className="mb-4 flex items-center gap-2 font-extrabold text-[#071d49]">
              <FaFolder className="text-lg text-blue-600" />
              Course Resources
            </h3>

            <div className="grid gap-3 sm:grid-cols-2">
              {(
                course.resources || [
                  { title: "Lecture Slides", type: "PDF Resource", url: "" },
                  {
                    title: "Practice Exercises",
                    type: "PDF Resource",
                    url: "",
                  },
                ]
              ).map((resource, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between gap-3 rounded-xl bg-[#f5f7ff] p-3"
                >
                  <div className="flex items-center gap-3">
                    <FaBookOpen className="text-2xl text-red-500" />

                    <div>
                      <p className="text-sm font-bold text-[#071d49]">
                        {resource.title}
                      </p>
                      <p className="text-xs text-slate-500">
                        {resource.type || "PDF Resource"}
                      </p>
                    </div>
                  </div>

                  {resource.url ? (
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full bg-white px-4 py-2 text-xs font-bold text-blue-700 hover:bg-blue-50"
                    >
                      <FaDownload className="mr-1 inline" />
                      Download
                    </a>
                  ) : (
                    <span className="text-xs text-slate-400">Coming soon</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-5">
          {/* Course Content */}
          <div className="overflow-hidden rounded-[20px] border border-[#dce5ff] bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <h3 className="flex items-center gap-3 font-extrabold text-[#071d49]">
                <FaListUl className="text-blue-600" />
                Course Content
              </h3>

              <button
                onClick={() => {
                  const unlockedModules = modules
                    .map((_, index) => index)
                    .filter((index) => isModuleUnlocked(index));

                  setOpenModule(openModule === -2 ? -1 : -2);
                }}
                className="text-xs font-bold text-blue-600"
              >
                {openModule === -2 ? "Collapse All" : "Expand All"}
              </button>
            </div>

            <div className="divide-y divide-slate-100">
              {modules.map((module, moduleIndex) => {
                const unlocked = isModuleUnlocked(moduleIndex);
                const isOpen = openModule === -2 || openModule === moduleIndex;

                const lessons = getModuleLessons(moduleIndex);
                const completed = isModuleComplete(moduleIndex);
                const releaseDate = getModuleReleaseDate(moduleIndex);

                return (
                  <div key={moduleIndex}>
                    <button
                      onClick={() => toggleModule(moduleIndex)}
                      disabled={!unlocked}
                      className={`flex w-full items-center justify-between gap-3 p-4 text-left transition ${
                        isOpen
                          ? "bg-[#edf3ff]"
                          : unlocked
                            ? "hover:bg-slate-50"
                            : "cursor-not-allowed bg-slate-50/60"
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        {unlocked ? (
                          <FaBookOpen className="shrink-0 text-blue-600" />
                        ) : (
                          <FaLock className="shrink-0 text-slate-400" />
                        )}

                        <div className="min-w-0">
                          <p className="text-sm font-bold text-[#071d49]">
                            Module {moduleIndex + 1}: {module.title}
                          </p>

                          <p className="mt-1 text-xs text-slate-500">
                            {module.lessons.length} Lessons · {module.duration}
                          </p>

                          <p className="mt-1 text-[11px] text-slate-400">
                            Opens: {formatDate(releaseDate)}
                          </p>

                          {!unlocked && (
                            <p className="mt-1 text-[11px] font-semibold text-amber-600">
                              {today < releaseDate
                                ? "Available on its scheduled date"
                                : today > courseEnd
                                  ? "Course schedule has ended"
                                  : "Complete the previous module and get assignment approval"}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        {completed && (
                          <FaCheckCircle className="text-emerald-500" />
                        )}

                        {!unlocked ? (
                          <FaLock className="text-slate-400" />
                        ) : isOpen ? (
                          <FaChevronUp className="text-blue-600" />
                        ) : (
                          <FaChevronDown className="text-slate-500" />
                        )}
                      </div>
                    </button>

                    {isOpen && unlocked && (
                      <div className="space-y-1 p-3">
                        {lessons.map((lesson, lessonIndex) => {
                          const isCompleted = completedLessons.includes(
                            lesson.globalIndex,
                          );

                          return (
                            <button
                              key={lesson.globalIndex}
                              onClick={() => selectLesson(lesson)}
                              className={`flex w-full items-center justify-between gap-2 rounded-lg p-3 text-left transition ${
                                currentLesson === lesson.globalIndex
                                  ? "bg-blue-50"
                                  : "hover:bg-slate-50"
                              }`}
                            >
                              <span className="flex min-w-0 items-center gap-3">
                                {isCompleted ? (
                                  <FaCheckCircle className="shrink-0 text-emerald-500" />
                                ) : (
                                  <FaPlayCircle className="shrink-0 text-blue-600" />
                                )}

                                <span className="truncate text-xs font-semibold text-[#203b70]">
                                  Lesson {lessonIndex + 1}: {lesson.title}
                                </span>
                              </span>

                              <span className="shrink-0 text-xs text-slate-400">
                                {lesson.duration || "15 min"}
                              </span>
                            </button>
                          );
                        })}

                        {/* Assignment */}
                        <div className="mt-3 rounded-xl border border-blue-100 bg-[#f5f7ff] p-3">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <FaClipboardList className="text-blue-600" />

                              <span className="text-xs font-bold text-[#071d49]">
                                Module Assignment
                              </span>
                            </div>

                            {assignmentStatus[moduleIndex] === "approved" ? (
                              <span className="text-[11px] font-bold text-emerald-600">
                                Approved ✓
                              </span>
                            ) : (
                              <span className="text-[11px] font-semibold text-amber-600">
                                {assignmentStatus[moduleIndex] === "submitted"
                                  ? "Submitted"
                                  : "Not completed"}
                              </span>
                            )}
                          </div>

                          <p className="mt-2 text-xs leading-5 text-slate-500">
                            Complete and submit this assignment through the
                            Assignments page. Your instructor must approve it
                            before the next module can unlock.
                          </p>

                          <a
                            href={assignmentLink(moduleIndex)}
                            className="mt-3 inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-blue-700"
                          >
                            Open Assignment
                            <FaArrowRight />
                          </a>

                          {!isModuleContentComplete(moduleIndex) && (
                            <p className="mt-2 text-[11px] text-amber-600">
                              Complete all lessons to finish this module.
                            </p>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Final Exam */}
          <div className="rounded-[20px] border border-[#dce5ff] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <FaClipboardList className="text-xl text-blue-600" />
                <h3 className="font-extrabold text-[#071d49]">
                  Final Examination
                </h3>
              </div>

              {isFinalExamUnlocked ? (
                <FaCheckCircle className="text-emerald-500" />
              ) : (
                <FaLock className="text-slate-400" />
              )}
            </div>

            <p className="mt-3 text-sm leading-6 text-[#52658b]">
              The final exam is scheduled from March 2 to March 5, 2027.
              Students must complete all eight modules and receive approval for
              the Module 8 assignment before starting the exam.
            </p>

            <div className="mt-3 rounded-xl bg-blue-50 p-3 text-xs font-semibold leading-6 text-blue-800">
              <p>Exam Opens: {formatDate(examStart)}</p>
              <p>Exam Closes: {formatDate(examEnd)}</p>
            </div>

            <button
              disabled={!isFinalExamUnlocked}
              className={`mt-4 w-full rounded-full px-5 py-3 text-xs font-extrabold transition ${
                isFinalExamUnlocked
                  ? "bg-blue-600 text-white hover:bg-blue-700"
                  : "cursor-not-allowed bg-slate-100 text-slate-400"
              }`}
            >
              {isFinalExamUnlocked ? "Start Final Exam" : "Final Exam Locked"}
            </button>
          </div>

          {/* AI Assistant - unchanged */}
          <div className="rounded-[20px] bg-gradient-to-br from-[#071d49] to-[#1051a4] p-5 text-white shadow-lg">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15">
                <FaRobot className="text-2xl text-blue-200" />
              </div>

              <div>
                <h3 className="font-extrabold">Need Help?</h3>
                <p className="text-xs text-blue-100">AI Course Assistant</p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-6 text-blue-100">
              Ask our AI Assistant anything about this course.
            </p>

            <button
              type="button"
              className="mt-4 flex items-center gap-2 rounded-full bg-white px-5 py-2 text-xs font-extrabold text-[#082050] hover:bg-blue-50"
            >
              Chat Now <FaArrowRight />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
