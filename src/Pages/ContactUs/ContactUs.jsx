import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, MapPin, Clock, CheckCircle2, Send } from "lucide-react";
import PageHero from "../SharedComponents/PageHero/PageHero";

// Shared look for the form fields
const labelCls = "flex flex-col gap-2 text-xs text-[#171a20]";
const fieldCls =
  "w-full rounded-md border border-[#d3d8df] bg-white px-[11px] py-[9px] text-xs text-[#252a33] outline-none focus:border-[#0759f5] focus:shadow-[0_0_0_2px_#0759f51a]";
const lineCls =
  "mt-[15px] flex items-center gap-[9px] text-sm text-[#30343d] max-[440px]:text-xs";

const ContactUs = () => {
  const [form, setForm] = useState({ name: "", email: "", topic: "", message: "" });
  const [status, setStatus] = useState("");

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    setStatus("success");
  };

  return (
    <main className="min-h-screen w-full border-x-[3px] border-[#078cff]">
      <PageHero
        eyebrow="Get in Touch"
        title="Contact us"
        subtitle="We read every message. Tell us what's on your mind."
      />

      <section className="mx-auto grid max-w-[1120px] grid-cols-[.85fr_1.15fr] items-stretch gap-[35px] px-7 py-[58px] max-[700px]:grid-cols-1 max-[700px]:gap-[18px] max-[700px]:px-[18px] max-[700px]:py-7 max-[440px]:px-3 max-[440px]:py-5">
        {/* Left: contact info */}
        <motion.article
          className="flex min-h-[375px] flex-col justify-center rounded-[13px] border border-[#f5dfc2] bg-[#fffbf6] px-[26px] py-6 max-[700px]:min-h-[320px] max-[440px]:p-5"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div
            className="relative mb-[5px] flex h-[125px] items-center justify-center text-[#b5f65d]"
            aria-hidden="true"
          >
            <div className="absolute left-[58%] top-0.5 grid h-9 w-12 place-items-center rounded-[50%] border-2 border-[#111] bg-white font-black tracking-[2px] text-[#111]">
              •••
            </div>
            <Mail
              size={90}
              strokeWidth={1.5}
              className="fill-[#c2ff72] stroke-[#080808] drop-shadow-[0_2px_0_#111]"
            />
            <span className="absolute top-[30px] rotate-[5deg] text-[17px] font-black leading-[.75] text-[#111]">
              ≡<br />≡
            </span>
          </div>

          <h2 className="my-2.5 font-display text-[33px] leading-none max-[440px]:text-[29px]">
            Let's Start a Conversation
          </h2>
          <p className="mb-[22px] text-xs leading-[1.45]">
            Questions, feedback, a skill you’d love to see on campus, or a problem to report. Tell us and a real person will answer.
          </p>

          <a
            className={`${lineCls} underline underline-offset-[3px]`}
            href="mailto:privacy@learn&share.example"
          >
            <Mail size={17} strokeWidth={1.5} className="shrink-0" />
            privacy@learn&share.example
          </a>
          <div className={lineCls}>
            <MapPin size={17} strokeWidth={1.5} className="shrink-0" />
            Dhaka, Bangladesh
          </div>
          <div className={lineCls}>
            <Clock size={17} strokeWidth={1.5} className="shrink-0" />
            Support hours Sun–Thu, 10:00–18:00 (BST)
          </div>
        </motion.article>

        {/* Right: form */}
        <motion.form
          className="flex flex-col justify-center gap-[22px] rounded-[13px] border border-[#d4d9df] bg-[#e9ecef] p-[25px] max-[700px]:p-5"
          onSubmit={submit}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <div className="grid grid-cols-2 gap-[18px] max-[440px]:grid-cols-1 max-[440px]:gap-[15px]">
            <label className={labelCls}>
              Name
              <input
                className={`${fieldCls} h-[34px]`}
                name="name"
                value={form.name}
                onChange={update}
                placeholder="Enter your name"
                required
              />
            </label>
            <label className={labelCls}>
              Student Email
              <input
                className={`${fieldCls} h-[34px]`}
                name="email"
                type="email"
                value={form.email}
                onChange={update}
                placeholder="Enter your email"
                required
              />
            </label>
          </div>

          <label className={labelCls}>
            What’s this about?
            <select
              className={`${fieldCls} h-[34px]`}
              name="topic"
              value={form.topic}
              onChange={update}
              required
            >
              <option value="">Select your topic</option>
              <option>General question</option>
              <option>Skill suggestion</option>
              <option>Feedback</option>
              <option>Report a problem</option>
              <option>Account support</option>
            </select>
          </label>

          <label className={labelCls}>
            Message
            <textarea
              className={`${fieldCls} min-h-[62px] resize-y`}
              name="message"
              value={form.message}
              onChange={update}
              placeholder="Write Message here"
              rows="4"
              required
            />
          </label>

          <button
            className="flex h-11 cursor-pointer items-center justify-center gap-2 rounded-[30px] bg-[#0759ed] text-[13px] font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#0648c4]"
            type="submit"
          >
            Submit <Send size={15} />
          </button>

          <AnimatePresence>
            {status === "success" && (
              <motion.div
                className="flex items-center gap-2 overflow-hidden text-xs leading-normal text-[#176c3a]"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0 }}
              >
                <CheckCircle2 size={18} /> Thanks, {form.name}! Your message is ready. This frontend demo does not send or store it.
              </motion.div>
            )}
          </AnimatePresence>
        </motion.form>
      </section>
    </main>
  );
};

export default ContactUs;
