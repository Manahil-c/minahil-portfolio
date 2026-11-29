export default function Home() {
  return (
    <main className="min-h-screen bg-[#07111f] text-white">
      <nav className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#07111f]/90 backdrop-blur-md">
  <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
    
    <a href="#" className="text-xl font-bold tracking-wider">
      MI<span className="text-cyan-400">.</span>
    </a>

    <div className="hidden items-center gap-8 text-sm text-gray-300 md:flex">
      <a href="#about" className="hover:text-cyan-400">
        About
      </a>

      <a href="#projects" className="hover:text-cyan-400">
        Projects
      </a>

      <a href="#experience" className="hover:text-cyan-400">
        Experience
      </a>

      <a href="#skills" className="hover:text-cyan-400">
        Skills
      </a>

      <a href="#contact" className="hover:text-cyan-400">
        Contact
      </a>
    </div>

    <a
      href="#contact"
      className="rounded-md border border-cyan-400 px-4 py-2 text-sm font-medium text-cyan-400 hover:bg-cyan-400 hover:text-[#07111f]"
    >
      LET&apos;S CONNECT
    </a>

  </div>
</nav>
      <section className="flex min-h-screen items-center justify-center px-6">
        <div className="max-w-5xl">
          
          <p className="mb-6 text-sm font-semibold tracking-[0.3em] text-cyan-400">
            CLOUD • DEVOPS • PLATFORM • INFRASTRUCTURE • SRE • AUTOMATION • AI
          </p>

          <h1 className="mb-4 text-5xl font-bold tracking-tight md:text-7xl">
            MINAHIL IQBAL
          </h1>

          <h2 className="mb-8 text-3xl font-semibold text-gray-300 md:text-5xl">
            I build and operate
            <span className="block text-cyan-400">
              reliable cloud systems.
            </span>
          </h2>

          <p className="mb-8 max-w-3xl text-lg leading-8 text-gray-400">
            Cloud & DevOps Engineer focused on cloud infrastructure, platform
            engineering, SRE, automation and AI-enabled operations. Experienced
            across production support, CI/CD, infrastructure as code, observability
            and cloud automation, with hands-on work across AWS, Azure, Kubernetes,
            Terraform and Python.
          </p>

          <div className="mb-10 flex flex-wrap gap-3">
            {[
              "AWS",
              "Azure",
              "GCP",
              "OCI",
              "Terraform",
              "Kubernetes",
              "Docker",
              "GitHub Actions",
              "Python",
              "Linux",
              "Prometheus",
              "Grafana",
            ].map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300"
              >
                {skill}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-lg bg-cyan-400 px-6 py-3 font-semibold text-[#07111f] transition hover:bg-cyan-300"
            >
              Explore My Projects
            </a>

            <a
              href="#contact"
              className="rounded-lg border border-gray-600 px-6 py-3 font-semibold transition hover:border-cyan-400 hover:text-cyan-400"
            >
              Contact Me
            </a>
          </div>

        </div>
      </section>
      <section
  id="about"
  className="border-t border-white/10 bg-[#091525] px-6 py-24"
>
  <div className="mx-auto max-w-5xl">

    <p className="mb-3 text-sm font-semibold tracking-[0.3em] text-cyan-400">
      01 / ABOUT ME
    </p>

    <h2 className="mb-8 text-4xl font-bold md:text-5xl">
      Engineering reliable systems
      <span className="block text-cyan-400">
        beyond just deployment.
      </span>
    </h2>

    <div className="grid gap-8 md:grid-cols-2">
      <div>
        <p className="mb-5 text-lg leading-8 text-gray-300">
          I&apos;m Minahil Iqbal, a Cloud & DevOps Engineer with 4+ years of
          combined experience across cloud infrastructure, DevOps, automation,
          production operations and technical support.
        </p>

        <p className="text-lg leading-8 text-gray-400">
        I work across multi-cloud environments, with experience and exposure
        spanning AWS, Azure, Google Cloud Platform (GCP) and Oracle Cloud
        Infrastructure (OCI), alongside infrastructure as code, CI/CD,
        containerization, automation, monitoring and production troubleshooting.
        I&apos;m particularly interested in Platform Engineering, Infrastructure
        Engineering, SRE, Automation Engineering and AI-enabled cloud operations.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-xl border border-white/10 bg-white/5 p-5">
          <p className="text-3xl font-bold text-cyan-400">4+</p>
          <p className="mt-2 text-sm text-gray-400">
            Years Combined Experience
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/5 p-5">
          <p className="text-3xl font-bold text-cyan-400">4</p>
          <p className="mt-2 text-sm text-gray-400">
            Cloud Platforms
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/5 p-5">
          <p className="text-lg font-bold">Multi-Cloud</p>
          <p className="mt-2 text-sm text-gray-400">
            AWS • Azure • GCP • OCI
          </p>
          <p className="mt-2 text-sm text-gray-400">
            Cloud Infrastructure
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/5 p-5">
          <p className="text-lg font-bold">Engineering Focus</p>
          <p className="mt-2 text-sm text-cyan-400">
            Cloud • DevOps • Platform • SRE
          </p>
          <p className="mt-2 text-sm text-gray-400">
            Infrastructure • Automation • AI Ops
          </p>
        </div>
      </div>
    </div>

  </div>
</section>

  <section
  id="projects"
  className="border-t border-white/10 bg-[#07111f] px-6 py-24"
>
  <div className="mx-auto max-w-5xl">

    <p className="mb-3 text-sm font-semibold tracking-[0.3em] text-cyan-400">
      02 / FEATURED PROJECTS
    </p>

    <h2 className="mb-4 text-4xl font-bold md:text-5xl">
      Engineering in
      <span className="text-cyan-400"> practice.</span>
    </h2>

    <p className="mb-12 max-w-3xl text-lg leading-8 text-gray-400">
      Selected cloud, automation and reliability projects focused on solving
      real infrastructure, data and operational challenges.
    </p>

    <div className="rounded-2xl border border-white/10 bg-[#091525] p-8">

      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm font-semibold tracking-widest text-cyan-400">
          AZURE • DATA ENGINEERING • AUTOMATION
        </p>

        <span className="rounded-full bg-green-400/10 px-3 py-1 text-sm text-green-400">
          VALIDATED
        </span>
      </div>

      <h3 className="mb-4 text-3xl font-bold">
        Alerta PostgreSQL → Snowflake ETL
      </h3>

      <p className="mb-8 max-w-3xl leading-7 text-gray-400">
        Developed a Python Azure Function that moves Alerta operational data
        from PostgreSQL into Snowflake through RAW, STAGING and CURATED layers.
        The workflow supports scheduled incremental processing, watermarks,
        validation and operational logging.
      </p>

      <p className="mb-4 text-sm font-semibold tracking-widest text-gray-500">
        ARCHITECTURE
      </p>

      <div className="mb-8 grid items-center gap-3 md:grid-cols-7">

        <div className="rounded-lg border border-white/10 bg-white/5 p-4 text-center">
          PostgreSQL
        </div>

        <div className="text-center text-2xl text-cyan-400">
          →
        </div>

        <div className="rounded-lg border border-cyan-400/30 bg-cyan-400/10 p-4 text-center">
          Azure Function
        </div>

        <div className="text-center text-2xl text-cyan-400">
          →
        </div>

        <div className="rounded-lg border border-white/10 bg-white/5 p-4 text-center">
          RAW
        </div>

        <div className="text-center text-2xl text-cyan-400">
          →
        </div>

        <div className="rounded-lg border border-white/10 bg-white/5 p-4 text-center">
          Snowflake
        </div>

      </div>

      <div className="flex flex-wrap gap-2">
        {[
          "Python",
          "Azure Functions",
          "PostgreSQL",
          "Snowflake",
          "ETL",
          "Incremental Processing",
          "Data Validation",
          "Monitoring",
        ].map((technology) => (
          <span
            key={technology}
            className="rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-gray-300"
          >
            {technology}
          </span>
        ))}
      </div>

    </div>

  </div>
</section>

<section
  id="skills"
  className="border-t border-white/10 bg-[#091525] px-6 py-24"
>
  <div className="mx-auto max-w-5xl">

    <p className="mb-3 text-sm font-semibold tracking-[0.3em] text-cyan-400">
      04 / TECHNICAL SKILLS
    </p>

    <h2 className="mb-12 text-4xl font-bold md:text-5xl">
      Technologies I work
      <span className="text-cyan-400"> with.</span>
    </h2>

    <div className="grid gap-6 md:grid-cols-2">

      <div className="rounded-xl border border-white/10 bg-white/5 p-6">
        <h3 className="mb-4 text-xl font-bold text-cyan-400">
          Cloud Platforms
        </h3>
        <p className="leading-8 text-gray-300">
          AWS • Azure • GCP • OCI
        </p>
      </div>

      <div className="rounded-xl border border-white/10 bg-white/5 p-6">
        <h3 className="mb-4 text-xl font-bold text-cyan-400">
          Infrastructure as Code
        </h3>
        <p className="leading-8 text-gray-300">
          Terraform • Azure Bicep
        </p>
      </div>

      <div className="rounded-xl border border-white/10 bg-white/5 p-6">
        <h3 className="mb-4 text-xl font-bold text-cyan-400">
          Containers & Platform
        </h3>
        <p className="leading-8 text-gray-300">
          Docker • Kubernetes • AKS
        </p>
      </div>

      <div className="rounded-xl border border-white/10 bg-white/5 p-6">
        <h3 className="mb-4 text-xl font-bold text-cyan-400">
          CI/CD & Automation
        </h3>
        <p className="leading-8 text-gray-300">
          GitHub Actions • Azure DevOps • Python • Bash
        </p>
      </div>

      <div className="rounded-xl border border-white/10 bg-white/5 p-6">
        <h3 className="mb-4 text-xl font-bold text-cyan-400">
          Observability & Operations
        </h3>
        <p className="leading-8 text-gray-300">
          Prometheus • Grafana • OpenTelemetry • Azure Monitor • CloudWatch • Nagios
        </p>
      </div>

      <div className="rounded-xl border border-white/10 bg-white/5 p-6">
        <h3 className="mb-4 text-xl font-bold text-cyan-400">
          Data & Engineering
        </h3>
        <p className="leading-8 text-gray-300">
          PostgreSQL • Snowflake • Azure Functions • REST APIs
        </p>
      </div>

      <div className="rounded-xl border border-white/10 bg-white/5 p-6 md:col-span-2">
        <h3 className="mb-4 text-xl font-bold text-cyan-400">
          AI & Intelligent Operations
        </h3>
        <p className="leading-8 text-gray-300">
          AI Agents • MCP • Operational Automation • AI-enabled Cloud Operations
        </p>
      </div>

    </div>

  </div>
</section>

<section
  id="experience"
  className="border-t border-white/10 bg-[#091525] px-6 py-24"
>
  <div className="mx-auto max-w-5xl">

    <p className="mb-3 text-sm font-semibold tracking-[0.3em] text-cyan-400">
      03 / PROFESSIONAL EXPERIENCE
    </p>

    <h2 className="mb-4 text-4xl font-bold md:text-5xl">
      Building, automating & operating
      <span className="block text-cyan-400">
        cloud systems.
      </span>
    </h2>

    <p className="mb-12 max-w-3xl text-lg leading-8 text-gray-400">
      Experience across cloud infrastructure, DevOps automation,
      production operations, technical support and reliability engineering.
    </p>

    <div className="space-y-6">

      <div className="rounded-2xl border border-cyan-400/20 bg-white/5 p-7">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-4">

          <div>
            <p className="text-sm font-semibold text-cyan-400">
              CURRENT
            </p>

            <h3 className="mt-2 text-2xl font-bold">
              Cloud DevOps & Automation Engineer
            </h3>

            <p className="mt-1 text-gray-400">
              Premier NX
            </p>
          </div>

        </div>

        <ul className="space-y-3 text-gray-300">
          <li>
            • Support cloud infrastructure, production operations and
            engineering workflows across cloud environments.
          </li>

          <li>
            • Work with infrastructure automation, CI/CD, monitoring,
            troubleshooting and operational reliability.
          </li>

          <li>
            • Investigate production alerts and incidents using monitoring,
            logging and cloud operational tooling.
          </li>

          <li>
            • Collaborate with US-based customer stakeholders and
            cross-functional engineering teams on technical requirements and
            operational challenges.
          </li>
        </ul>
      </div>

      <div className="grid gap-6 md:grid-cols-3">

        <div className="rounded-xl border border-white/10 bg-white/5 p-6">
          <p className="text-sm font-semibold text-cyan-400">
            CLOUD
          </p>

          <h3 className="mt-3 text-xl font-bold">
            Infrastructure Engineering
          </h3>

          <p className="mt-3 text-sm leading-6 text-gray-400">
            Cloud infrastructure, IaC, deployment automation and
            multi-cloud engineering.
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/5 p-6">
          <p className="text-sm font-semibold text-cyan-400">
            RELIABILITY
          </p>

          <h3 className="mt-3 text-xl font-bold">
            Production Operations
          </h3>

          <p className="mt-3 text-sm leading-6 text-gray-400">
            Alert investigation, incident response, observability,
            troubleshooting and root-cause analysis.
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/5 p-6">
          <p className="text-sm font-semibold text-cyan-400">
            AUTOMATION
          </p>

          <h3 className="mt-3 text-xl font-bold">
            DevOps Automation
          </h3>

          <p className="mt-3 text-sm leading-6 text-gray-400">
            Python, Bash, CI/CD, Terraform and automation-driven
            operational workflows.
          </p>
        </div>

      </div>

    </div>

  </div>
</section>

<section
  id="contact"
  className="border-t border-white/10 bg-[#07111f] px-6 py-24"
>
  <div className="mx-auto max-w-5xl text-center">

    <p className="mb-3 text-sm font-semibold tracking-[0.3em] text-cyan-400">
      05 / LET&apos;S CONNECT
    </p>

    <h2 className="mb-6 text-4xl font-bold md:text-6xl">
      Let&apos;s build reliable
      <span className="block text-cyan-400">
        systems together.
      </span>
    </h2>

    <p className="mx-auto mb-10 max-w-3xl text-lg leading-8 text-gray-400">
      Open to Cloud, DevOps, Platform Engineering, Infrastructure,
      SRE, Automation and AI-enabled operations opportunities.
    </p>

    <div className="flex flex-wrap justify-center gap-4">

      <a
        href="mailto:minahil02@gmail.com"
        className="rounded-lg bg-cyan-400 px-6 py-3 font-semibold text-[#07111f] transition hover:bg-cyan-300"
      >
        Email Me
      </a>

      <a
        href=" https://www.linkedin.com/in/minahil-iqbal/ "
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-lg border border-white/20 px-6 py-3 font-semibold hover:border-cyan-400 hover:text-cyan-400"
      >
        LinkedIn
      </a>

      <a
        href="https://github.com/Minahil-dev"
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-lg border border-white/20 px-6 py-3 font-semibold hover:border-cyan-400 hover:text-cyan-400"
      >
        GitHub
      </a>

      <a
        href="/Minahil_Iqbal_Resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-lg border border-cyan-400 px-6 py-3 font-semibold text-cyan-400 transition hover:bg-cyan-400 hover:text-[#07111f]"
>
  View Resume
</a>

    </div>

    <div className="mt-20 border-t border-white/10 pt-8 text-sm text-gray-500">
      <p>
        © 2026 Minahil Iqbal • Cloud & DevOps Engineer
      </p>
    </div>

  </div>
</section>
    </main>
  );
}