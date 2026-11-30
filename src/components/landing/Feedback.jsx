import person1 from "../../assets/Feedback.images/person1.jpg";
import person2 from "../../assets/Feedback.images/person2.jpg";
import person3 from "../../assets/Feedback.images/person3.jpg";
import person4 from "../../assets/Feedback.images/person4.jpg";
import person5 from "../../assets/Feedback.images/person5.jpg";
import person6 from "../../assets/Feedback.images/person6.jpg";
import person7 from "../../assets/Feedback.images/person7.jpg";
import person8 from "../../assets/Feedback.images/person8.jpg";
import person9 from "../../assets/Feedback.images/person9.jpg";
import person10 from "../../assets/Feedback.images/person10.jpg";
import person11 from "../../assets/Feedback.images/person11.jpg";
import person12 from "../../assets/Feedback.images/person12.jpg";
import person13 from "../../assets/Feedback.images/person13.jpg";

import { MessageCircle, Stars, Star } from "lucide-react";

export default function Feedback() {
  const feedbacks = [
    {
      icon: MessageCircle,
      description: "EduSphere has made student managenment so much easier!",
      title: "Sarah Mohammadi",
      role: "Student",
      image: person2,
      rate: Star,
    },
    {
      icon: MessageCircle,
      description: "An amazing platform with powerful features.",
      title: "Ahmad Karimi",
      role: "Instructor",
      image: person4,
      rate: Star,
    },
    {
      icon: MessageCircle,
      description: "An amazing platform with powerful features.",
      title: "Sadaf Rahimi",
      role: "Administrator",
      image: person12,
      rate: Star,
    },
  ];

  return (
    <section
      id="feedbacks"
      className="w-full bg-[#fff] px-5 py-16 sm:px-8 lg:px-12 scroll-mt-24"
    >
      {/* Main Content */}
      <div className="mx-auto max-w-[1400px] rounded-[40px] bg-white px-5 py-10 shadow-[0_10px_40px_rgba(11,31,73,0.08)] sm:px-8 lg:px-10 lg:py-12">
        <div className="mx-auto mb-10 w-full max-w-[1400px]">
          <h2 className="mt-1 mb-18 text-center text-3xl font-black leading-tight tracking-tight text-[#0b1f49] sm:text-4xl">
            Feedbacks
          </h2>
        </div>
        {/* Members Image - Split into Multiple Frames */}
        <div className="mx-auto h-[220px] w-full max-w-[1200px] sm:h-[260px] lg:h-[280px]">
          <div className="grid h-full grid-cols-13 grid-rows-4 gap-2 sm:gap-3">
            {/* Image Frame 1 */}
            <div className="col-start-1 row-start-2 row-span-2 overflow-hidden rounded-xl shadow-md sm:rounded-2xl">
              <img
                src={person1}
                alt="person 1"
                className="h-full w-full object-cover object-left"
              />
            </div>

            {/* Image Frame 2 */}
            <div className="col-start-2 row-start-1 row-span-2 overflow-hidden rounded-xl shadow-md sm:rounded-2xl">
              <img
                src={person2}
                alt="person 2"
                className="h-full w-full object-cover object-center"
              />
            </div>

            {/* Image Frame 3 */}
            <div className="col-start-3 row-start-2 row-span-2 overflow-hidden rounded-xl shadow-md sm:rounded-2xl">
              <img
                src={person3}
                alt="person 3"
                className="h-full w-full object-cover object-right"
              />
            </div>

            {/* Image Frame 4 */}
            <div className="col-start-4 row-start-1 row-span-2 overflow-hidden rounded-xl shadow-md sm:rounded-2xl">
              <img
                src={person4}
                alt="person 4"
                className="h-full w-full object-cover object-center"
              />
            </div>

            {/* Image Frame 5 */}
            <div className="col-start-5 row-start-2 row-span-2 overflow-hidden rounded-xl shadow-md sm:rounded-2xl">
              <img
                src={person5}
                alt="person 5"
                className="h-full w-full object-cover object-bottom"
              />
            </div>

            {/* Image Frame 6 */}
            <div className="col-start-6 row-start-1 row-span-2 overflow-hidden rounded-xl shadow-md sm:rounded-2xl">
              <img
                src={person6}
                alt="person 6"
                className="h-full w-full object-cover object-center"
              />
            </div>

            {/* Image Frame 7 */}
            <div className="col-start-7 row-start-2 row-span-2 overflow-hidden rounded-xl shadow-md sm:rounded-2xl">
              <img
                src={person7}
                alt="person 7"
                className="h-full w-full object-cover object-center"
              />
            </div>

            {/* Image Frame 8 */}
            <div className="col-start-8 row-start-1 row-span-2 overflow-hidden rounded-xl shadow-md sm:rounded-2xl">
              <img
                src={person8}
                alt="person 8"
                className="h-full w-full object-cover object-center"
              />
            </div>

            {/* Image Frame 9 */}
            <div className="col-start-9 row-start-2 row-span-2 overflow-hidden rounded-xl shadow-md sm:rounded-2xl">
              <img
                src={person9}
                alt="person 9"
                className="h-full w-full object-cover object-center"
              />
            </div>

            {/* Image Frame 10 */}
            <div className="col-start-10 row-start-1 row-span-2 overflow-hidden rounded-xl shadow-md sm:rounded-2xl">
              <img
                src={person10}
                alt="person 10"
                className="h-full w-full object-cover object-center"
              />
            </div>

            {/* Image Frame 11 */}
            <div className="col-start-11 row-start-2 row-span-2 overflow-hidden rounded-xl shadow-md sm:rounded-2xl">
              <img
                src={person11}
                alt="person 11"
                className="h-full w-full object-cover object-center"
              />
            </div>

            {/* Image Frame 12 */}
            <div className="col-start-12 row-start-1 row-span-2 overflow-hidden rounded-xl shadow-md sm:rounded-2xl">
              <img
                src={person12}
                alt="person 12"
                className="h-full w-full object-cover object-center"
              />
            </div>

            {/* Image Frame 13 */}
            <div className="col-start-13 row-start-2 row-span-2 overflow-hidden rounded-xl shadow-md sm:rounded-2xl">
              <img
                src={person13}
                alt="person 13"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* Feedback Text */}
        <div className="mx-auto mt-8 max-w-[750px] text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-5 py-2 text-sm font-bold text-[#0953CB] shadow-sm">
            <Stars size={19} fill="currentColor" />
            Testimonials
          </div>

          <h2 className="mb-3 text-3xl font-black leading-tight tracking-tight text-[#0b1f49] sm:text-4xl lg:text-[48px]">
            What Our Users Say
          </h2>

          <p className="mx-auto max-w-[650px] text-sm font-medium leading-7 text-[#17366f] sm:text-lg">
            Trusted by educators and students around the world.
          </p>
        </div>

        {/* Feedbacks Cards */}
        <div className="mx-auto mt-9 grid max-w-[1200px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {feedbacks.map((feedback) => {
            const Icon = feedback.icon;
            const Rate = feedback.rate;

            return (
              <article
                key={feedback.title}
                className="group rounded-[28px] border border-slate-100 bg-white p-6 shadow-[0_5px_20px_rgba(11,31,73,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0b1f49] text-white shadow-lg">
                    <Icon size={20} />
                  </div>

                  <p className="pt-1 text-sm font-medium leading-6 text-[#0b1f49]">
                    "{feedback.description}"
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-4">
                  <div className="h-[76px] w-[76px] shrink-0 overflow-hidden rounded-full bg-blue-50">
                    <img
                      src={feedback.image}
                      alt={feedback.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div>
                    <h3 className="text-base font-extrabold text-[#0b1f49]">
                      {feedback.title}
                    </h3>

                    <h4 className="mt-1 text-sm font-medium text-slate-500">
                      {feedback.role}
                    </h4>

                    <div className="mt-2 flex gap-1 text-yellow-400">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Rate key={star} size={17} fill="currentColor" />
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
