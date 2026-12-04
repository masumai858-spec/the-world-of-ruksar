import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter, Routes, Route, NavLink, Link, useLocation
} from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Heart, Sparkles, ArrowRight, ArrowLeft, Menu, X, Mail, Feather,
  Camera, Plus, ChevronRight, CalendarDays, Check, Stars, Flower2,
  Music2, Clock3, Trash2, ImagePlus, WandSparkles
} from "lucide-react";
import "./style.css";

const nav = [
  ["/", "Home"], ["/letter", "My Letter"], ["/special", "Why You're Special"],
  ["/memories", "Our Memories"], ["/story", "Our Story"],
  ["/quiz", "Love Quiz"], ["/question", "One Last Question"]
];

const defaultLetter = `My Ruksar ♡

I don't know if I always find the perfect words to express what you mean to me.

But one thing I know...

You are someone I never wanted to treat as just another person in my life.

I know we haven't always had perfect moments. Sometimes we misunderstand each other, sometimes words fall short, and sometimes silence says more than we intend.

I'm sorry for the moments when I made you feel unheard or hurt.

I don't want to promise you a perfect relationship. I want to build something real with you.

I want more silly conversations, random laughs, little surprises, cute arguments over nothing, and memories that make us smile later.

I want to keep learning about you, even the smallest things.

And if this little website makes you smile even once, then every minute I spent creating it was worth it.

You deserve to feel special, not just hear that you are special.

So here's a tiny world I made for you.

Explore it slowly, smile a little, and remember...

This was made with love, just for you. ♡

Forever your silly person,
Masum ❤️`;

const reasons = [
  "Your smile can turn an ordinary moment into a favourite one.",
  "Your little reactions are sometimes the cutest part of my day.",
  "You have your own way of making simple things feel special.",
  "I love that there is always something new to learn about you.",
  "Your thoughts deserve patience, attention, and a safe place.",
  "Even your silly side has a special place in my heart.",
  "You deserve kindness on the easy days and the difficult ones.",
  "You make ordinary conversations worth remembering.",
  "Your dreams matter, even the tiny ones you almost forget to mention.",
  "I admire the person you are becoming, one day at a time.",
  "You don't have to be perfect to be precious to me.",
  "Simply being Ruksar is already something worth celebrating."
];

const questions = [
  { q: "What makes a memory truly special?", a: ["The place", "The people and how it felt", "The camera quality"], c: 1, why: "The feeling and the people are what stay with us." },
  { q: "What should always have a place in a relationship?", a: ["Winning every argument", "Listening and respect", "Guessing instead of asking"], c: 1, why: "Listening and respect make room for both people." },
  { q: "When one of us has a difficult day, what helps?", a: ["Pressure to explain immediately", "A little patience and gentle conversation", "Pretending nothing happened"], c: 1, why: "Care can mean giving someone room and listening." },
  { q: "Which memory should we make more often?", a: ["Small everyday joys", "Only perfect days", "Only expensive surprises"], c: 0, why: "Little everyday moments can become favourite memories." },
  { q: "What is the best pace for a new chapter?", a: ["Whatever feels right for both", "As fast as possible", "Only one person decides"], c: 0, why: "A good next chapter is one both people choose." }
];

const starterTimeline = [
  { date: "A date to add", title: "Where it began", detail: "Write about the first conversation or the first little thing you remember." },
  { date: "A date to add", title: "A moment that made me smile", detail: "Add a real memory that still makes you smile." },
  { date: "A date to add", title: "A little adventure", detail: "A place, a call, a joke, or an ordinary day worth keeping." },
  { date: "A date to add", title: "Something we learned", detail: "Write about something that helped you understand each other better." },
  { date: "Someday", title: "A hope for tomorrow", detail: "A small dream you would both like to make space for." }
];

function readStore(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}
function writeStore(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { console.warn("Could not save locally", e); }
}

function Shell({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);
  return (
    <div className="site-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="topbar">
        <Link to="/" className="brand">
          <span className="brand-mark"><Heart size={17} fill="currentColor" /></span>
          <span>the little world of <b>ruksar</b></span>
        </Link>
        <button className="menu-toggle" onClick={() => setMenuOpen(v => !v)} aria-label="Toggle menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? "nav open" : "nav"}>
          {nav.map(([to, label]) => <NavLink end={to === "/"} key={to} to={to}>{label}</NavLink>)}
        </nav>
      </header>
      <main>{children}</main>
      <footer className="footer">
        <span>made slowly, with care, for Ruksar</span><Heart size={13} fill="currentColor" /><span>♡</span>
      </footer>
    </div>
  );
}

