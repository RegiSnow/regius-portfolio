const disciplines = [
  { number: "01", title: "Healthcare & clinical practice", body: "A nursing foundation grounded in patient care, clinical responsibility and the human outcomes behind every system." },
  { number: "02", title: "Entrepreneurship & leadership", body: "Founder and CEO of Nivexia Integrated Healthcare Ltd., bringing a builder’s perspective to healthcare operations and innovation." },
  { number: "03", title: "DevOps & infrastructure", body: "An engineering practice shaped by Linux, systems administration, containers, CI/CD, cloud infrastructure and automation." },
  { number: "04", title: "Health, safety & environment", body: "A safety-focused lens on risk, responsible operations and the conditions people need to do their work well." },
];

const interests = ["Linux & systems administration", "Containers & orchestration", "CI/CD & deployment automation", "Cloud infrastructure", "Digital health systems", "Clinical leadership", "Patient safety", "Occupational health"];

const experience = [
  { role: "Registered Nurse", employer: "Rivers State University Teaching Hospital", dates: "Jan 2024 – Dec 2024" },
  { role: "Occupational Health Nurse / HSE Officer", employer: "Avaris Worldwide Ltd", dates: "Aug 2022 · End date not provided" },
  { role: "Health and Safety Officer (HSE Volunteer)", employer: "Air Liquide", dates: "Sep 2020 – Mar 2021" },
  { role: "Founder & CEO", employer: "Nivexia Integrated Healthcare Ltd.", dates: "Dates not provided" },
];

const credentials = [
  { title: "HSE Certification", issuer: "Chartered Institute of Environmental Health and Safety", href: "https://ciehsglobal.us/" },
  { title: "Basic Life Support", issuer: "American Heart Association", href: "https://www.heart.org/" },
  { title: "Advanced Cardiovascular Life Support", issuer: "American Heart Association", href: "https://www.heart.org/" },
];

const profiles = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/regius-goodlive/" },
  { label: "GitHub", href: "https://github.com/RegiSnow" },
  { label: "X", href: "https://x.com/snow_regi78654" },
];

function SectionIntro({ label, title, copy, dark = false }: { label: string; title: string; copy?: string; dark?: boolean }) {
  return (
    <div className="mb-12">
      <p className={`eyebrow${dark ? " eyebrow-on-dark" : ""}`}>{label}</p>
      <h2 className="section-heading mt-5">{title}</h2>
      {copy && <p className={`section-copy mt-5${dark ? " section-copy-on-dark" : ""}`}>{copy}</p>}
    </div>
  );
}

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className="text-xl">{diagonal ? "↗" : "→"}</span>;
}

function ProjectPlaceholder({ index, category }: { index: string; category: string }) {
  return (
    <article className="group flex min-h-72 flex-col justify-between border border-slate-300 bg-white p-7 transition-all duration-200 hover:-translate-y-1 hover:border-royal hover:shadow-xl hover:shadow-graphite/5">
      <div className="flex items-center justify-between">
        <span className="font-heading text-sm font-bold text-royal">{index}</span>
        <span className="border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600">{category}</span>
      </div>
      <div>
        <h3 className="text-2xl font-bold">Project details to be added</h3>
        <p className="mt-3 text-sm leading-6 text-muted">A verified project description, role, tools and outcomes can be added here when available.</p>
      </div>
      <p className="flex items-center justify-between border-t border-slate-200 pt-4 text-sm font-semibold text-graphite">
        <span>Content placeholder</span><Arrow diagonal />
      </p>
    </article>
  );
}

