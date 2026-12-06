import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { useGSAP } from "@gsap/react";
import { prefersReducedMotion } from "@/hooks/hooks";
import profile from "@/assets/images/Potrait.png";
import "./studio.css";
import RippleDistortion from "../RippleDistortion";
import TextLoop from "../TextLoop";
import CircularText from "../CircularText";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, useGSAP);

const STUDIO_SNAP_RANGE = 100;

const expertise = [
  {
    pill: "Interface",
    title: "UX design",
    text: "Flows and screens shaped around how a person actually moves through the product.",
    tilt: "-7deg",
  },
  {
    pill: "Figma",
    title: "Interface design",
    text: "Pixel-careful frames in Figma, decided before a line of the interface is built.",
    tilt: "4deg",
  },
  {
    pill: "React",
    title: "Product frontends",
    text: "The same intent carried into React, so the shipped screen matches the prototype.",
    tilt: "-3deg",
  },
  {
    pill: "Systems",
    title: "Design systems",
    text: "A coherent visual language for products that already exist and need a clearer system.",
    tilt: "6deg",
  },
  {
    pill: "Teaching",
    title: "Mentoring",
    text: "Guiding junior developers through the work, the same way a classroom makes the hard part understandable.",
    tilt: "-5deg",
  },
];

const work = [
  {
    title: "SakutaOS",
    year: "2026",
    text: "This portfolio, booted like a desktop. Windows, a browser called Bleed, a music player, and a cat that should not be trusted.",
    href: "/playground",
    tags: ["React", "GSAP", "WebGL"],
    ink: "#111111",
    wash: "#ffd84d",
  },
  {
    title: "Shika Typo",
    year: "2024",
    text: "A typing room in the spirit of Monkeytype, with a keyboard that actually answers back.",
    href: "https://github.com/SakutaTHZ/Shika-Typo.github.io",
    tags: ["Interaction", "CSS"],
    ink: "#fff7ef",
    wash: "#ff5b3e",
  },
  {
    title: "THZ Components",
    year: "2024",
    text: "The pieces I kept rebuilding, pulled into one personal component library.",
    href: "https://github.com/SakutaTHZ/THZ-Components",
    tags: ["JavaScript", "UI"],
    ink: "#111111",
    wash: "#f4f1ea",
  },
  {
    title: "Reflexo",
    year: "2023",
    text: "A reflex game shaped like a Soul Fighter event. Fast, loud, and built to be replayed.",
    href: "https://github.com/SakutaTHZ/Reflexo.github.io",
    tags: ["Game", "CSS"],
    ink: "#f6f1ff",
    wash: "#3a2a62",
  },
  {
    title: "Artify",
    year: "2022",
    text: "An art site, then a final version of it. Early proof that the interface was the point.",
    href: "https://github.com/SakutaTHZ/artify_final.github.io",
    tags: ["Web"],
    ink: "#06241e",
    wash: "#7ddec2",
  },
  {
    title: "Earlier portfolio",
    year: "Live",
    text: "The public site that came before this one. Still up, still mine.",
    href: "https://tharhtetzan.netlify.app",
    tags: ["Portfolio"],
    ink: "#f4f1ea",
    wash: "#2c3340",
  },
];

const chapters = [
  {
    year: "2016",
    title: "Computer Science",
    place: "Yangon University",
    text: "Four years of computer science, and the year coding stopped being a subject and became the thing I stayed with.",
  },
  {
    year: "2016",
    title: "Programmer, out loud",
    place: "Ten languages and counting",
    text: "Java, PHP, C#, Spring Boot, then the web stack that took over the desk.",
  },
  {
    year: "Earlier",
    title: "Supervisor",
    place: "ACE Inspiration",
    text: "Supervised project teams building Java web applications. The first time the work was other people’s.",
  },
  {
    year: "Earlier",
    title: "Developer",
    place: "MYEO",
    text: "Shipped product as a developer before the design title caught up with the way I already worked.",
  },
  {
    year: "2022",
    title: "Teacher",
    place: "Brilliant Stars International",
    text: "Teaching since December 2022. Mentoring is the same practice: make the hard part understandable.",
  },
  {
    year: "2023",
    title: "Junior programmer",
    place: "DAT, Daiwa Institute of Research Group",
    text: "April 2023 to March 2024. Engineering inside a research-group company, still in Myanmar.",
  },
  {
    year: "2024",
    title: "UI/UX designer",
    place: "Cosmo Japan",
    text: "March 2024 to now. Decide how the product should feel, then build the interface that holds it.",
  },
];

