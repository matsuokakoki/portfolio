"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import Image from "next/image";
import { content, profile, projects } from "./portfolio-data";
import { SlideViewer, type Deck } from "./slide-viewer";

type Lang = "ja" | "en";

export default function Home() {
  const [lang, setLang] = useState<Lang>("ja");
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

      <section
        id="top"
        className="border-b border-black/10 bg-[radial-gradient(circle_at_top_right,rgba(23,37,84,0.18),transparent_34%),linear-gradient(to_bottom,#ffffff,#f3f4f6)]"
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:py-24 lg:grid-cols-[360px_1fr] lg:items-center">
          <aside className="border-2 border-blue-950 bg-gray-100 p-3">
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-blue-950 bg-gray-200">
              <Image
                src="/profile.jpg"
                alt={profile.name}
                fill
                sizes="(max-width: 1023px) calc(100vw - 3.5rem), 332px"
                priority
                className="object-cover"
              />
            </div>

            <div className="border-x border-b border-black bg-white p-4">
              <p className="text-xl font-black text-black">{profile.name}</p>
              <p className="mt-1 text-sm font-medium text-black">
                {profile.university}, Japan
              </p>
              <p className="mt-4 text-sm font-bold text-black">{t.location}</p>
            </div>
          </aside>

          <div>
            <div className="mb-6 inline-block border border-blue-950 bg-blue-950/10 px-4 py-2 text-sm font-bold text-black">
              {t.badge}
            </div>

            <h1 className="max-w-5xl text-5xl font-black leading-tight tracking-tight text-black md:text-7xl">
              {t.heroTitle}
            </h1>

            <p className="mt-6 max-w-3xl text-base leading-8 text-black md:text-lg">
              {t.heroLead}
            </p>

            {/* <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#experience"
                className="border border-blue-950 bg-blue-950/10 px-6 py-3 text-center text-sm font-black text-black transition hover:bg-blue-950/20"
              >
                {t.primaryCta}
              </a>
              <a
                href="#contact"
                className="border border-black bg-white px-6 py-3 text-center text-sm font-black text-black transition hover:bg-gray-100"
              >
                {t.secondaryCta}
              </a>
            </div> */}

            <div className="mt-9 grid gap-3 text-sm sm:grid-cols-2">
              <InfoCard label="English" value="TOEFL iBT 93 / TOEIC L&R 935" />
              <InfoCard label="Status" value={t.status} />
            </div>
          </div>
        </div>
      </section>

      <Section id="about" title={t.aboutTitle} tone="gray">
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <LargeCard>
            <p className="text-sm font-black uppercase tracking-[0.25em] text-black">
              Profile
            </p>
            <h2 className="mt-4 text-3xl font-black text-black">
              {profile.name}
            </h2>
            <p className="mt-2 text-black">{profile.university}, Japan</p>
            <p className="mt-5 leading-8 text-black">{t.aboutText}</p>
          </LargeCard>

          <div className="grid gap-4 sm:grid-cols-2">
            {t.features.map((feature) => (
              <FeatureCard key={feature.num} {...feature} />
            ))}
          </div>
        </div>
      </Section>

      <Section id="education" title={t.educationTitle} tone="white">
        <LargeCard>
          <div className="flex flex-col justify-between gap-6 md:flex-row">
            <div>
              <p className="text-sm font-black text-black">{t.education.period}</p>
              <h3 className="mt-3 text-3xl font-black text-black">
                {t.education.school}
              </h3>
              <p className="mt-3 text-lg font-medium text-black">
                {t.education.degree}
              </p>
            </div>

            <div className="border border-black bg-gray-100 p-5 md:min-w-56">
              <p className="text-xs font-black uppercase tracking-[0.25em] text-black">
                Location
              </p>
              <p className="mt-2 font-bold text-black">
                {t.education.location}
              </p>
            </div>
          </div>
        </LargeCard>
      </Section>

      <Section id="experience" title={t.experienceTitle} tone="gray">
        <div className="grid gap-5 lg:grid-cols-2">
          {t.experiences.map((item) => (
            <ExperienceCard key={item.role} item={item} lang={lang} />
          ))}
        </div>
      </Section>

      <Section id="projects" title={lang === "ja" ? "公開プロジェクト" : "Public Projects"} tone="white">
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.name}
              className="border border-black border-t-4 border-t-blue-950 bg-white p-6 transition hover:bg-gray-100"
            >
              <h3 className="text-2xl font-black">{project.name}</h3>
              {"video" in project && (
                <video
                  aria-label={lang === "ja" ? "nigeyoのデモ動画" : "nigeyo demo video"}
                  className="mt-5 aspect-video w-full bg-black"
                  controls
                  playsInline
                  preload="none"
                  poster="/project-media/nigeyo-poster.jpg"
                >
                  <source src="/project-media/nigeyo-demo.mp4" type="video/mp4" />
                </video>
              )}
              {"slideDeck" in project && (
                <SlideViewer deck={project.slideDeck} title={project.name} lang={lang} />
              )}
              {"slidesPdf" in project && (
                <a href={project.slidesPdf} className="mt-2 inline-block text-sm font-bold underline">
                  {lang === "ja" ? "発表資料のPDF" : "Presentation PDF (Japanese)"}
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
                <a href={project.publicUrl} target="_blank" rel="noopener noreferrer"
                  className="mt-6 mr-3 inline-block border border-black bg-white px-4 py-2 text-sm font-black hover:bg-gray-200">
                  {project.publicLabel[lang]} ↗
                </a>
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
              {"metrics" in item && item.metrics && (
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
              {"photos" in item && item.photos && <ProjectPhotos files={item.photos} lang={lang} />}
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
              {activity.photo && <ProjectPhotos files={[activity.photo]} lang={lang} />}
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

      <section id="contact" className="border-t border-black/10 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-20">
          <div className="border-2 border-blue-950 bg-blue-950/10 p-8 md:p-12">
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
      className={`border-b border-black/10 ${
        tone === "gray" ? "bg-gray-100" : "bg-white"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 py-20">
        <div className="mb-10 max-w-3xl border-l-4 border-blue-950 pl-5">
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

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-black bg-gray-100 p-4">
      <p className="text-sm font-black text-black">{label}</p>
      <p className="mt-1 font-bold text-black">{value}</p>
    </div>
  );
}

function FeatureCard({
  num,
  title,
  body,
}: {
  num: string;
  title: string;
  body: string;
}) {
  return (
    <div className="border border-black bg-white p-6 transition hover:bg-gray-200">
      <p className="text-sm font-black text-black">{num}</p>
      <h3 className="mt-4 text-xl font-black text-black">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-black">{body}</p>
    </div>
  );
}

function LargeCard({ children }: { children: ReactNode }) {
  return (
    <div className="border border-black border-t-4 border-t-blue-950 bg-white p-6 transition hover:bg-blue-950/5">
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
  "aus-event.jpg": ["AUSの会場", "Venue of the Asian Undergraduate Symposium"],
  "aus-presentation.jpg": ["AUSでのプロジェクト発表", "Project presentation at the Asian Undergraduate Symposium"],
  "line-yahoo.jpg": ["LINEヤフーのオフィスにて", "At the LY Corporation office"],
  "expo-volunteer.jpg": ["大阪・関西万博のボランティア活動", "Volunteering at Expo 2025 Osaka, Kansai"],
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
          <a key={file} href={src} target="_blank" rel="noreferrer" className="block border border-black/15 bg-white">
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
    <article className="border border-black border-t-4 border-t-blue-950 bg-white p-6 transition hover:bg-blue-950/5">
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
              <a href={url} target="_blank" rel="noreferrer"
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
      <div className="border border-black bg-white p-6">{children}</div>
    </div>
  );
}