function Page({ eyebrow, title, sub, children }) {
  return (
    <motion.section className="page-wrap" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: .35 }}>
      <div className="page-heading">
        <span className="eyebrow"><Sparkles size={13} /> {eyebrow}</span>
        <h1>{title}</h1>
        {sub && <p>{sub}</p>}
      </div>
      {children}
    </motion.section>
  );
}

function Home() {
  return (
    <section className="hero">
      <div className="hero-grain" />
      <span className="float flower flower-a">✿</span><span className="float heart heart-a">♡</span>
      <span className="float star star-a">✧</span><span className="float flower flower-b">✿</span>
      <div className="hero-content">
        <div className="tiny-pill"><Sparkles size={13} /> a little universe, made with care</div>
        <p className="hero-kicker">A PLACE THAT'S JUST YOURS</p>
        <h1>This little universe<br />was made for <em>Ruksar</em> <span>♡</span></h1>
        <p className="hero-copy">A few words, tiny surprises, and moments worth keeping — gathered here just for you. Take your time. There's no rush.</p>
        <Link className="primary-btn" to="/letter">Step inside <ArrowRight size={17} /></Link>
        <div className="hero-note"><Flower2 size={15} /> made of soft thoughts & sincere feelings</div>
      </div>
      <div className="hero-bottom"><span>01 — 07</span><span>SCROLL LESS · FEEL MORE</span></div>
    </section>
  );
}

function Letter() {
  const [letter, setLetter] = useState(() => localStorage.getItem("ruksar-letter") || defaultLetter);
  const [opened, setOpened] = useState(false);
  const [saved, setSaved] = useState(false);
  const update = value => {
    setLetter(value);
    localStorage.setItem("ruksar-letter", value);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1200);
  };
  return (
    <Page eyebrow="A LITTLE NOTE, FROM THE HEART" title="A letter for you" sub="Some things are easier to say when they are written gently.">
      <div className="letter-layout">
        <motion.button className={`envelope ${opened ? "opened" : ""}`} onClick={() => setOpened(v => !v)} whileTap={{ scale: .97 }} aria-label="Open or close the letter">
          <div className="envelope-flap" /><div className="envelope-card"><Mail size={34} /><span>for Ruksar</span><small>tap to {opened ? "close" : "open"}</small></div>
          <div className="envelope-seal"><Heart size={18} fill="currentColor" /></div>
        </motion.button>
        <div className="letter-paper">
          <div className="paper-top"><span>DEAR RUKSAR</span><Feather size={17} /></div>
          <textarea value={letter} onChange={e => update(e.target.value)} aria-label="Edit your personal letter" />
          <div className="paper-bottom"><span>{saved ? "saved in this browser ✓" : "you can edit these words"}</span><span>♡</span></div>
        </div>
      </div>
      <p className="hint"><Sparkles size={14} /> Tap the envelope for a little animation. Your edits save in this browser.</p>
    </Page>
  );
}

function Special() {
  const [revealed, setRevealed] = useState([]);
  const toggle = i => setRevealed(old => old.includes(i) ? old.filter(x => x !== i) : [...old, i]);
  return (
    <Page eyebrow="TWELVE LITTLE REMINDERS" title="Why you're special" sub="Open each little note. No checklist, no pressure — just twelve reminders.">
      <div className="reason-grid">
        {reasons.map((reason, i) => (
          <motion.button key={i} className={`reason-card ${revealed.includes(i) ? "revealed" : ""}`} onClick={() => toggle(i)} whileHover={{ y: -5 }} whileTap={{ scale: .98 }}>
            <span className="reason-num">{String(i + 1).padStart(2, "0")}</span><span className="reason-icon"><Heart size={19} /></span>
            {revealed.includes(i) ? <p>{reason}</p> : <><b>A little reminder</b><small>tap to reveal</small></>}
            <span className="card-spark">✧</span>
          </motion.button>
        ))}
      </div>
      <p className="hint"><WandSparkles size={14} /> Tap a card again to hide its message.</p>
    </Page>
  );
}