const lines = [
  {
    quote:
      "I start with how a product should feel, then I build the interface that holds it.",
    note: "Figma in one hand. React in the other.",
  },
  {
    quote:
      "Coding is like passion. I have been learning across more than ten languages.",
    note: "Java, PHP, C#, Spring Boot, then the frontend work that became the job.",
  },
  {
    quote: "I turn complex ideas into simple, functional solutions.",
    note: "UI and UX first, then the frontend that keeps the feeling intact.",
  },
  {
    quote:
      "Curious and focused, and still home for tactical games, good food, and family.",
    note: "Between Godot experiments, microcontrollers, and a quiet page in SakutaOS.",
  },
];

const questions = [
  {
    label: "Timeline",
    ask: "How long have you been doing this?",
    answer:
      "Coding since 2016. Teaching at Brilliant Stars since December 2022. UI/UX at Cosmo Japan since March 2024.",
  },
  {
    label: "Process",
    ask: "How does a project start?",
    answer:
      "The feeling is decided in Figma first. React comes after, so the shipped interface holds the same intent.",
  },
  {
    label: "Place",
    ask: "Where do you work from?",
    answer:
      "Yangon. Myanmar and English. The desk is design and code together.",
  },
  {
    label: "Budget",
    ask: "What does a project cost?",
    answer:
      "There is no public rate card. Send the brief and I will answer with a scope.",
  },
];

const EMAIL = "tharhtetzan@gmail.com";

