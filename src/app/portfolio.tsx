"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import Image from "next/image";
import { content, profile, projects } from "./portfolio-data";
import { SlideViewer, type Deck } from "./slide-viewer";

type Lang = "ja" | "en";

function localizedUrl(url: string, lang: Lang) {
  return url === "https://ai.onestruction.com/leaderboard/ja/" && lang === "en"
    ? "https://ai.onestruction.com/leaderboard/en/"
    : url;
}


// All motion is derived from scroll position, never elapsed time.
const scrollPhase = (progress: number, start: number, end: number) => {
  const x = Math.max(0, Math.min(1, (progress - start) / (end - start)));
  return x * x * (3 - 2 * x);
};

function CinematicHero({ lang }: { lang: Lang }) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const header = section.previousElementSibling;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let headerHeight = 0;

    const syncHeader = () => {
      headerHeight = header?.getBoundingClientRect().height ?? 0;
      section.style.setProperty("--header-height", headerHeight + "px");
    };

    const paint = () => {
      frame = 0;
      const range = Math.max(1, section.offsetHeight - stage.offsetHeight);
      const p = motionPreference.matches ? 0 : Math.max(0, Math.min(1, (headerHeight - section.getBoundingClientRect().top) / range));

      // Image moves first; each text layer follows its own scroll interval.
      const image = scrollPhase(p, 0, 0.78);
      const japanese = scrollPhase(p, 0.16, 0.61);
      const english = scrollPhase(p, 0.34, 0.83);
      const affiliation = scrollPhase(p, 0.52, 0.88);
      const fade = scrollPhase(p, 0.81, 1);
      const endShade = scrollPhase(p, 0.76, 1);

      stage.style.setProperty("--photo-scale", String(1 + image * 0.43));
      stage.style.setProperty("--photo-x", (-image * 4).toFixed(3) + "vw");
      stage.style.setProperty("--photo-y", (image * 6).toFixed(3) + "svh");
      stage.style.setProperty("--jp-y", (-japanese * 29).toFixed(3) + "svh");
      stage.style.setProperty("--en-y", (-english * 27).toFixed(3) + "svh");
      stage.style.setProperty("--meta-y", (-affiliation * 24).toFixed(3) + "svh");
      stage.style.setProperty("--title-opacity", String(1 - fade * 0.96));
      stage.style.setProperty("--end-shade", String(endShade * 0.48));
      stage.style.setProperty("--scroll-opacity", String(1 - scrollPhase(p, 0.02, 0.24)));
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const resize = () => {
      syncHeader();
      schedule();
    };
    resize();
    const observer = new ResizeObserver(resize);
    if (header) observer.observe(header);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", resize, { passive: true });
    motionPreference.addEventListener("change", schedule);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", resize);
      motionPreference.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative h-[195svh] scroll-mt-20 bg-[#171512] motion-reduce:h-auto"
    >
      <div
        ref={stageRef}
        className="sticky top-[var(--header-height,72px)] isolate overflow-hidden text-white motion-reduce:relative motion-reduce:top-0"
        style={{
          height: "calc(100svh - var(--header-height, 72px))",
        }}
      >
        <div
          className="absolute inset-0 origin-[65%_48%] will-change-transform motion-reduce:will-change-auto"
          style={{ transform: "translate3d(var(--photo-x, 0vw), var(--photo-y, 0svh), 0) scale(var(--photo-scale, 1))" }}
        >
          <Image
            src="/profile.jpg"
            alt={lang === "ja" ? "夕暮れの海を眺める松岡功樹" : "Koki Matsuoka looking out over the sea at sunset"}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[52%_45%] sm:object-[50%_45%]"
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: "linear-gradient(0deg, rgba(12,11,10,.92) 0%, rgba(12,11,10,.54) 28%, rgba(12,11,10,.14) 68%, rgba(12,11,10,.07) 100%)" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#171512]"
          style={{ opacity: "var(--end-shade, 0)" }}
        />
        <div
          className="absolute inset-x-[6%] bottom-[12%] z-10 sm:inset-x-[7%] sm:bottom-[12%]"
          style={{ opacity: "var(--title-opacity, 1)" }}
        >
          <h1 className="font-normal">
            <span
              className="mb-3 block text-[clamp(1.4rem,3.1vw,3.7rem)] leading-tight font-medium tracking-[0.19em] sm:mb-5"
              style={{ transform: "translate3d(0,var(--jp-y, 0svh),0)", textShadow: "0 2px 22px rgba(0,0,0,.35)" }}
            >
              {profile.nameJapanese}
            </span>
            <span
              className="block max-w-full text-[clamp(3.2rem,13vw,5.4rem)] leading-[0.9] tracking-[-0.065em] sm:text-[clamp(3.5rem,9.6vw,10rem)]"
              style={{ fontFamily: 'Georgia, "Times New Roman", serif', transform: "translate3d(0,var(--en-y, 0svh),0)", textShadow: "0 3px 24px rgba(0,0,0,.3)" }}
            >
              {profile.nameRomanized}
            </span>
          </h1>
          <p
            className="mt-5 text-[clamp(.9rem,1.35vw,1.35rem)] leading-relaxed font-medium tracking-[0.035em] text-white/90 sm:mt-7"
            style={{ transform: "translate3d(0,var(--meta-y, 0svh),0)" }}
          >
            {profile.university} · Japan
          </p>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[6%] bottom-[3.5%] z-20 flex items-center gap-3 text-xs font-medium tracking-[0.16em] text-white/85 motion-reduce:hidden sm:right-[7%]"
          style={{ opacity: "var(--scroll-opacity, 1)" }}
        >
          SCROLL <span className="inline-block text-lg leading-none">↓</span>
        </div>
      </div>
    </section>
  );
}