function Memories() {
  const [photos, setPhotos] = useState(() => readStore("ruksar-photos", []));
  const [active, setActive] = useState(null);
  const upload = event => {
    const files = Array.from(event.target.files || []);
    files.forEach(file => {
      if (!file.type.startsWith("image/")) return;
      const reader = new FileReader();
      reader.onload = () => setPhotos(old => {
        const next = [...old, { id: `${Date.now()}-${Math.random()}`, src: reader.result, caption: "A little moment worth keeping" }];
        writeStore("ruksar-photos", next);
        return next;
      });
      reader.readAsDataURL(file);
    });
    event.target.value = "";
  };
  const updateCaption = (id, caption) => setPhotos(old => {
    const next = old.map(p => p.id === id ? { ...p, caption } : p);
    writeStore("ruksar-photos", next);
    return next;
  });
  const remove = id => setPhotos(old => {
    const next = old.filter(p => p.id !== id);
    writeStore("ruksar-photos", next);
    return next;
  });
  return (
    <Page eyebrow="MOMENTS, NOT JUST PHOTOGRAPHS" title="Our little memories" sub="Add your own photos and give each one a caption that means something to you.">
      <div className="upload-bar">
        <div><b>Your gallery, your moments</b><small>{photos.length} {photos.length === 1 ? "photo" : "photos"} saved in this browser</small></div>
        <label className="primary-btn upload-btn"><ImagePlus size={17} /> Add photos<input type="file" accept="image/*" multiple onChange={upload} /></label>
      </div>
      {photos.length === 0 ? (
        <div className="empty-gallery">
          <div className="empty-icon"><Camera size={30} /></div><h3>Your memories belong here</h3>
          <p>No photos yet. Add your favourite pictures to begin your own little gallery.</p>
          <label className="outline-btn">Choose photos<input type="file" accept="image/*" multiple onChange={upload} /></label>
          <div className="photo-placeholder-row"><div>01 <span>your first favourite</span></div><div>02 <span>a day to remember</span></div><div>03 <span>a tiny happy moment</span></div></div>
        </div>
      ) : (
        <div className="photo-grid">
          {photos.map((photo, i) => (
            <article className="photo-card" key={photo.id}>
              <button className="photo-open" onClick={() => setActive(photo)}><img src={photo.src} alt={photo.caption} /><span>VIEW PHOTO <ChevronRight size={14} /></span></button>
              <input className="caption-input" value={photo.caption} onChange={e => updateCaption(photo.id, e.target.value)} aria-label="Photo caption" />
              <button className="remove-photo" onClick={() => remove(photo.id)}><Trash2 size={13} /> Remove</button>
            </article>
          ))}
        </div>
      )}
      <p className="hint"><Camera size={14} /> Photos and captions are stored in this browser only. Keep original copies elsewhere; clearing browser data may remove these photos.</p>
      {active && <div className="lightbox" onClick={() => setActive(null)}><button className="lightbox-close" aria-label="Close">×</button><img src={active.src} alt={active.caption} /><p>{active.caption}</p></div>}
    </Page>
  );
}

function Story() {
  const [items, setItems] = useState(() => readStore("ruksar-story", starterTimeline));
  const update = (i, key, value) => setItems(old => {
    const next = old.map((item, index) => index === i ? { ...item, [key]: value } : item);
    writeStore("ruksar-story", next);
    return next;
  });
  const add = () => setItems(old => {
    const next = [...old, { date: "A date to add", title: "A new chapter", detail: "Write a real memory here." }];
    writeStore("ruksar-story", next);
    return next;
  });
  return (
    <Page eyebrow="THE CHAPTERS ARE YOURS TO WRITE" title="Our story" sub="A timeline with room for real moments. Add only the memories that truly belong to you both.">
      <div className="timeline">
        {items.map((item, i) => (
          <div className="timeline-item" key={i}><div className="timeline-dot"><Heart size={13} /></div>
            <article className="timeline-card"><span className="timeline-index">CHAPTER {String(i + 1).padStart(2, "0")}</span>
              <input value={item.date} onChange={e => update(i, "date", e.target.value)} aria-label="Memory date" />
              <input className="timeline-title" value={item.title} onChange={e => update(i, "title", e.target.value)} aria-label="Memory title" />
              <textarea value={item.detail} onChange={e => update(i, "detail", e.target.value)} aria-label="Memory details" />
            </article>
          </div>
        ))}
      </div>
      <button className="outline-btn add-chapter" onClick={add}><Plus size={16} /> Add another chapter</button>
      <p className="hint"><CalendarDays size={14} /> Edit dates, titles, and details. Changes save automatically in this browser.</p>
    </Page>
  );
}

