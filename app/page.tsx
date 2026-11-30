import Link from "next/link";

export default function Home() {
  const skills = [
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
  ];

  return (
    <main className="min-h-screen bg-[#07111f] text-white">
      {/* NAVIGATION */}
      <nav className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#07111f]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-xl font-bold tracking-wider">
            MI<span className="text-cyan-400">.</span>
          </Link>

          <div className="hidden items-center gap-7 text-sm text-gray-300 md:flex">
            <Link
              href="/about"
              className="transition hover:text-cyan-400"
            >
              About
            </Link>

            <Link
              href="/projects"
              className="transition hover:text-cyan-400"
            >
              Projects
            </Link>

            <Link
              href="/skills"
              className="transition hover:text-cyan-400"
            >
              Skills
            </Link>

            <Link
              href="/journey"
              className="transition hover:text-cyan-400"
            >
              Journey
            </Link>

            <Link
              href="/lab"
              className="transition hover:text-cyan-400"
            >
              Cloud Lab
            </Link>

            <Link
              href="/contact"
              className="transition hover:text-cyan-400"
            >
              Contact
            </Link>
          </div>

          <Link
            href="/contact"
            className="rounded-md border border-cyan-400 px-4 py-2 text-sm font-medium text-cyan-400 transition hover:bg-cyan-400 hover:text-[#07111f]"
          >
            LET&apos;S CONNECT
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="flex min-h-screen items-center px-6 pt-24">
        <div className="mx-auto w-full max-w-7xl">
          <p className="mb-6 text-sm font-semibold tracking-[0.3em] text-cyan-400">
            CLOUD • DEVOPS • PLATFORM • INFRASTRUCTURE • SRE • AUTOMATION • AI
          </p>

          <h1 className="mb-4 text-5xl font-bold tracking-tight md:text-7xl">
            MINAHIL IQBAL
          </h1>

          <h2 className="mb-8 max-w-4xl text-3xl font-semibold text-gray-300 md:text-5xl">
            I build and operate
            <span className="block text-cyan-400">
              reliable cloud systems.
            </span>
          </h2>

          <p className="mb-8 max-w-3xl text-lg leading-8 text-gray-400">
            Cloud & DevOps Engineer focused on cloud infrastructure, platform
            engineering, SRE, automation and AI-enabled operations. Experienced
            across production support, CI/CD, infrastructure as code,
            observability and cloud automation.
          </p>

          {/* SKILLS PREVIEW */}
          <div className="mb-10 flex max-w-4xl flex-wrap gap-3">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300"
              >
                {skill}
              </span>
            ))}
          </div>

          {/* MAIN ACTIONS */}
          <div className="flex flex-wrap gap-4">
            <Link
              href="/projects"
              className="rounded-lg bg-cyan-400 px-6 py-3 font-semibold text-[#07111f] transition hover:bg-cyan-300"
            >
              Explore My Projects
            </Link>

            <Link
              href="/journey"
              className="rounded-lg border border-gray-600 px-6 py-3 font-semibold transition hover:border-cyan-400 hover:text-cyan-400"
            >
              View My Journey
            </Link>

            <a
              href="/Minahil_Iqbal_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-gray-600 px-6 py-3 font-semibold transition hover:border-cyan-400 hover:text-cyan-400"
            >
              View Resume
            </a>
          </div>
        </div>
      </section>

      {/* EXPLORE */}
      <section className="border-t border-white/10 bg-[#091525] px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold tracking-[0.3em] text-cyan-400">
            EXPLORE
          </p>

          <h2 className="mt-4 text-3xl font-bold md:text-4xl">
            Explore my engineering work.
          </h2>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <Link
              href="/projects"
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition hover:border-cyan-400/50"
            >
              <p className="text-sm font-semibold text-cyan-400">
                PROJECTS
              </p>

              <h3 className="mt-3 text-xl font-bold">
                Engineering Projects
              </h3>

              <p className="mt-3 leading-7 text-gray-400">
                Cloud, automation, data engineering and reliability-focused
                project work.
              </p>

              <p className="mt-6 text-sm font-semibold text-cyan-400">
                View Projects →
              </p>
            </Link>

            <Link
              href="/skills"
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition hover:border-cyan-400/50"
            >
              <p className="text-sm font-semibold text-cyan-400">
                SKILLS
              </p>

              <h3 className="mt-3 text-xl font-bold">
                Technical Capabilities
              </h3>

              <p className="mt-3 leading-7 text-gray-400">
                Cloud platforms, infrastructure as code, containers,
                automation, observability and AI-enabled operations.
              </p>

              <p className="mt-6 text-sm font-semibold text-cyan-400">
                View Skills →
              </p>
            </Link>

            <Link
              href="/journey"
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition hover:border-cyan-400/50"
            >
              <p className="text-sm font-semibold text-cyan-400">
                JOURNEY
              </p>

              <h3 className="mt-3 text-xl font-bold">
                Professional Journey
              </h3>

              <p className="mt-3 leading-7 text-gray-400">
                My experience across Cloud, DevOps, automation, infrastructure
                and production operations.
              </p>

              <p className="mt-6 text-sm font-semibold text-cyan-400">
                View Journey →
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* CONTACT PREVIEW */}
      <section className="border-t border-white/10 px-6 py-20">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-sm font-semibold tracking-[0.3em] text-cyan-400">
            LET&apos;S CONNECT
          </p>

          <h2 className="mt-4 text-3xl font-bold md:text-5xl">
            Interested in working together?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
            Open to opportunities across Cloud, DevOps, Platform Engineering,
            Infrastructure, SRE, Automation and AI-enabled operations.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="rounded-lg bg-cyan-400 px-6 py-3 font-semibold text-[#07111f] transition hover:bg-cyan-300"
            >
              Contact Me
            </Link>

            <a
              href="https://www.linkedin.com/in/minahil-iqbal/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-white/20 px-6 py-3 font-semibold transition hover:border-cyan-400 hover:text-cyan-400"
            >
              LinkedIn
            </a>

            <a
              href="https://github.com/Minahil-dev"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-white/20 px-6 py-3 font-semibold transition hover:border-cyan-400 hover:text-cyan-400"
            >
              GitHub
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto max-w-7xl text-center text-sm text-gray-500">
          © 2026 Minahil Iqbal • Cloud & DevOps Engineer
        </div>
      </footer>
    </main>
  );
}