export default function HomePage() {
  return (
    <main id="main">
      <section className="relative overflow-hidden border-b border-slate-200" id="home">
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 hidden w-[45%] grid-lines opacity-60 lg:block" />
        <div className="container-shell relative grid min-h-[640px] items-center gap-12 py-16 md:py-20 lg:grid-cols-[1.15fr_.85fr]">
          <div className="max-w-3xl">
            <p className="eyebrow">Healthcare · Technology · Leadership</p>
            <h1 className="mt-7 max-w-3xl text-[clamp(3.4rem,8vw,6.6rem)] font-extrabold leading-[.98] tracking-[-.065em]">Regius<br /><span className="text-royal">Goodlive</span></h1>
            <p className="mt-7 max-w-2xl font-heading text-xl font-semibold leading-relaxed text-graphite sm:text-2xl">I bring care, technology, safety and enterprise into one way of building better systems.</p>
            <p className="mt-4 max-w-xl text-base leading-7 text-muted">Nursing professional, DevOps engineer, HSE professional and healthcare entrepreneur. My work is connected by a focus on people and the systems that support them.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a className="inline-flex min-h-12 items-center gap-3 bg-royal px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-graphite" href="#work">Explore my work <Arrow /></a>
              <a className="inline-flex min-h-12 items-center border border-graphite px-6 py-3 text-sm font-semibold transition-colors hover:bg-graphite hover:text-white" href="#contact">Let’s connect</a>
            </div>
            <p className="mt-8 text-xs font-semibold uppercase tracking-[.14em] text-muted">Founder & CEO · Nivexia Integrated Healthcare Ltd.</p>
          </div>
          <div className="relative mx-auto w-full max-w-[440px] lg:ml-auto">
            <div aria-hidden="true" className="absolute -right-3 -top-3 h-24 w-24 border-r-2 border-t-2 border-teal sm:-right-5 sm:-top-5" />
            <div className="relative flex aspect-[4/4.4] flex-col justify-between overflow-hidden bg-graphite p-7 text-white sm:p-9">
              <div aria-hidden="true" className="absolute inset-0 grid-lines opacity-25" />
              <div className="relative flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[.17em] text-slate-300">A connected practice</span>
                <span className="size-2 rounded-full bg-teal" />
              </div>
              <div className="relative mx-auto flex w-full max-w-[270px] flex-col items-center gap-3 py-8">
                <div className="grid size-24 place-items-center border border-teal/70 bg-graphite font-heading text-2xl font-extrabold">RG</div>
                <div className="h-9 w-px bg-slate-500" />
                <div className="grid w-full grid-cols-2 gap-2 text-center text-[.68rem] font-semibold uppercase tracking-[.08em]">
                  <span className="border border-white/20 bg-white/5 px-2 py-3">Care</span>
                  <span className="border border-white/20 bg-white/5 px-2 py-3">Technology</span>
                  <span className="border border-white/20 bg-white/5 px-2 py-3">Safety</span>
                  <span className="border border-white/20 bg-white/5 px-2 py-3">Enterprise</span>
                </div>
              </div>
              <p className="relative border-l-2 border-teal pl-4 text-sm leading-6 text-slate-300">One professional identity, connected by systems thinking and a human-centred point of view.</p>
            </div>
            <div aria-hidden="true" className="absolute -bottom-3 -left-3 h-20 w-20 border-b-2 border-l-2 border-royal sm:-bottom-5 sm:-left-5" />
          </div>
        </div>
      </section>

      <section className="bg-royal py-8 text-white" aria-label="Professional disciplines">
        <div className="container-shell grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {["Healthcare entrepreneur", "Nursing professional", "DevOps engineer", "HSE professional"].map((item, index) => (
            <div className="flex items-center gap-3" key={item}><span className="font-heading text-xs font-bold text-blue-200">0{index + 1}</span><span className="text-sm font-semibold">{item}</span></div>
          ))}
        </div>
      </section>

      <section className="section-space" id="about">
        <div className="container-shell grid gap-12 lg:grid-cols-[.65fr_1.35fr]">
          <div><p className="eyebrow">One way of seeing</p><p className="mt-5 font-heading text-sm font-semibold uppercase tracking-[.14em] text-muted">The connecting thread</p></div>
          <div>
            <h2 className="max-w-4xl font-heading text-3xl font-bold leading-tight sm:text-4xl lg:text-[3.2rem]">Good systems should care for people, run reliably, keep them safe and create lasting value.</h2>
            <p className="section-copy mt-7">My background brings together clinical practice, engineering, safety and entrepreneurship. I approach them as connected parts of the same challenge: making essential services work better for the people who depend on them.</p>
            <a className="mt-7 inline-flex items-center gap-3 text-sm font-bold text-royal hover:text-teal" href="#expertise">How I work <Arrow /></a>
          </div>
        </div>
      </section>

      <section className="section-space border-y border-slate-200 bg-white" id="expertise">
        <div className="container-shell">
          <SectionIntro label="Professional expertise" title="Different disciplines. A shared responsibility." copy="I connect human care with dependable operations, thoughtful technology and responsible leadership." />
          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {disciplines.map((item) => (
              <article className="grid gap-4 py-7 sm:grid-cols-[4rem_1fr_1.1fr] sm:items-start sm:gap-8" key={item.number}>
                <span className="font-heading text-sm font-bold text-teal">{item.number}</span>
                <h3 className="text-xl font-bold sm:text-2xl">{item.title}</h3>
                <p className="max-w-xl text-sm leading-7 text-muted">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space" id="work">
        <div className="container-shell">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <SectionIntro label="Selected work" title="Work in progress, with room for proof." copy="Project details will be published when the scope, contribution and outcomes are ready to share." />
            <span className="mb-12 inline-flex w-fit border border-slate-300 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-muted">Verified projects to be added</span>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <article className="flex min-h-72 flex-col justify-between bg-graphite p-7 text-white md:col-span-2 lg:col-span-1">
              <div className="flex items-center justify-between"><span className="text-xs font-bold uppercase tracking-[.15em] text-teal">Healthcare venture</span><Arrow diagonal /></div>
              <div><h3 className="text-2xl font-bold">Nivexia Integrated Healthcare Ltd.</h3><p className="mt-3 text-sm leading-6 text-slate-300">Founder & CEO. Further company and project information to be provided.</p></div>
              <a className="flex items-center justify-between border-t border-white/20 pt-4 text-xs font-semibold uppercase tracking-wider text-slate-300 transition-colors hover:text-white" href="https://www.nivexiahealth.com" rel="noreferrer" target="_blank">Visit Nivexia <Arrow diagonal /></a>
            </article>
            <ProjectPlaceholder index="02" category="DevOps" />
            <ProjectPlaceholder index="03" category="Health & safety" />
          </div>
        </div>
      </section>

      <section className="section-space bg-graphite text-white" id="journey">
        <div className="container-shell">
          <SectionIntro dark label="Experience" title="Care, safety and healthcare enterprise." copy="Professional roles across clinical nursing, occupational health, HSE and healthcare entrepreneurship." />
          <div className="border-y border-white/20">
            {experience.map((item) => (
              <article className="grid gap-3 border-b border-white/15 py-6 last:border-0 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-8" key={`${item.employer}-${item.role}`}>
                <div><h3 className="text-lg font-bold sm:text-xl">{item.role}</h3><p className="mt-1 text-sm text-slate-300">{item.employer}</p></div>
                <span className="text-sm leading-6 text-slate-300">{item.dates}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space border-b border-slate-200 bg-white" id="education">
        <div className="container-shell grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div><SectionIntro label="Education & credentials" title="Built on a foundation of learning." copy="Nursing education, secondary education and professional life-support and HSE credentials." /><p className="border-l-2 border-teal pl-4 text-sm leading-6 text-muted">Completion dates were not provided and are not inferred.</p></div>
          <div className="border-y border-slate-200 py-6">
            <article className="border-b border-slate-200 pb-6">
              <p className="text-xs font-bold uppercase tracking-[.14em] text-royal">University education</p>
              <h3 className="mt-2 text-2xl font-bold">Bachelor’s in Nursing Science, RN, RM</h3>
              <p className="mt-2 text-sm text-muted">Madonna University, Elele Campus, Rivers State · Completion date not provided</p>
            </article>
            <article className="border-b border-slate-200 py-6">
              <p className="text-xs font-bold uppercase tracking-[.14em] text-royal">Secondary education</p>
              <h3 className="mt-2 text-xl font-bold">Ogba Comprehensive High School</h3>
              <p className="mt-2 text-sm text-muted">West African Examination Council · Completion date not provided</p>
            </article>
            <div className="pt-6"><p className="text-xs font-bold uppercase tracking-[.14em] text-muted">Professional certifications</p>
              <ul className="mt-3 divide-y divide-slate-200">
                {credentials.map((item) => (
                  <li className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between" key={item.title}>
                    <div><h3 className="font-semibold text-graphite">{item.title}</h3><p className="mt-1 text-sm text-muted">{item.issuer}</p></div>
                    <a className="inline-flex items-center gap-2 text-sm font-semibold text-royal hover:text-teal" href={item.href} rel="noreferrer" target="_blank">Issuer website <Arrow diagonal /><span className="sr-only"> (opens in a new tab)</span></a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space" id="skills">
        <div className="container-shell grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div><SectionIntro label="Technical interests" title="Tools and systems I’m exploring." copy="These are areas of professional interest, not a claim of certification or mastery." /></div>
          <div className="flex content-start flex-wrap gap-2.5">
            {interests.map((interest) => <span className="border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-graphite" key={interest}>{interest}</span>)}
          </div>
        </div>
      </section>

      <section className="section-space border-y border-slate-200 bg-white" id="insights">
        <div className="container-shell grid gap-8 md:grid-cols-[.8fr_1.2fr] md:items-center">
          <div><p className="eyebrow">Insights</p><h2 className="section-heading mt-5">Ideas worth sharing, when they’re ready.</h2></div>
          <div className="border-l-2 border-teal bg-cloud p-6 sm:p-8"><p className="text-sm font-semibold text-graphite">No articles published yet</p><p className="mt-2 text-sm leading-6 text-muted">Writing and speaking links will appear here when available.</p></div>
        </div>
      </section>

      <section className="bg-royal py-16 text-white sm:py-20" id="contact">
        <div className="container-shell grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div><p className="text-xs font-bold uppercase tracking-[.17em] text-blue-200">Contact</p><h2 className="mt-5 max-w-3xl font-heading text-4xl font-bold leading-tight sm:text-5xl">Let’s build systems that work better for people.</h2><p className="mt-5 max-w-2xl text-base leading-7 text-blue-100">I welcome thoughtful conversations across healthcare, technology, safety and enterprise.</p></div>
          <div className="border border-white/30 bg-white/10 p-5 text-sm">
            <p className="font-semibold">Start a conversation</p>
            <a className="mt-2 inline-block text-blue-100 underline decoration-white/50 underline-offset-4 hover:text-white" href="mailto:deregisnow@gmail.com">deregisnow@gmail.com</a>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/20 pt-4">
              {profiles.map((profile) => <a className="font-semibold text-white hover:text-blue-200" href={profile.href} key={profile.label} rel="noreferrer" target="_blank">{profile.label}<span className="sr-only"> (opens in a new tab)</span></a>)}
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-graphite py-7 text-white">
        <div className="container-shell flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between"><a className="font-heading font-bold" href="#home">Regius Goodlive<span className="text-teal">.</span></a><a className="text-xs text-slate-300 hover:text-white" href="https://www.nivexiahealth.com" rel="noreferrer" target="_blank">Nivexia Integrated Healthcare Ltd.<span className="sr-only"> (opens in a new tab)</span></a><p className="text-xs text-slate-400">© {new Date().getFullYear()} Regius Goodlive</p></div>
      </footer>
    </main>
  );
}