function Quiz() {
  const [answers, setAnswers] = useState({});
  const [done, setDone] = useState(false);
  const score = questions.reduce((sum, q, i) => sum + (answers[i] === q.c ? 1 : 0), 0);
  const count = Object.keys(answers).length;
  return (
    <Page eyebrow="A SMALL GAME, NO PRESSURE" title="A little love quiz" sub="Five gentle questions about care, communication, and making memories. Choose what feels right.">
      <div className="quiz-progress"><span>{count} OF 5 ANSWERED</span><div><i style={{ width: `${count * 20}%` }} /></div></div>
      <div className="quiz-list">
        {questions.map((q, i) => (
          <section className="quiz-question" key={i}><span className="question-count">QUESTION 0{i + 1}</span><h3>{q.q}</h3>
            <div className="answer-options">{q.a.map((answer, j) => <button key={j} className={answers[i] === j ? "chosen" : ""} onClick={() => { setAnswers(old => ({ ...old, [i]: j })); setDone(false); }}>{answer}{answers[i] === j && <Check size={16} />}</button>)}</div>
            {answers[i] !== undefined && <p className="answer-note"><Sparkles size={14} />{answers[i] === q.c ? "Lovely choice. " : ""}{q.why}</p>}
          </section>
        ))}
      </div>
      <div className="quiz-finish"><button className="primary-btn" disabled={count !== 5} onClick={() => setDone(true)}>See my little result <ArrowRight size={16} /></button>
        {done && <motion.div className="result-card" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}><Stars size={26} /><h3>{score === 5 ? "A thoughtful heart." : score >= 3 ? "A lovely start." : "Every answer is a chance to learn."}</h3><p>You matched {score} out of 5. The best part is staying curious about each other — there is always more to understand.</p></motion.div>}
      </div>
    </Page>
  );
}

function Question() {
  const [choice, setChoice] = useState("");
  const messages = {
    yes: "That makes me smile, Ruksar. We can take it one conversation at a time, with honesty and kindness. ♡",
    time: "Of course. Take all the time you need. There is no pressure to answer now. Your space and feelings deserve respect. 🌷",
    no: "I understand. Thank you for being honest. I respect your choice and wish you peace. ♡"
  };
  return (
    <Page eyebrow="NO PRESSURE. JUST AN HONEST QUESTION." title="One last question" sub="Whatever your answer is, it deserves to be respected.">
      <div className="question-scene">
        <div className="glow-heart"><Heart size={54} fill="currentColor" /></div>
        <p className="question-overline">A LITTLE HOPE FOR TOMORROW</p>
        <h2>Ruksar, would you like us to make more beautiful memories together?</h2>
        <div className="choice-stack">
          <button className={choice === "yes" ? "selected" : ""} onClick={() => setChoice("yes")}>Yes, let's talk <Heart size={17} /></button>
          <button className={choice === "time" ? "selected" : ""} onClick={() => setChoice("time")}>I need some time <Flower2 size={17} /></button>
          <button className={choice === "no" ? "selected" : ""} onClick={() => setChoice("no")}>Not right now <ArrowRight size={16} /></button>
        </div>
        {choice && <motion.div className="choice-response" key={choice} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}><Sparkles size={17} /><p>{messages[choice]}</p></motion.div>}
      </div>
    </Page>
  );
}

function App() {
  const location = useLocation();
  return (
    <Shell>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} /><Route path="/letter" element={<Letter />} />
          <Route path="/special" element={<Special />} /><Route path="/memories" element={<Memories />} />
          <Route path="/story" element={<Story />} /><Route path="/quiz" element={<Quiz />} />
          <Route path="/question" element={<Question />} />
          <Route path="*" element={<Page eyebrow="A LITTLE DETOUR" title="This page isn't here" sub="Let's find our way back."><Link className="primary-btn" to="/">Back to home <ArrowLeft size={16} /></Link></Page>} />
        </Routes>
      </AnimatePresence>
    </Shell>
  );
}

createRoot(document.getElementById("root")).render(<BrowserRouter><App /></BrowserRouter>);
