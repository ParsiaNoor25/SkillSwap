// Static content for the Home (landing) page.

export const skills = [
  { label: "Photography", icon: "📷" },
  { label: "Study", icon: "📚" },
  { label: "Guitar", icon: "🎵" },
  { label: "Public Speaking", icon: "🎤" },
  { label: "Python", icon: "🐍" },
  { label: "Calculus", icon: "fx" },
  { label: "Video Editing", icon: "🎬" },
  { label: "IELTS Prep", icon: "eng" },
  { label: "Excel", icon: "📊" },
  { label: "Painting", icon: "🎨" },
];

export const features = [
  {
    title: "Skill Profiles",
    text: "List the skills you can teach and the ones you want to learn. Your profile is your campus talent card.",
    art: "profile",
    bg: "bg-[#b6dcff]",
    cls: "md:row-span-2",
  },
  {
    title: "Session Requests",
    text: "Request a session in a few taps, choose a time that fits both your schedules, and meet on campus or online. Everything stays in one place.",
    art: "calendar",
    bg: "bg-[#f5bff2]",
    cls: "md:col-span-2",
    wide: true,
  },
  {
    title: "Skill Credit Wallet",
    text: "Earn credits by teaching and spend them to learn from other students. One hour of teaching, one hour of learning. Simple, fair, free.",
    bg: "bg-[#fdf0e1]",
    cls: "",
  },
  {
    title: "Ratings & Feedback",
    text: "Build trust through reviews after every completed session.",
    art: "rating",
    bg: "bg-[#c6ff6b]",
    cls: "md:row-span-2",
  },
  {
    title: "Find & Match",
    text: "Search by skill and discover student teachers nearby. The right person is one search away.",
    bg: "bg-[#fdea6b]",
    cls: "",
  },
  {
    title: "Notifications",
    text: "Stay updated on requests, confirmations and changes.",
    bg: "bg-[#c8c6ff]",
    cls: "",
  },
];

export const steps = [
  {
    title: "Create your profile",
    text: "Sign up, then add skills you can teach and skills you want to learn.",
    items: [
      { icon: "idea", t: "What you know", d: "Add the skills you can teach, with a level and a short bio." },
      { icon: "sprout", t: "What you want to learn", d: "Pick the skills you're curious about so we can match you faster." },
    ],
  },
  {
    title: "Find your match",
    text: "Search a skill, browse student teachers and check their ratings.",
    items: [
      { icon: "search", t: "Search by skill", d: "Type a skill and see student teachers who offer it." },
      { icon: "check", t: "Check before you book", d: "Read ratings and reviews from past sessions." },
    ],
  },
  {
    title: "Book a session",
    text: "Send a request, pick a time and get a confirmation right away.",
    items: [
      { icon: "clock", t: "Pick a time that works", d: "Choose from the teacher's open slots, on campus or online." },
      { icon: "check", t: "Get confirmed fast", d: "You'll know as soon as your request is accepted." },
    ],
  },
  {
    title: "Swap & review",
    text: "Credits move between wallets and you both leave feedback.",
    items: [
      { icon: "star", t: "Credits move automatically", d: "Teachers earn credits and learners spend them." },
      { icon: "chat", t: "Leave honest feedback", d: "Rate your session to help the next student choose well." },
    ],
  },
];

export const faqs = [
  {
    q: "Is Learn&Share really free?",
    a: "Yes. You never pay money. Sessions are paid for with Skill Credits that you earn by teaching.",
  },
  {
    q: "How do credits work?",
    a: "You earn one credit for every hour you teach and spend one credit for every hour you learn. Credits live in your Skill Credit Wallet.",
  },
  {
    q: "What if I don't have a skill to teach?",
    a: "Everyone knows something: a language, a study method, a hobby. Start with a small skill and your profile will grow with you.",
  },
  {
    q: "Who can join?",
    a: "Any student on your campus. Sign up with your campus email and you're in.",
  },
];

export const reviewsTop = [
  { text: "Private tutors were out of my budget. Here I found a senior who explained data structures better than my lecture slides.", name: "Tanvir Hasan", role: "CSE · Year 3", photo: "tanvir", bg: "bg-[#f5bff2]", color: "#0a4df0" },
  { text: "Booking is so simple. I picked a time, got a confirmation right away, and the session started right on schedule.", name: "Rafi Ahmed", role: "Architecture · Year 2", photo: "rafi", bg: "bg-[#fdf0e1]", color: "#7c3aed" },
  { text: "The ratings helped me feel comfortable meeting someone new. Every teacher I met was friendly and well prepared.", name: "Sadia Islam", role: "English · Year 3", photo: "sadia", bg: "bg-[#fde3a0]", color: "#0891b2" },
  { text: "I never thought my guitar hobby counted as a skill. Within a week, three students asked me to teach them!", name: "Nusrat Sultana", role: "BBA · Year 2", photo: "nusrat", bg: "bg-white border border-[#eee6d3]", color: "#db2777" },
];

export const reviewsBottom = [
  { text: "I never thought my guitar hobby counted as a skill. Within a week, three students asked me to teach them!", name: "Nusrat Sultana", role: "CSE · Year 1", photo: "nusrat", bg: "bg-[#fde3a0]", color: "#db2777" },
  { text: "Booking is so simple. I picked a time, got a confirmation right away, and the session started right on schedule.", name: "Rafi Ahmed", role: "English · Year 3", photo: "rafi", bg: "bg-[#b8f0c8]", color: "#16a34a" },
  { text: "I taught Figma on Tuesday and used my credits to learn React on Thursday. No money, no stress, just classmates helping each other.", name: "Anika Rahman", role: "Pharmacy · Year 3", photo: "anika", bg: "bg-white border border-[#eee6d3]", color: "#ea580c" },
  { text: "The ratings helped me feel comfortable meeting someone new. Every teacher I met was friendly and well prepared.", name: "Sadia Islam", role: "EEE · Year 4", photo: "sadia", bg: "bg-[#b6dcff]", color: "#0a4df0" },
];