// Content reveals are driven by viewport position, not a timer.
function usePortfolioScrollReveals(lang: Lang) {
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-scroll-reveal]"));
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const last = new WeakMap<HTMLElement, number>();
    let frame = 0;

    const clear = (element: HTMLElement) => {
      element.style.removeProperty("transform");
      element.style.removeProperty("opacity");
      element.style.removeProperty("clip-path");
      last.delete(element);
    };

    const paint = () => {
      frame = 0;
      if (preference.matches) {
        targets.forEach(clear);
        return;
      }
      const vh = window.innerHeight;
      const mobile = window.innerWidth < 640;
      const remaining = document.documentElement.scrollHeight - window.scrollY - vh;
      const end = 1 - scrollPhase(remaining, 0, 190);
      // Read positions before updating composited properties.
      const measurements = targets.map((element, index) => {
        const kind = element.dataset.scrollReveal;
        const rect = element.getBoundingClientRect();
        const stagger = kind === "heading" || kind === "photo" || mobile ? 0 : (index % 3) * 25;
        const distance = Math.min(vh * (kind === "photo" ? 0.38 : 0.32), kind === "photo" ? 320 : 275);
        const byPosition = Math.max(0, Math.min(1, (vh - rect.top - stagger) / Math.max(1, distance)));
        const visible = rect.top < vh && rect.bottom > 0;
        const focused = element.contains(document.activeElement);
        const progress = focused ? 1 : Math.max(byPosition, visible ? end : 0);
        return { element, kind, index, amount: Math.round(scrollPhase(progress, 0, 1) * 1000) / 1000 };
      });
      for (const { element, kind, index, amount } of measurements) {
        if (last.get(element) === amount) continue;
        last.set(element, amount);
        if (kind === "photo") {
          element.style.clipPath = amount === 1 ? "none" : "inset(0 " + ((1 - amount) * 100).toFixed(1) + "% 0 0)";
          element.style.opacity = String(0.35 + amount * 0.65);
          continue;
        }
        const direction = kind === "heading" || mobile || index % 2 === 0 ? -1 : 1;
        const travel = mobile ? 30 : kind === "heading" ? 88 : 64;
        element.style.transform = amount === 1 ? "none" : "translate3d(" + (direction * travel * (1 - amount)).toFixed(2) + "px, 0, 0)";
        element.style.opacity = String(0.15 + amount * 0.85);
      }
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    document.addEventListener("focusin", schedule);
    preference.addEventListener("change", schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("focusin", schedule);
      preference.removeEventListener("change", schedule);
      targets.forEach(clear);
    };
  }, [lang]);
}

