import { NAV_ITEMS, PROFILE } from "@/lib/profile";
import { IntroLoader } from "@/components/IntroLoader";
import { Navbar } from "@/components/Navbar";
import { HeroPortrait } from "@/components/HeroPortrait";
import { Reveal } from "@/components/Reveal";
import { ExpertiseSection } from "@/components/ExpertiseSection";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { ContactActions } from "@/components/ContactActions";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  DownloadIcon,
  LinkedInIcon,
} from "@/components/Icons";

export default function HomePage() {
  const year = new Date().getFullYear();

  return (
    <>
      <IntroLoader />
      <Navbar />

      <main className="relative overflow-x-clip bg-[#FFFFFF] text-[#20242A]">
        {/* 1. HOME / HERO */}
        <section
          id="home"
          aria-label="Introduction"
          className="surface-primary relative pt-28 pb-12 sm:pt-32 sm:pb-16"
        >
          <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
              <div className="min-w-0 lg:col-span-7">
                <p
                  className="hero-stagger type-label inline-flex items-center gap-2 rounded-full bg-[#F4F5F6] px-3.5 py-1.5 text-[#202B3C] ring-1 ring-[#E5E8EB]"
                  style={{ ["--stagger-delay" as string]: "60ms" }}
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#A68B61]"
                  />
                  <span>{PROFILE.experienceLabel}</span>
                </p>

                <p
                  className="hero-stagger mt-6 text-[0.9375rem] font-semibold tracking-[0.06em] text-[#202B3C] uppercase"
                  style={{ ["--stagger-delay" as string]: "110ms" }}
                >
                  {PROFILE.name}
                </p>

                <h1
                  className="hero-stagger type-hero mt-3.5 max-w-[20ch]"
                  style={{ ["--stagger-delay" as string]: "170ms" }}
                >
                  {PROFILE.headlineLead}{" "}
                  <span className="hero-accent-text">
                    {PROFILE.headlineAccent}
                  </span>
                </h1>

                <p
                  className="hero-stagger mt-5 text-[0.9375rem] font-medium leading-[1.6] text-[#20242A]"
                  style={{ ["--stagger-delay" as string]: "230ms" }}
                >
                  <span className="block">
                    Senior Analyst | P&amp;C Insurance Operations
                  </span>
                  <span className="block text-[#64707D]">
                    Claims Management | Process Excellence
                  </span>
                </p>

                <p
                  className="hero-stagger type-body mt-4 max-w-[54ch]"
                  style={{ ["--stagger-delay" as string]: "290ms" }}
                >
                  {PROFILE.heroDescription}
                </p>

                <div
                  className="hero-stagger mt-8 flex flex-wrap items-center gap-3"
                  style={{ ["--stagger-delay" as string]: "350ms" }}
                >
                  <a
                    href="#experience"
                    className="btn-primary btn-arrow-shift"
                  >
                    <span>Explore Experience</span>
                    <ArrowRightIcon className="arrow-glyph" />
                  </a>
                  <a
                    href={PROFILE.resumePath}
                    download={PROFILE.resumeFilename}
                    className="btn-secondary btn-download-shift"
                  >
                    <DownloadIcon className="download-glyph" />
                    <span>Download Resume</span>
                  </a>
                </div>
              </div>

              <div className="min-w-0 lg:col-span-5">
                <HeroPortrait />
              </div>
            </div>

            {/* Clean neutral 4-column summary strip */}
            <div
              className="hero-stagger mt-14 grid grid-cols-2 divide-y divide-[#E5E8EB] rounded-[20px] bg-[#F4F5F6] px-5 ring-1 ring-[#E5E8EB] sm:px-7 md:grid-cols-4 md:divide-x md:divide-y-0"
              style={{ ["--stagger-delay" as string]: "410ms" }}
            >
              {PROFILE.heroStrip.map((item, idx) => (
                <div
                  key={item.label}
                  className={[
                    "py-4 sm:py-5",
                    idx === 0
                      ? "pr-4 md:pr-6"
                      : idx === PROFILE.heroStrip.length - 1
                      ? "pl-4 md:pl-6"
                      : idx % 2 === 1
                      ? "pl-4 md:px-6"
                      : "pr-4 md:px-6",
                  ].join(" ")}
                >
                  <p className="type-label text-[#64707D]">{item.label}</p>
                  <p className="mt-1 text-[0.9375rem] font-semibold tracking-[-0.01em] text-[#202B3C] tabular-nums">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. ABOUT */}
        <section
          id="about"
          aria-labelledby="about-heading"
          className="surface-secondary border-y border-[#E5E8EB] py-24 sm:py-28"
        >
          <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-3">
                <Reveal className="lg:sticky lg:top-24">
                  <p className="type-label inline-flex items-center gap-2 text-[#64707D]">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#A68B61]"
                    />
                    01 / About
                  </p>
                  <h2 id="about-heading" className="type-section mt-3.5">
                    Professional Overview
                  </h2>
                </Reveal>
              </div>

              <div className="lg:col-span-9">
                <Reveal delay={60}>
                  <p className="type-lead max-w-[54ch] text-[#202B3C]">
                    {PROFILE.about.lead}
                  </p>
                </Reveal>

                <Reveal
                  delay={120}
                  className="mt-9 grid grid-cols-1 gap-7 border-t border-[#E5E8EB] pt-8 md:grid-cols-2 md:gap-10"
                >
                  {PROFILE.about.columns.map((paragraph) => (
                    <p key={paragraph} className="type-body">
                      {paragraph}
                    </p>
                  ))}
                </Reveal>

                <Reveal
                  delay={180}
                  className="mt-12 grid grid-cols-1 gap-8 border-t border-[#E5E8EB] pt-9 md:grid-cols-3 md:gap-8"
                >
                  {PROFILE.about.pillars.map((pillar) => (
                    <div key={pillar.index}>
                      <div className="flex items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className="h-[2px] w-6 rounded-full bg-[#202B3C]"
                        />
                        <span className="text-[0.75rem] font-medium text-[#A68B61] tabular-nums">
                          {pillar.index}
                        </span>
                      </div>
                      <h3 className="mt-3 text-[1rem] font-semibold leading-[1.35] tracking-[-0.012em] text-[#202B3C]">
                        {pillar.label}
                      </h3>
                      <p className="type-support mt-2">{pillar.detail}</p>
                    </div>
                  ))}
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* 3. CORE EXPERTISE */}
        <ExpertiseSection />

        {/* 4. PROFESSIONAL EXPERIENCE */}
        <ExperienceTimeline />

        {/* 5. ACHIEVEMENTS */}
        <section
          id="achievements"
          aria-labelledby="achievements-heading"
          className="surface-primary py-24 sm:py-28"
        >
          <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
            <Reveal className="max-w-2xl">
              <p className="type-label inline-flex items-center gap-2 text-[#64707D]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#A68B61]"
                />
                04 / Achievements
              </p>
              <h2 id="achievements-heading" className="type-section mt-3.5">
                Recognized for reliability and standard of delivery.
              </h2>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 divide-y divide-[#E5E8EB] border-y border-[#E5E8EB] md:grid-cols-2 md:divide-x md:divide-y-0">
              {PROFILE.achievements.map((item, idx) => (
                <Reveal
                  key={item.id}
                  delay={idx * 80}
                  className={[
                    "py-11 md:py-14",
                    idx === 0 ? "md:pr-12" : "md:pl-12",
                  ].join(" ")}
                >
                  <div className="flex items-center justify-between">
                    <span className="type-label text-[#64707D]">
                      {item.category}
                    </span>
                    <span className="text-[0.75rem] font-medium text-[#A68B61] tabular-nums">
                      {item.index}
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className="mt-5 block h-[2px] w-10 rounded-full bg-[#202B3C]"
                  />

                  <h3 className="type-subheading mt-5">{item.title}</h3>
                  <p className="type-body mt-3 max-w-[46ch]">
                    {item.description}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 6. EDUCATION */}
        <section
          id="education"
          aria-labelledby="education-heading"
          className="surface-secondary border-y border-[#E5E8EB] py-24 sm:py-28"
        >
          <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-4">
                <Reveal>
                  <p className="type-label inline-flex items-center gap-2 text-[#64707D]">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#A68B61]"
                    />
                    05 / Education
                  </p>
                  <h2 id="education-heading" className="type-section mt-3.5">
                    Academic credentials.
                  </h2>
                </Reveal>
              </div>

              <div className="divide-y divide-[#E5E8EB] border-y border-[#E5E8EB] lg:col-span-8">
                {PROFILE.education.map((edu, idx) => (
                  <Reveal
                    key={edu.degree}
                    delay={idx * 70}
                    className="grid grid-cols-12 items-baseline gap-4 py-9 sm:py-10"
                  >
                    <span className="col-span-4 text-[0.875rem] font-medium text-[#A68B61] tabular-nums sm:col-span-3">
                      {edu.year}
                    </span>
                    <div className="col-span-8 sm:col-span-9">
                      <h3 className="type-subheading">{edu.degree}</h3>
                      <p className="type-support mt-1.5">{edu.fullTitle}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7. CONTACT */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="surface-cool py-24 sm:py-28"
        >
          <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
              <Reveal className="lg:col-span-6">
                <p className="type-label inline-flex items-center gap-2 text-[#64707D]">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#A68B61]"
                  />
                  06 / Contact
                </p>
                <h2 id="contact-heading" className="type-section mt-3.5">
                  Let&apos;s{" "}
                  <span className="connect-tonal-animated">connect.</span>
                </h2>
                <p className="type-body mt-4 max-w-[46ch]">
                  Open to meaningful professional conversations around Property
                  &amp; Casualty insurance operations, claims management,
                  governance and process excellence.
                </p>
              </Reveal>

              <Reveal delay={80} className="lg:col-span-6">
                <ContactActions />
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      {/* 8. FOOTER */}
      <footer className="surface-primary border-t border-[#E5E8EB] py-9">
        <div className="mx-auto flex max-w-[1160px] flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center sm:px-10">
          <div className="flex items-center gap-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#202B3C] text-[0.6875rem] font-semibold tracking-[-0.02em] text-[#FFFFFF]">
              {PROFILE.monogram}
            </span>
            <div>
              <p className="text-[0.875rem] font-semibold tracking-[-0.01em] text-[#202B3C]">
                {PROFILE.name}
              </p>
              <p className="text-[0.75rem] font-normal text-[#64707D]">
                {PROFILE.footerRole}
              </p>
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {NAV_ITEMS.filter((item) => item.id !== "home").map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-[0.8125rem] font-normal text-[#64707D] transition-colors duration-200 hover:text-[#202B3C]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-[#202B3C] transition-colors duration-200 hover:text-[#A68B61]"
            >
              <LinkedInIcon size={14} />
              <span>LinkedIn</span>
              <ArrowUpRightIcon size={13} />
            </a>
            <span className="h-3.5 w-px bg-[#E5E8EB]" aria-hidden="true" />
            <p className="text-[0.75rem] font-normal text-[#64707D] tabular-nums">
              © {year}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
