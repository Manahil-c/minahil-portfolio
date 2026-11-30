import Link from "next/link";

export default function ExperiencePage() {
  return (
    <main className="min-h-screen bg-[#07111f] text-white">

      {/* Navigation */}
      <nav className="border-b border-white/10 bg-[#07111f]/95">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">

          <Link href="/" className="text-xl font-bold tracking-wider">
            MI<span className="text-cyan-400">.</span>
          </Link>

          <Link
            href="/"
            className="text-sm text-gray-300 transition hover:text-cyan-400"
          >
            ← Back to Home
          </Link>

        </div>
      </nav>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl">

          <p className="text-sm font-semibold tracking-[0.3em] text-cyan-400">
            PROFESSIONAL JOURNEY
          </p>

          <h1 className="mt-5 max-w-4xl text-5xl font-bold md:text-7xl">
            Engineering, automation &
            <span className="block text-cyan-400">
              Production Operations.
            </span>
          </h1>

          <p className="mt-8 max-w-3xl text-lg leading-8 text-gray-400">
            4+ years of combined experience across cloud infrastructure,
            DevOps, automation, production operations, technical support
            and reliability-focused engineering.
          </p>

          {/* Premier NX */}
          <article className="mt-16 rounded-2xl border border-cyan-400/20 bg-[#091525] p-8 md:p-10">

            <div className="flex flex-wrap justify-between gap-5">

              <div>
                <p className="text-sm font-semibold tracking-[0.2em] text-cyan-400">
                  CURRENT ROLE
                </p>

                <h2 className="mt-4 text-3xl font-bold">
                  Cloud DevOps & Automation Engineer
                </h2>

                <p className="mt-2 text-lg text-gray-400">
                  Premier NX
                </p>
              </div>

              <span className="h-fit rounded-full border border-green-400/30 bg-green-400/10 px-4 py-2 text-sm text-green-400">
                CURRENT
              </span>

            </div>

            <div className="mt-8 space-y-4 leading-7 text-gray-300">

              <p>
                ✓ Support cloud infrastructure, engineering workflows and
                production operations across cloud environments.
              </p>

              <p>
                ✓ Work with infrastructure automation, CI/CD, monitoring,
                troubleshooting and operational reliability.
              </p>

              <p>
                ✓ Investigate production alerts and incidents using monitoring,
                logging and operational tooling.
              </p>

              <p>
                ✓ Perform incident investigation, troubleshooting and
                root-cause analysis across operational systems.
              </p>

              <p>
                ✓ Collaborate with US-based customer stakeholders and
                cross-functional engineering teams on technical requirements
                and operational challenges.
              </p>

            </div>

            <div className="mt-8 flex flex-wrap gap-2">

              {[
                "Cloud Infrastructure",
                "DevOps",
                "Automation",
                "Production Operations",
                "Monitoring",
                "Incident Response",
                "CI/CD",
                "Python",
              ].map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-gray-300"
                >
                  {skill}
                </span>
              ))}

            </div>

          </article>

          {/* Engineering focus */}
          <section className="mt-16">

            <p className="text-sm font-semibold tracking-[0.25em] text-cyan-400">
              ENGINEERING EXPERIENCE
            </p>

            <div className="mt-8 grid gap-6 md:grid-cols-3">

              <div className="rounded-xl border border-white/10 bg-[#091525] p-6">
                <p className="text-sm font-semibold text-cyan-400">
                  CLOUD
                </p>

                <h3 className="mt-3 text-xl font-bold">
                  Infrastructure Engineering
                </h3>

                <p className="mt-4 leading-7 text-gray-400">
                  Cloud infrastructure, infrastructure as code, deployment
                  automation and multi-cloud engineering.
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#091525] p-6">
                <p className="text-sm font-semibold text-cyan-400">
                  RELIABILITY
                </p>

                <h3 className="mt-3 text-xl font-bold">
                  Production Operations
                </h3>

                <p className="mt-4 leading-7 text-gray-400">
                  Alert investigation, incident response, observability,
                  troubleshooting and root-cause analysis.
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#091525] p-6">
                <p className="text-sm font-semibold text-cyan-400">
                  AUTOMATION
                </p>

                <h3 className="mt-3 text-xl font-bold">
                  DevOps Automation
                </h3>

                <p className="mt-4 leading-7 text-gray-400">
                  Python, Bash, CI/CD, Terraform and automation-driven
                  operational workflows.
                </p>
              </div>

            </div>

          </section>

          {/* Previous experience placeholder */}
          <section className="mt-16 rounded-2xl border border-white/10 bg-white/[0.03] p-8">

            <p className="text-sm font-semibold tracking-[0.2em] text-cyan-400">
              COMPLETE CAREER HISTORY
            </p>

            <h2 className="mt-4 text-2xl font-bold">
              Previous Professional Experience
            </h2>

            <p className="mt-4 max-w-3xl leading-7 text-gray-400">
              Earlier experience includes roles with NexCell Solutions,
              Systems Limited and US Apparel & Textiles. Detailed role history
              and responsibilities are available in my resume.
            </p>

            <a
              href="/Minahil_Iqbal_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex rounded-lg border border-cyan-400 px-5 py-3 font-semibold text-cyan-400 transition hover:bg-cyan-400 hover:text-[#07111f]"
            >
              View Complete Resume →
            </a>

          </section>

        </div>
      </section>

    </main>
  );
}