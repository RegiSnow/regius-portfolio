import Image from "next/image";
import { ProjectShowcase } from "@/components/project-showcase";

const areas = [
  {
    number: "01",
    title: "Nursing & Healthcare",
    description: "Clinical practice, healthcare operations and patient-centred services.",
    details: "Nursing practice · ICU · Obstetrics & Gynaecology · Trauma/Burns · Patient safety · Care coordination · Clinical governance",
    experience: "Rivers State University Teaching Hospital Registered Nurse Jan 2024 - Dec 2024",
  },
  {
    number: "02",
    title: "Healthcare Entrepreneurship",
    description: "Building healthcare services and systems with a long-term view.",
    details: "Business development · Service design · Operational planning · Team development · Digital healthcare infrastructure",
  },
  {
    number: "03",
    title: "DevOps & Software Engineering",
    description: "Learning by building, configuring, deploying and troubleshooting.",
    details: "Linux · Git & GitHub · Docker & Compose · Next.js · PostgreSQL · Vercel deployment",
  },
  {
    number: "04",
    title: "HSE & Occupational Safety",
    description: "Risk awareness, prevention and safer working environments.",
    details: "Hazard awareness · Risk assessment · Safety procedures · Safety culture",
    experience: "Avaris Worldwide Ltd Occupational Health Nurse / HSE Officer Aug 2022 · Air Liquide Health and Safety Officer (HSE Volunteer) Sep 2020 - Mar 2021",
  },
];

const journey = [
  { title: "Nursing", description: "Clinical foundation across ICU, Obstetrics and Gynaecology, and Trauma/Burns." },
  { title: "Entrepreneurship", description: "Founded Nivexia Integrated Healthcare Ltd." },
  { title: "Technology", description: "Practical software and DevOps work." },
  { title: "Next", description: "A technology-capable entrepreneur who understands both business and systems." },
];

const credentials = [
  { label: "HSE Certification · Chartered Institute of Environmental Health and Safety", site: "ciehsglobal.us", href: "https://ciehsglobal.us/" },
  { label: "Basic Life Support (BLS) · American Heart Association", site: "heart.org", href: "https://www.heart.org/" },
  { label: "Advanced Cardiovascular Life Support (ACLS) · American Heart Association", site: "heart.org", href: "https://www.heart.org/" },
];

function Arrow() {
  return <span aria-hidden="true">→</span>;
}

