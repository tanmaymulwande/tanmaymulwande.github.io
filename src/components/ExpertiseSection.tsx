import { PROFILE } from "@/lib/profile";
import { Reveal } from "./Reveal";

export function ExpertiseSection() {
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="surface-primary py-24 sm:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
        <div className="grid grid-cols-1 gap-8 border-b border-[#E5E8EB] pb-11 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="type-label inline-flex items-center gap-2 text-[#64707D]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#A68B61]"
              />
              02 / Core Expertise
            </p>
            <h2 id="expertise-heading" className="type-section mt-3.5">
              Structured capability across insurance operations and governance.
            </h2>
          </Reveal>

          <Reveal delay={80} className="lg:col-span-5 lg:justify-self-end">
            <p className="type-support max-w-[40ch]">
              Disciplined domain proficiency built across policy administration,
              process controls, analytical reporting, and stakeholder alignment.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 divide-y divide-[#E5E8EB] border-b border-[#E5E8EB] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {PROFILE.expertiseCategories.map((category, idx) => (
            <Reveal
              key={category.id}
              delay={idx * 70}
              className={[
                "flex flex-col py-11 lg:py-13",
                idx === 0
                  ? "lg:pr-10"
                  : idx === 1
                  ? "lg:px-10"
                  : "lg:pl-10",
              ].join(" ")}
            >
              <div className="flex items-center justify-between border-b border-[#E5E8EB] pb-4">
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-[#202B3C]"
                  />
                  <h3 className="text-[0.875rem] font-semibold tracking-[-0.005em] text-[#202B3C]">
                    {category.title}
                  </h3>
                </div>
                <span className="text-[0.75rem] font-medium text-[#A68B61] tabular-nums">
                  {category.index}
                </span>
              </div>

              <p className="type-support mt-4 lg:min-h-[4.2rem]">
                {category.description}
              </p>

              <ul className="mt-6 flex flex-col divide-y divide-[#E5E8EB] border-t border-[#E5E8EB]">
                {category.items.map((item) => (
                  <li
                    key={item}
                    className="expertise-item flex items-center gap-3 py-3.5 text-[0.9375rem] font-medium tracking-[-0.008em] text-[#20242A]"
                  >
                    <span
                      aria-hidden="true"
                      className="expertise-tick h-[2px] w-2.5 shrink-0 rounded-full bg-[#DCE4EC]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
