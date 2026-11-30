import { useState } from "react";
import { Phone, Mail, MapPin, Send, ArrowRight, Stars } from "lucide-react";
import image1 from "../../assets/Contact-images/image1.jpg";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <>
      <section id="contact" className="bg-[#fff] px-3 py-10 sm:px-4 lg:px-14">
        <div className="mx-auto max-w-[1400px] rounded-[40px] bg-white px-5 py-10 shadow-[0_10px_40px_rgba(11,31,73,0.08)] sm:px-8 lg:px-10 lg:py-12">
          <div className="mx-auto mb-10 w-full max-w-[1400px]">
            <h2 className="mt-5 text-center text-3xl font-black leading-tight tracking-tight text-[#0b1f49] sm:text-4xl">
              Contact Us
            </h2>
          </div>

          <div className="mx-auto grid w-full max-w-[1500px] grid-cols-1 items-stretch gap-5 lg:grid-cols-3">
            {/* Contact Information */}
            <div className="rounded-2xl border border-blue-100 bg-white/80 p-4 shadow-lg">
              <div className="mt-4 ml-2 mb-3 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-[#0953CB]">
                <Stars size={19} />
                Get in Touch
              </div>

              <h2 className="ml-2 mb-2 text-lg font-black text-[#0b1f49]">
                We'd Love to Hear from You
              </h2>

              <p className="ml-2 mb-4 text-xs leading-5 text-slate-600">
                Have a question or need support? Our team is here to help you.
              </p>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="ml-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[#0b1f49]">
                    <Phone size={16} />
                  </div>
                  <div>
                    <h1 className="text-xs font-bold text-[#0b1f49]">
                      +93 79 2126 795
                    </h1>
                    <p className="text-[11px] text-slate-500">
                      Mon-Fri, 9AM-5PM
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="ml-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[#0b1f49]">
                    <Mail size={16} />
                  </div>
                  <div>
                    <h1 className="text-xs font-bold text-[#0b1f49]">
                      info@edusphere.com
                    </h1>
                    <p className="text-[11px] text-slate-500">
                      We reply within 24 hrs
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="ml-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[#0b1f49]">
                    <MapPin size={16} />
                  </div>
                  <div>
                    <h1 className="text-xs font-bold text-[#0b1f49]">
                      Kabul, Afghanistan
                    </h1>
                    <p className="text-[11px] text-slate-500">
                      Our Office Location
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-blue-100 bg-white/80 p-4 shadow-lg "
            >
              <input
                type="text"
                name="name"
                placeholder="Your Name *"
                className="ml-2 mt-3 mb-2 w-100 rounded-xl border border-slate-200 bg-[#fbfcff] px-4 py-2 text-xs outline-none transition focus:border-[#527bb9] focus:ring-4 focus:ring-blue-100"
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                className="ml-2  mb-2 w-100 rounded-xl border border-slate-200 bg-[#fbfcff] px-3 py-2 text-xs outline-none transition focus:border-[#527bb9] focus:ring-4 focus:ring-blue-100"
              />

              <select
                name="subject"
                defaultValue=""
                className="ml-2  mb-2 w-100 rounded-xl border border-slate-200 bg-[#fbfcff] px-3 py-2 text-xs text-slate-500 outline-none focus:border-[#527bb9]"
              >
                <option value="" disabled>
                  Select Subject
                </option>
                <option>General Question</option>
                <option>Technical Support</option>
                <option>Partnership</option>
              </select>

              <textarea
                name="message"
                required
                rows="3"
                placeholder="Your Message..."
                className="ml-2 mb-2 w-100 resize-none rounded-xl border border-slate-200 bg-[#fbfcff] px-3 py-2 text-xs outline-none transition focus:border-[#527bb9] focus:ring-4 focus:ring-blue-100"
              />

              {submitted && (
                <p className="mb-2 rounded-xl bg-blue-50 p-2 text-xs text-[#17366f]">
                  Thank you! Your message has been received.
                </p>
              )}

              <button
                type="submit"
                className="flex ml-2 mt-1 mb-2 w-100 items-center justify-center gap-2 rounded-full bg-[#0b1f49] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#17366f]"
              >
                <Send size={14} />
                Send Message
                <ArrowRight size={14} />
              </button>
            </form>

            {/* Third Card - Background Image */}
            <div
              className="relative flex min-h-[210px] flex-col justify-start overflow-hidden rounded-2xl bg-cover bg-center p-5 text-white shadow-lg"
              style={{
                backgroundImage: ` url(${image1})`,
              }}
            >
              <div className="relative z-10 max-w-[230px]">
                <h2 className="ml-2 mt-7 text-lg font-black leading-tight">
                  Let's Build a Smarter Education Together
                </h2>

                <p className=" ml-2 mt-3 text-xs leading-5 text-blue-50">
                  Join thousands of students and educators using EduSphere
                </p>

                <a
                  href="/signup"
                  className="mt-6 ml-2 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#082050] shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-blue-100"
                >
                  Get Started
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Banner */}
      <section className="bg-[#fff] px-3 pb-10 sm:px-4 lg:px-15">
        <div className="mx-auto flex w-full max-w-[1500px] flex-col items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-[#071735] to-[#08295e] p-5 text-white shadow-xl md:flex-row md:px-8">
          <div>
            <h2 className="text-lg font-black">
              Ready to Transform Education?
            </h2>

            <p className="mt-2 text-xs text-blue-100">
              Join EduSphere today and experience the future of smart education.
            </p>
          </div>

          <a
            href="/signup"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-bold text-[#0b1f49] transition hover:bg-blue-50"
          >
            Sign Up Free
            <ArrowRight size={16} />
          </a>
        </div>
      </section>
    </>
  );
}