export default function HomePage() {
  return (
    <main id="main">
      <section className="hero-grid" id="home">
        <div className="hero-copy">
          <p className="mb-5 text-[15px] font-semibold text-royal">Hello, I&apos;m</p>
          <h1>Regius<br />Goodlive</h1>
          <p className="hero-role hero-animate">Registered Nurse, Healthcare Entrepreneur and DevOps Engineer.</p>
          <p className="hero-summary hero-animate-delay">Building healthcare ventures that solve real operational problems, and building, deploying and operating the software that supports them.</p>
          <div className="hero-ctas">
            <a className="btn btn-primary px-[30px] py-[18px] font-semibold" href="#work">Explore My Work <Arrow /></a>
            <a className="btn btn-secondary px-7 py-4 font-semibold" href="#contact">Get in touch</a>
          </div>
        </div>
        <div className="hero-photo-side">
          <div className="portrait-slot">
            <Image alt="Portrait" className="object-cover object-[center_40%]" fill priority sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 600px" src="/assets/styled-image.png" />
          </div>
        </div>
      </section>

      <section className="editorial-band reveal px-6 py-12 sm:px-10 sm:py-16 lg:px-16" id="about">
        <p className="mb-5 text-[13px] font-semibold uppercase tracking-[.14em] text-blue-100">The thread</p>
        <h2 className="max-w-[1000px] text-[clamp(2rem,3.6vw,46px)] font-bold leading-[1.2] tracking-[-.02em]">I enjoy understanding how things work and finding ways to make them <u className="thread-underline">work better.</u></h2>
      </section>

      <section className="container-shell grid gap-10 py-16 sm:py-20 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <h2 className="font-heading text-3xl font-bold leading-tight tracking-[-.02em] sm:text-[40px]">About me</h2>
        <div className="flex flex-col gap-5 text-base leading-[1.7] text-slate-700 sm:text-lg">
          <p className="reveal m-0">Nursing gave me a foundation in clinical responsibility, patient care and decision-making. Trauma and burns care showed me why coordination, timely action and dependable systems matter.</p>
          <p className="reveal m-0">Entrepreneurship brought new challenges: turning an idea into an operating business, designing processes and building for sustainability.</p>
          <p className="reveal m-0">Technology followed, along with HSE, which adds a focus on prevention and systems that protect people.</p>
        </div>
      </section>

      <section className="container-shell pb-20" id="areas">
        <p className="mb-6 text-[13px] font-semibold uppercase tracking-[.14em] text-royal">Professional areas</p>
        {areas.map((area, index) => (
          <article className={`area-row reveal${index === 1 ? " reveal-2" : index > 1 ? " reveal-3" : ""}`} key={area.number}>
            <span className="font-heading text-sm font-bold text-royal">{area.number}</span>
            <div>
              <h3 className="text-xl font-bold tracking-[-.01em] sm:text-[26px]">{area.title}</h3>
              <p className="mt-[10px] mb-0 leading-[1.55] text-slate-600">{area.description}</p>
            </div>
            <p className="m-0 text-[15px] leading-[1.9] text-graphite">{area.details}{area.experience && <><br />{area.experience}</>}</p>
          </article>
        ))}
      </section>

      <section className="container-shell pb-[72px]" id="work">
        <div className="mb-9 flex items-end justify-between gap-5">
          <h2 className="font-heading text-4xl font-bold tracking-[-.025em] sm:text-5xl">Selected work</h2>
          <a className="mb-1 inline-flex shrink-0 items-center gap-2 font-semibold text-royal hover:text-teal" href="#project-index">All projects <Arrow /></a>
        </div>
        <ProjectShowcase />
      </section>

      <section className="container-shell pb-[72px]" id="skills">
        <p className="mb-6 text-[13px] font-semibold uppercase tracking-[.14em] text-royal">Tools I work with</p>
        <div className="skills-grid">
          <div className="reveal">
            <h3 className="skill-heading font-heading font-bold">Development</h3>
            <p className="mt-3 mb-0 text-[15px] leading-[1.9] text-slate-600">Next.js<br />Node.js<br />npm</p>
          </div>
          <div className="reveal reveal-2">
            <h3 className="skill-heading font-heading font-bold">DevOps & infrastructure</h3>
            <div className="skill-detail-grid">
              <div><b className="text-[13px] text-graphite">Systems & source</b><br />Linux<br />Git &amp; GitHub</div>
              <div><b className="text-[13px] text-graphite">Containers &amp; orchestration</b><br />Docker · Docker Compose<br />Kubernetes</div>
              <div><b className="text-[13px] text-graphite">Cloud &amp; automation</b><br />AWS<br />Terraform · Ansible</div>
              <div><b className="text-[13px] text-graphite">CI/CD &amp; deployment</b><br />Jenkins<br />Vercel</div>
              <div><b className="text-[13px] text-graphite">Observability</b><br />Prometheus<br />Grafana</div>
              <div><b className="text-[13px] text-graphite">Release practices</b><br />Blue/green deployments<br />Canary releases</div>
            </div>
          </div>
          <div className="reveal reveal-3">
            <h3 className="skill-heading font-heading font-bold">Data &amp; services</h3>
            <p className="mt-3 mb-0 text-[15px] leading-[1.9] text-slate-600">PostgreSQL<br />MongoDB<br />Payment gateway integration</p>
          </div>
        </div>
        <p className="mt-8 mb-0 max-w-[640px] text-sm text-muted">Tools I use in my work and projects.</p>
      </section>

      <section className="container-shell pb-20" id="journey">
        <p className="mb-6 text-[13px] font-semibold uppercase tracking-[.14em] text-royal">Journey and education</p>
        <div className="journey-grid">
          {journey.map((item, index) => (
            <article className={`reveal${index === 1 ? " reveal-2" : index > 1 ? " reveal-3" : ""}`} key={item.title}>
              <h3 className="journey-heading font-heading font-bold">{item.title}</h3>
              <p className="mt-[10px] mb-0 text-[15px] leading-[1.6] text-slate-600">{item.description}</p>
            </article>
          ))}
        </div>
        <div className="education-grid reveal" id="education">
          <div>
            <h3 className="font-heading text-xl font-bold">Education</h3>
            <p className="mt-3 mb-0 text-[15px] leading-[1.7] text-slate-700">
              <b>BSc Nursing &amp; Midwifery</b><br />Madonna University<br />Elele Campus, Rivers State<br /><br />
              <b>Secondary school</b><br />Ogba Comprehensive High School<br />West African Examination Council (WAEC)
            </p>
          </div>
          <div>
            <h3 className="font-heading text-xl font-bold">Additional credentials</h3>
            <ul className="mt-3 mb-0 list-none p-0 text-[15px] leading-[1.7] text-slate-700">
              {credentials.map((credential, index) => (
                <li className={`border-b border-slate-300 py-2${index === credentials.length - 1 ? " border-b-0" : ""}`} key={credential.label}>
                  {credential.label} · <a className="text-royal underline hover:text-teal" href={credential.href} rel="noopener" target="_blank">{credential.site}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <footer className="site-footer" id="contact">
        <div>
          <h2 className="font-heading font-bold">Let&apos;s talk technology, healthcare, safety and engineering.</h2>
          <p className="site-footer-copy">Software project, healthcare initiative or technical collaboration: I welcome meaningful professional connections.</p>
          <p className="site-footer-links">
            <a className="hover:text-white" href="mailto:deregisnow@gmail.com">Email</a> · {" "}
            <a className="hover:text-white" href="https://www.linkedin.com/in/regius-goodlive/" rel="noopener" target="_blank">LinkedIn</a> · {" "}
            <a className="hover:text-white" href="https://github.com/RegiSnow" rel="noopener" target="_blank">GitHub</a> · {" "}
            <a className="hover:text-white" href="https://x.com/snow_regi78654" rel="noopener" target="_blank">X</a> · Nigeria
          </p>
        </div>
        <a className="btn btn-primary shrink-0 px-8 py-[18px] font-semibold" href="mailto:deregisnow@gmail.com">Get in touch <Arrow /></a>
      </footer>
    </main>
  );
}