export default function Portfolio({ initialLang = "ja" }: { initialLang?: Lang }) {
  const [lang, setLanguage] = useState<Lang>(initialLang);
  useEffect(() => {
    const sync = () => {
      const next = /^\/en(?:\/|$)/.test(window.location.pathname) ? "en" : "ja";
      setLanguage(next);
      document.documentElement.lang = next;
    };
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  const setLang = (next: Lang) => {
    if (next === lang) return;
    window.history.pushState(null, "", (next === "en" ? "/en/" : "/") + window.location.search + window.location.hash);
    setLanguage(next);
    document.documentElement.lang = next;
  };
  usePortfolioScrollReveals(lang);
  const t = content[lang];
  const currentYear = new Date().getFullYear();

  return (
    <main className="min-h-screen bg-white text-black">
      <header className="sticky top-0 z-50 border-b border-black/10 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#top" className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center border border-black bg-gray-100 text-sm font-black text-black">
              K
            </div>
            <div>
              <p className="text-sm font-bold text-black">{profile.name}</p>
              <p className="text-xs text-black">Portfolio</p>
            </div>
          </a>

          <nav className="hidden items-center gap-5 lg:flex">
            {t.nav.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium text-black underline-offset-4 transition hover:underline"
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1 border border-black bg-white p-1">
            <button
              type="button"
              onClick={() => setLang("ja")}
              aria-pressed={lang === "ja"}
              className={`px-3 py-1.5 text-xs font-bold text-black transition ${
                lang === "ja" ? "bg-gray-200" : "bg-white"
              }`}
            >
              JP
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={`px-3 py-1.5 text-xs font-bold text-black transition ${
                lang === "en" ? "bg-gray-200" : "bg-white"
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </header>

      <CinematicHero lang={lang} />

      <Section id="about" title={t.aboutTitle} tone="gray">
        <div className="grid gap-6">
          <LargeCard>
            <p className="text-sm font-black uppercase tracking-[0.25em] text-black">
              Profile
            </p>
            <h2 className="mt-4 text-3xl font-black text-black">
              {profile.name}
            </h2>
            <div className="mt-4 border-y border-black/15 py-3">
              <p className="font-bold text-black">{t.education.school}</p>
              <p className="mt-1 text-sm leading-6 text-black">{t.education.degree}</p>
              <p className="mt-1 text-sm leading-6 text-black">
                {t.education.period} <span aria-hidden="true">·</span> {t.education.location}
              </p>
            </div>
            <p className="mt-5 leading-8 text-black">{t.aboutText}</p>
          </LargeCard>


        </div>
      </Section>

      <Section id="experience" title={t.experienceTitle} tone="gray">
        <div className="grid gap-5 lg:grid-cols-2">
          {t.experiences.map((item) => (
            <ExperienceCard key={item.role} item={item} lang={lang} />
          ))}
        </div>
      </Section>

      <Section id="awards" title={t.awardsTitle} tone="gray">
        <div className="grid gap-5 lg:grid-cols-3">
          {t.awards.map((award) => (
            <LargeCard key={award.title}>
              {award.period && <p className="text-sm font-black text-black">{award.period}</p>}
              <h3 className="mt-3 text-2xl font-black text-black">
                {award.title}
              </h3>
              <p className="mt-4 leading-8 text-black">{award.body}</p>
              {"url" in award && award.url && (
                <a href={award.url} target="_blank" rel="noreferrer"
                  className="mt-3 inline-block font-bold text-blue-950 underline underline-offset-4">
                  {lang === "ja" ? "JPHACKS公式のInnovator認定結果 ↗" : "Official JPHACKS Innovator results ↗"}
                </a>
              )}
            </LargeCard>
          ))}
        </div>
      </Section>

      <Section id="projects" title={lang === "ja" ? "公開プロジェクト" : "Public Projects"} tone="white">
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.name}
              data-scroll-reveal="card"
              className="border border-black border-t-4 border-t-blue-950 bg-white p-6 transition-colors hover:bg-gray-100"
            >
              <h3 className="text-2xl font-black">{project.name}</h3>
              {"video" in project && (
                <video
                  key={project.video[lang].src}
                  aria-label={project.video[lang].label}
                  className="mt-5 aspect-video w-full bg-black"
                  controls
                  playsInline
                  preload="none"
                  poster={`/project-media/${project.video[lang].poster}`}
                >
                  <source src={`/project-media/${project.video[lang].src}`} type="video/mp4" />
                </video>
              )}
              {"slideDeck" in project && (
                <SlideViewer deck={project.slideDeck} title={project.name} lang={lang} />
              )}
              {"slidesPdf" in project && (
                <a href={project.slidesPdf[lang]} className="mt-2 inline-block text-sm font-bold underline">
                  {lang === "ja" ? "発表資料のPDF" : "Presentation PDF"}
                </a>
              )}
              <ul className="mt-5 space-y-3 text-black">
                {(lang === "ja" ? project.ja : project.en).map((point) => (
                  <li key={point} className="flex gap-3 leading-7">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-black" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-blue-950 bg-blue-950/10 px-3 py-1 text-xs font-bold text-black"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              {"photos" in project && <ProjectPhotos files={project.photos} lang={lang} />}
              {"publicUrl" in project && (
                <a href={localizedUrl(project.publicUrl, lang)} target="_blank" rel="noopener noreferrer"
                  className="mt-6 mr-3 inline-block border border-black bg-white px-4 py-2 text-sm font-black hover:bg-gray-200">
                  {project.publicLabel[lang]} ↗
                </a>
              )}
              {"relatedLinks" in project && (
                <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                  {project.relatedLinks.map(({ url, label }) => (
                    <li key={url}>
                      <a href={localizedUrl(url, lang)} target="_blank" rel="noopener noreferrer"
                        className="text-sm font-bold text-blue-950 underline underline-offset-4">
                        {label[lang]} ↗
                      </a>
                    </li>
                  ))}
                </ul>
              )}
              {"url" in project && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-block border border-black bg-white px-4 py-2 text-sm font-black text-black transition hover:bg-gray-200"
                >
                  {lang === "ja" ? "リポジトリを見る ↗" : "View repository ↗"}
                </a>
              )}
            </article>
          ))}
        </div>
      </Section>
      <Section id="international" title={t.internationalTitle} tone="white">
        <Timeline>
          {t.international.map((item) => (
            <TimelineItem key={item.title}>
              <p className="text-sm font-black text-black">{item.period}</p>
              <h3 className="mt-2 text-2xl font-black text-black">
                {item.title}
              </h3>
              <p className="mt-1 font-medium text-black">{item.org}</p>

              {"role" in item && item.role && (
                <p className="mt-2 text-sm font-bold text-blue-950">{item.role}</p>
              )}
              {"metrics" in item && item.metrics && item.title === "Asian Undergraduate Symposium" && (
                <div className="mt-5 grid w-full max-w-[500px] grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-stretch gap-3">
                  <dl className="grid min-w-0 grid-rows-3 gap-2 sm:gap-3">
                    {item.metrics.map(([value, label]) => (
                      <div key={label} className="flex min-w-0 flex-col-reverse justify-center gap-1 border border-black/20 bg-gray-100 p-2 sm:p-3">
                        <dt className="text-xs leading-snug text-black sm:text-sm">{label}</dt>
                        <dd className="text-base font-black leading-tight text-blue-950 sm:text-xl">{value}</dd>
                      </div>
                    ))}
                  </dl>
                  <a href="/project-media/aus-presentation.jpg" target="_blank" rel="noreferrer" data-scroll-reveal="photo" className="block self-center border border-black/15 bg-white">
                    <Image
                      src="/project-media/aus-presentation.jpg"
                      alt={photoLabels["aus-presentation.jpg"][lang === "ja" ? 0 : 1]}
                      width={960}
                      height={1280}
                      sizes="(max-width: 600px) 42vw, 250px"
                      className="h-auto w-full"
                    />
                  </a>
                </div>
              )}
              {"metrics" in item && item.metrics && item.title !== "Asian Undergraduate Symposium" && (
                <dl className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
                  {item.metrics.map(([value, label]) => (
                    <div key={label} className="flex flex-col-reverse gap-1 border border-black/20 bg-gray-100 p-3 sm:p-4">
                      <dt className="text-sm text-black">{label}</dt>
                      <dd className="text-xl font-black text-blue-950 sm:text-2xl">{value}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <ul className="mt-5 space-y-3 text-black">
                {item.points.map((point) => (
                  <li key={point} className="flex gap-3 leading-7 text-black">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-black" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              {"photos" in item && item.photos && item.title !== "Asian Undergraduate Symposium" && <ProjectPhotos files={item.photos} lang={lang} />}
              {"siteUrl" in item && item.siteUrl && (
                <a href={item.siteUrl} target="_blank" rel="noreferrer"
                  className="mt-5 mr-4 inline-block text-sm font-bold text-blue-950 underline underline-offset-4">
                  {lang === "ja" ? "Loop2Lifeのサイトを見る ↗" : "Visit the Loop2Life website ↗"}
                </a>
              )}
              {"learningUrl" in item && item.learningUrl && (
                <a href={item.learningUrl} target="_blank" rel="noreferrer"
                  className="mt-5 mr-4 inline-block text-sm font-bold text-blue-950 underline underline-offset-4">
                  {lang === "ja" ? "Eco Activity Boxの教材を見る ↗" : "Explore Eco Activity Box materials ↗"}
                </a>
              )}
              {"repoUrl" in item && item.repoUrl && (
                <a href={item.repoUrl} target="_blank" rel="noreferrer"
                  className="mt-5 inline-block text-sm font-bold text-blue-950 underline underline-offset-4">
                  {lang === "ja" ? "リポジトリを見る ↗" : "View repository ↗"}
                </a>
              )}
            </TimelineItem>
          ))}
        </Timeline>
      </Section>

      <Section id="activities" title={t.activitiesTitle} tone="gray">
        <div className="grid gap-5 md:grid-cols-2">
          {t.activities.map((activity) => (
            <LargeCard key={activity.title}>
              <p className="text-sm font-black text-black">{activity.period}</p>
              <h3 className="mt-3 text-2xl font-black text-black">
                {activity.title}
              </h3>
              <p className="mt-4 leading-8 text-black">{activity.body}</p>
            </LargeCard>
          ))}
        </div>
      </Section>

      <Section id="skills" title={t.skillsTitle} tone="white">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {t.skillGroups.map((group) => (
            <LargeCard key={group.name}>
              <h3 className="text-xl font-black text-black">{group.name}</h3>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="border border-blue-950 bg-blue-950/10 px-3 py-1 text-xs font-bold text-black"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </LargeCard>
          ))}
        </div>
      </Section>

      <section id="contact" className="overflow-x-clip border-t border-black/10 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-20">
          <div data-scroll-reveal="heading" className="border-2 border-blue-950 bg-blue-950/10 p-8 md:p-12">
            <div className="max-w-3xl">
              <p className="text-sm font-black uppercase tracking-[0.25em] text-black">
                Contact
              </p>
              <h2 className="mt-4 text-4xl font-black text-black md:text-5xl">
                {t.contactTitle}
              </h2>
              <p className="mt-5 leading-8 text-black">{t.contactLead}</p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="border border-black bg-white px-6 py-3 text-center text-sm font-black text-black transition hover:bg-gray-200"
              >
                {t.githubLabel}
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="border border-black bg-white px-6 py-3 text-center text-sm font-black text-black transition hover:bg-gray-200"
              >
                {t.linkedinLabel}
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-black/10 bg-white px-5 py-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 text-sm font-medium text-black md:flex-row">
          <p>
            © {currentYear} {profile.name}. All rights reserved.
          </p>
          <p>Built with Next.js, Tailwind CSS, and Vercel.</p>
        </div>
      </footer>
    </main>
  );
}

function Section({
  id,
  title,
  tone,
  children,
}: {
  id: string;
  title: string;
  tone: "white" | "gray";
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={`overflow-x-clip border-b border-black/10 ${
        tone === "gray" ? "bg-gray-100" : "bg-white"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 py-20">
        <div data-scroll-reveal="heading" className="mb-10 max-w-3xl border-l-4 border-blue-950 pl-5">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-black">
            {id}
          </p>
          <h2 className="mt-4 text-4xl font-black text-black md:text-5xl">
            {title}
          </h2>
        </div>

        {children}
      </div>
    </section>
  );
}

function LargeCard({ children }: { children: ReactNode }) {
  return (
    <div data-scroll-reveal="card" className="border border-black border-t-4 border-t-blue-950 bg-white p-6 transition-colors hover:bg-blue-950/5">
      {children}
    </div>
  );
}

const photoLabels: Record<string, [string, string]> = {
  "nuocw-homepage.png": ["名古屋大学OpenCourseWare「名大の授業」のトップページ", "Nagoya University OpenCourseWare homepage"],
  "construction-ai-leaderboard.png": ["Construction AI Leaderboardのトップページ", "Construction AI Leaderboard homepage"],
  "mpc-results.png": ["制御方式ごとのp95待ち時間の比較図", "Comparison of p95 waiting times by controller"],
  "nigeyo-stage.jpg": ["JPHACKSでのnigeyoの発表", "nigeyo presentation at JPHACKS"],
  "nigeyo-award.jpg": ["JPHACKSのTKC賞授賞式", "TKC award ceremony at JPHACKS"],
  "hayo-team.jpg": ["THE HACK東海予選でのHayoチーム", "Hayo team at THE HACK Tokai qualifier"],
  "hayo-award.jpg": ["THE HACK東海ブロック第4位の賞状", "Fourth-place certificate from THE HACK Tokai"],
  "loop2life-workshop.jpg": ["プラスチックを使った体験活動", "Hands-on activity with reused plastic"],
  "loop2life-classroom.jpg": ["ラオスの学校でのLoop2Life授業", "Loop2Life session at a school in Laos"],
  "loop2life-waste-sorting-talk.jpg": ["ごみの分別と減量についての発表", "Presentation on waste sorting and reduction"],
  "loop2life-audience.jpg": ["環境教育の発表を聞く生徒たち", "Students listening to the environmental education presentation"],
  "loop2life-ecobrick-guide.jpg": ["エコブリックの作り方を説明した教材", "Learning material showing how to make an ecobrick"],
  "nus-welcome-2026.jpg": ["2026年のNUS学生受け入れ時の集合写真", "Group photo from the 2026 NUS student visit"],
  "nus-welcome-2025.jpg": ["2025年に名古屋大学でNUSの学生を迎えた際の集合写真", "Group photo welcoming NUS students to Nagoya University in 2025"],
  "loop2life-kit.jpg": ["ワークショップの教材キット", "Workshop materials kit"],
  "aus-presentation.jpg": ["AUSでのプロジェクト発表", "Project presentation at the Asian Undergraduate Symposium"],
  "line-yahoo.jpg": ["LINEヤフーのオフィスにて", "At the LY Corporation office"],
};

const photoCaptions: Partial<Record<string, string>> = {
  "nus-welcome-2025.jpg": "2025",
  "nus-welcome-2026.jpg": "2026",
};

function ProjectPhotos({ files, lang }: { files: readonly string[]; lang: Lang }) {
  const largeGallery = files.length > 3;

  return (
    <div className={`mt-5 grid items-start gap-3 ${files.length > 1 ? "grid-cols-2" : ""} ${largeGallery ? "md:grid-cols-3" : ""}`}>
      {files.map((file) => {
        const src = `/project-media/${file}`;
        const alt = photoLabels[file][lang === "ja" ? 0 : 1];
        return (
          <a key={file} data-scroll-reveal="photo" href={src} target="_blank" rel="noreferrer" className="block border border-black/15 bg-white">
            <Image src={src} alt={alt} width={1200} height={800}
              sizes={largeGallery
                ? "(max-width: 767px) 42vw, (max-width: 1280px) 30vw, 380px"
                : files.length > 1 ? "(max-width: 767px) 42vw, 560px" : "(max-width: 767px) 90vw, 1100px"}
              className={largeGallery ? "aspect-[4/3] w-full bg-gray-100 object-contain" : "h-auto w-full"} />
            {photoCaptions[file] && (
              <span className="block border-t border-black/15 px-3 py-2 text-sm font-bold">
                {photoCaptions[file]}
              </span>
            )}
          </a>
        );
      })}
    </div>
  );
}

function ExperienceCard({
  item,
  lang,
}: {
  item: {
    role: string;
    org: string;
    period: string;
    points: string[];
    tags: string[];
    repoUrl?: string;
    siteUrl?: string;
    slideDeck?: Deck;
    photo?: string;
    photos?: string[];
    achievements?: string[];
    links?: { url: string; label: string }[];
  };
  lang: Lang;
}) {
  return (
    <article data-scroll-reveal="card" className="border border-black border-t-4 border-t-blue-950 bg-white p-6 transition-colors hover:bg-blue-950/5">
      <p className="text-sm font-black text-black">{item.period}</p>
      <h3 className="mt-3 text-2xl font-black text-black">{item.role}</h3>
      <p className="mt-2 font-medium text-black">{item.org}</p>
      {item.repoUrl && <a href={item.repoUrl} target="_blank" rel="noreferrer" className="mt-3 inline-block font-bold underline">Source and results →</a>}
      {item.siteUrl && (
        <a href={item.siteUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block font-bold underline">
          {lang === "ja" ? "NUOCW公式サイトを見る ↗" : "Visit NUOCW ↗"}
        </a>
      )}

      <ul className="mt-5 space-y-3 text-black">
        {item.points.map((point) => (
          <li key={point} className="flex gap-3 leading-7 text-black">
            <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-black" />
            <span>{point}</span>
          </li>
        ))}
      </ul>

      {item.achievements && (
        <div className="mt-5">
          <h4 className="font-bold">{lang === "ja" ? "主な実績" : "Achievements"}</h4>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {item.achievements.map((result) => <li key={result}>{result}</li>)}
          </ul>
        </div>
      )}
      {item.links && (
        <ul className="mt-5 flex flex-wrap gap-3">
          {item.links.map(({ url, label }) => (
            <li key={url}>
              <a href={localizedUrl(url, lang)} target="_blank" rel="noreferrer"
                className="font-bold text-blue-950 underline underline-offset-4">
                {label} ↗
              </a>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-5 flex flex-wrap gap-2">
        {item.tags.map((tag) => (
          <span
            key={tag}
            className="border border-blue-950 bg-blue-950/10 px-3 py-1 text-xs font-bold text-black"
          >
            {tag}
          </span>
        ))}
      </div>
      {item.slideDeck && (
        <SlideViewer deck={item.slideDeck} title={item.role} lang={lang} />
      )}
      {item.photos && <ProjectPhotos files={item.photos} lang={lang} />}
      {item.photo && <ProjectPhotos files={[item.photo]} lang={lang} />}
    </article>
  );
}

function Timeline({ children }: { children: ReactNode }) {
  return (
    <div className="relative">
      <div className="absolute left-4 top-0 hidden h-full w-px bg-black md:block" />
      <div className="space-y-5">{children}</div>
    </div>
  );
}

function TimelineItem({ children }: { children: ReactNode }) {
  return (
    <div className="relative md:pl-12">
      <div className="absolute left-[10px] top-7 hidden h-3 w-3 bg-black md:block" />
      <div data-scroll-reveal="card" className="border border-black bg-white p-6">{children}</div>
    </div>
  );
}