function Arrow() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 7h10M8.5 3.5 12 7 8.5 10.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Studio() {
  const root = useRef(null);
  const quoteBody = useRef(null);
  const answerRef = useRef(null);
  const [line, setLine] = useState(0);
  const [open, setOpen] = useState(0);
  const current = lines[line];

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const studio = root.current;
      if (!studio) return;
      let snapTween = null;
      let armed = true;
      let lastY = window.scrollY;
      let lastT = performance.now();
      let touchY = null;

      const releaseSnap = () => {
        snapTween?.kill();
        snapTween = null;
        armed = false;
        lastY = window.scrollY;
        lastT = performance.now();
      };

      const snapStudio = (top) => {
        if (!armed || snapTween?.isActive() || gsap.isTweening(window)) return;
        const y = window.scrollY + top;
        armed = false;
        snapTween = gsap.to(window, {
          scrollTo: { y, autoKill: false },
          duration: gsap.utils.clamp(0.34, 0.5, 0.28 + top / 420),
          ease: "power3.out",
          overwrite: true,
          onComplete: () => {
            snapTween = null;
            lastY = window.scrollY;
            lastT = performance.now();
          },
        });
      };

      const onScroll = () => {
        const now = performance.now();
        const y = window.scrollY;
        const dy = y - lastY;
        const dt = Math.max(16, now - lastT);
        lastY = y;
        lastT = now;
        const top = studio.getBoundingClientRect().top;

        if (snapTween?.isActive() || gsap.isTweening(window)) return;

        if (top > STUDIO_SNAP_RANGE || top < -STUDIO_SNAP_RANGE) {
          armed = true;
          return;
        }

        const speed = (Math.abs(dy) / dt) * 1000;
        if (speed > 1800) {
          armed = false;
          return;
        }

        if (!armed || dy <= 0 || top <= 4 || top > STUDIO_SNAP_RANGE) return;
        snapStudio(top);
      };

      const wheelPixels = (event) => {
        if (event.deltaMode === 1) return event.deltaY * 16;
        if (event.deltaMode === 2) return event.deltaY * window.innerHeight;
        return event.deltaY;
      };

      const onWheel = (event) => {
        if (!snapTween?.isActive()) return;
        const delta = wheelPixels(event);
        if (delta < 0 || delta > 40) {
          releaseSnap();
          return;
        }
        event.preventDefault();
      };

      const onTouchStart = (event) => {
        touchY = event.touches[0]?.clientY ?? null;
      };

      const onTouchMove = (event) => {
        const y = event.touches[0]?.clientY;
        if (y == null) return;
        const delta = touchY == null ? 0 : touchY - y;
        touchY = y;
        if (!snapTween?.isActive()) return;
        if (Math.abs(delta) > 12) releaseSnap();
        else event.preventDefault();
      };

      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("wheel", onWheel, { passive: false });
      window.addEventListener("touchstart", onTouchStart, { passive: true });
      window.addEventListener("touchmove", onTouchMove, { passive: false });

      const about = studio.querySelector("#about");
      const aboutItems = about.querySelectorAll(".about-in");
      gsap.from(aboutItems, {
        y: 36,
        autoAlpha: 0,
        duration: 0.95,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: {
          trigger: about,
          start: "top 72%",
          once: true,
        },
        onComplete: () =>
          gsap.set(aboutItems, { clearProps: "transform,opacity,visibility" }),
      });

      gsap.fromTo(
        about.querySelector(".about-card"),
        { scale: 0.86, transformOrigin: "50% 46%" },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: about,
            start: "top bottom",
            end: "top top",
            scrub: true,
          },
        },
      );

      const settle = (el) =>
        gsap.set(el, { clearProps: "transform,opacity,visibility" });

      gsap.utils.toArray(".js-rise").forEach((el) => {
        gsap.from(el, {
          y: 48,
          autoAlpha: 0,
          duration: 1.05,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
          onComplete: () => settle(el),
        });
      });

      const track = root.current?.querySelector(".about-marquee__track");
      if (track) {
        gsap.to(track, {
          xPercent: -50,
          duration: 36,
          ease: "none",
          repeat: -1,
        });
      }

      gsap.utils.toArray(".exp-card").forEach((el, index) => {
        gsap.from(el, {
          y: 72,
          autoAlpha: 0,
          duration: 0.95,
          delay: index * 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".yellow-stage",
            start: "top 78%",
            once: true,
          },
          onComplete: () => settle(el),
        });
      });

      gsap.utils.toArray(".project-panel, .career__item").forEach((el) => {
        gsap.from(el, {
          y: 64,
          autoAlpha: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 86%", once: true },
          onComplete: () => settle(el),
        });
      });

      return () => {
        snapTween?.kill();
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("wheel", onWheel);
        window.removeEventListener("touchstart", onTouchStart);
        window.removeEventListener("touchmove", onTouchMove);
      };
    },
    { scope: root },
  );

  useGSAP(
    () => {
      const el = quoteBody.current;
      if (!el || prefersReducedMotion()) return;
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: 22 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out",
          overwrite: "auto",
        },
      );
    },
    { dependencies: [line] },
  );

  useGSAP(
    () => {
      const el = answerRef.current;
      if (!el || prefersReducedMotion()) return;
      gsap.fromTo(
        el,
        { height: 0, autoAlpha: 0 },
        {
          height: "auto",
          autoAlpha: 1,
          duration: 0.45,
          ease: "power2.out",
          overwrite: "auto",
        },
      );
    },
    { dependencies: [open] },
  );

  function step(direction) {
    const el = quoteBody.current;
    const next = (line + direction + lines.length) % lines.length;
    if (!el || prefersReducedMotion()) {
      setLine(next);
      return;
    }
    gsap.to(el, {
      autoAlpha: 0,
      y: -16,
      duration: 0.28,
      ease: "power2.in",
      overwrite: "auto",
      onComplete: () => setLine(next),
    });
  }

  function toggle(index) {
    const el = answerRef.current;
    if (open === index && el && !prefersReducedMotion()) {
      gsap.to(el, {
        height: 0,
        autoAlpha: 0,
        duration: 0.28,
        ease: "power2.in",
        overwrite: "auto",
        onComplete: () => setOpen(-1),
      });
      return;
    }
    setOpen(index);
  }

  return (
    <div className="studio" ref={root}>
      <section
        id="about"
        className="about-stage pattern-bg rounded-t-2xl p-4! md:p-12!"
        aria-labelledby="about-title"
      >
        <article className="relative overflow-hidden about-card overflow-y-scroll scrollbar-none flex-col md:flex-row bg-background! p-8! pt-12! md:p-32! rounded-2xl gap-2 md:gap-8">
          <div className="z-10 w-full space-y-2">
            <h2 id="about-title" className="about-in md:text-[4dvh]!">
              I’m <em>Thar Htet Zan</em>, a <em>UI/UX designer</em> and frontend
              engineer, with <em>a decade</em> of making interfaces
              that are as practical as they are smart.
            </h2>
            <p className="about-in">
              I started in computer science at Yangon University, then moved
              from Java and PHP into the interface.
            </p>
            <p className="about-in text-white/30">
              Figma decides the screen. React is where it ships.
            </p>
            <div className="about-stats flex-col md:flex-row my-4 md:my-12 backdrop-blur-sm">
              <article className="about-stat about-in">
                <span className="corners" aria-hidden="true" />
                <strong>10+</strong>
                <div>
                  <b>Years of practice</b>
                  <p>
                    A decade of interfaces, from Yangon University in 2016 to
                    the desk now.
                  </p>
                </div>
              </article>
              <article className="about-stat about-in">
                <span className="corners" aria-hidden="true" />
                <strong>{work.length}</strong>
                <div>
                  <b>Projects made</b>
                  <p>
                    Selected builds, from SakutaOS and Shika Typo back to
                    Artify.
                  </p>
                </div>
              </article>
            </div>
          </div>

          <div className="about-in relative z-10 w-full md:w-[45%] h-full rounded-md border-4 border-black ring-4 ring-transparent outline-4 outline-amber-300">
            <RippleDistortion
              src={profile}
              brushSize={120}
              strength={0.1}
              swirl={1}
              rings={4}
              grayscale={true}
              spread={5}
              fade={3}
              spacing={15}
              dispersion={0.5}
              glint={0}
              tint="#a855f7"
              tintAmount={0.05}
              highlightColor="#ffffff"
              trigger="hover"
              clickStrength={2}
              quality="low"
              enabled
            />
            <div className="absolute -top-20 -right-20 flex justify-center items-center">
              <CircularText
                text="Developer*Designer*"
                onHover="speedUp"
                direction="clockwise"
                spinDuration={20}
                size={160}
                fontSize={24}
                draggable
                hoverTilt={20}
                className="custom-class"
                tilt={0}
                fontWeight={900}
                letterSpacing={0}
                startAngle={0}
                repeat={1}
                fill
                ring={false}
              />
            </div>
          </div>

          <div className="about-in absolute w-full h-full inset-0 overflow-hidden">
            <div className="absolute bottom-0 md:bottom-[-50%] w-full">
              <TextLoop
                text="Thar Htet Zan ✦ SakutaTHZ"
                shape="wave"
                speed={90}
                direction="forward"
                separator="✦"
                curviness={50}
                tilt={15}
                fontSize={32}
                fontWeight={800}
                letterSpacing={2}
                uppercase
                ribbon
                ribbonColor="#ffd84d"
                ribbonWidth={75}
                edgeFade={0}
                cross={false}
                crossAngle={25}
                draggable
                scrollBoost={0}
                outline={false}
                pauseOnHover
                outlineWidth={1.5}
                color="#000000"
              />
            </div>
          </div>
        </article>
      </section>

      <section
        id="expertise"
        className="yellow-stage"
        aria-labelledby="expertise-title"
      >
        <p className="yellow-stage__mark js-rise" id="expertise-title">
          Expertise
        </p>
        <p className="yellow-stage__lead js-rise">
          A blend of interface design, frontend engineering, and teaching.
        </p>
        <div className="card-rail">
          {expertise.map((item, index) => (
            <article
              key={item.title}
              className="exp-card"
              style={{ "--i": index + 1, "--tilt": item.tilt }}
            >
              <div>
                <p className="exp-card__pill">{item.pill}</p>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
              <div className="exp-card__art" aria-hidden="true" />
            </article>
          ))}
        </div>
        <p className="rail-hint">Drag sideways</p>
      </section>

      <section
        id="projects"
        className="project-stack"
        aria-labelledby="projects-title"
      >
        <h2 id="projects-title" className="sr-only">
          Selected projects
        </h2>
        {work.map((item, index) => (
          <article key={item.title} className="project-panel">
            <div>
              <div className="project-panel__top">
                <h3>
                  {item.title}
                  <span>({String(index + 1).padStart(2, "0")})</span>
                </h3>
                <a
                  className="view-pill"
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                >
                  View
                  <i aria-hidden="true">
                    <Arrow />
                  </i>
                </a>
              </div>
              <p className="project-panel__copy">{item.text}</p>
              <div className="project-tags">
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
                <span>{item.year}</span>
              </div>
            </div>
            <div
              className="poster"
              style={{ background: item.wash, color: item.ink }}
            >
              <strong>{item.title}</strong>
            </div>
          </article>
        ))}
      </section>

      <section
        id="timeline"
        className="career"
        aria-labelledby="timeline-title"
      >
        <div className="career__head js-rise">
          <p className="words__label">Timeline</p>
          <h2 id="timeline-title">From Yangon University to Cosmo Japan</h2>
          <p>
            A decade of code, a classroom in Yangon, and a design desk that
            still starts in Figma and ends in React.
          </p>
          <dl>
            <div>
              <dt>Since</dt>
              <dd>2016</dd>
            </div>
            <div>
              <dt>Now</dt>
              <dd>UI/UX</dd>
            </div>
            <div>
              <dt>Base</dt>
              <dd>YGN</dd>
            </div>
          </dl>
        </div>
        <ol className="career__list">
          {chapters.map((chapter) => (
            <li
              key={`${chapter.year}-${chapter.title}`}
              className="career__item"
            >
              <p>{chapter.year}</p>
              <h3>{chapter.title}</h3>
              <p className="career__place">{chapter.place}</p>
              <p>{chapter.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="words" className="words" aria-labelledby="words-title">
        <p className="words__label js-rise" id="words-title">
          In my own words
        </p>
        <div className="words__row">
          <figure>
            <div ref={quoteBody}>
              <blockquote>“{current.quote}”</blockquote>
              <figcaption>{current.note}</figcaption>
            </div>
            <div className="words__nav">
              <button
                type="button"
                aria-label="Previous line"
                onClick={() => step(-1)}
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Next line"
                onClick={() => step(1)}
              >
                →
              </button>
            </div>
          </figure>
          <p className="words__mark" aria-hidden="true">
            ”
          </p>
        </div>
      </section>

      <section
        id="questions"
        className="faq-frame"
        aria-labelledby="questions-title"
      >
        <div className="faq-side" aria-hidden="true" />
        <div className="faq">
          <h3 id="questions-title" className="js-rise">
            Questions?
          </h3>
          <p className="js-rise">
            A few answers about the work, the place, and how a project starts.
          </p>
          {questions.map((item, index) => {
            const expanded = open === index;
            return (
              <div key={item.label}>
                <button
                  type="button"
                  className="faq__item"
                  aria-expanded={expanded}
                  onClick={() => toggle(index)}
                >
                  <strong>{item.label}</strong>
                  <span>{item.ask}</span>
                  <i aria-hidden="true">{expanded ? "–" : "+"}</i>
                </button>
                {expanded && (
                  <p className="faq__answer" ref={answerRef}>
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section
        id="contact"
        className="contact-close"
        aria-labelledby="contact-title"
      >
        <p className="contact-close__ready js-rise">Ready to work?</p>
        <h2 id="contact-title" className="js-rise">
          Contact
          <a href={`mailto:${EMAIL}`}>
            Write
            <i aria-hidden="true">
              <Arrow />
            </i>
          </a>
          me
        </h2>
        <p className="contact-mail">
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </p>
        <div className="contact-links">
          <a
            href="https://github.com/SakutaTHZ"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/thar-htet-zan-a15b39198"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a href="mailto:thzarts@gmail.com">Studio mail</a>
        </div>
      </section>
    </div>
  );
}
