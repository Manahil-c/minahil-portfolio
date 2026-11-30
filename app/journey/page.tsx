import Link from "next/link";

export default function JourneyPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24">

        {/* BACK TO HOME */}
        <Link
          href="/"
          className="text-sm text-slate-400 transition hover:text-cyan-400"
        >
          ← Back to Home
        </Link>

        {/* HERO */}
        <p className="mt-16 text-sm font-semibold tracking-[0.25em] text-cyan-400">
          PROFESSIONAL JOURNEY
        </p>

        <h1 className="mt-5 max-w-4xl text-5xl font-bold md:text-7xl">
          Engineering, Automation &
          <span className="block text-cyan-400">
            Production Operations.
          </span>
        </h1>

        <p className="mt-8 max-w-3xl text-lg leading-8 text-slate-400">
          4+ years of combined experience across cloud infrastructure, DevOps,
          automation, production operations, technical support and
          reliability-focused engineering.
        </p>

        {/* CURRENT ROLE */}
        <div className="mt-24 border-t border-slate-800 pt-16">
          <p className="text-sm font-semibold tracking-[0.25em] text-cyan-400">
            CURRENT ROLE
          </p>

          <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900/50 p-8">
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-3xl font-bold">
                  Cloud DevOps & Automation Engineer
                </h2>

                <p className="mt-2 text-lg text-cyan-400">
                  Premier NX
                </p>
              </div>

              <span className="text-sm font-semibold text-emerald-400">
                CURRENT
              </span>
            </div>

            <div className="mt-8 space-y-4 text-slate-300">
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
                ✓ Perform incident investigation, troubleshooting and root-cause
                analysis across operational systems.
              </p>

              <p>
                ✓ Collaborate with US-based customer stakeholders and
                cross-functional engineering teams on technical requirements
                and operational challenges.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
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
                  className="rounded-full border border-slate-700 bg-slate-950 px-4 py-2 text-sm text-slate-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ENGINEERING EXPERIENCE */}
        <div className="mt-24 border-t border-slate-800 pt-16">
          <p className="text-sm font-semibold tracking-[0.25em] text-cyan-400">
            ENGINEERING EXPERIENCE
          </p>

          <h2 className="mt-4 text-3xl font-bold md:text-4xl">
            Core Engineering Areas
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">

            {/* CLOUD */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-7">
              <p className="text-sm font-semibold text-cyan-400">
                CLOUD
              </p>

              <h3 className="mt-3 text-xl font-bold">
                Infrastructure Engineering
              </h3>

              <p className="mt-4 leading-7 text-slate-400">
                Cloud infrastructure, infrastructure as code, deployment
                automation and multi-cloud engineering.
              </p>

              <p className="mt-6 text-sm font-medium leading-7 text-slate-300">
                AWS • Azure • GCP • OCI • Terraform • Azure Bicep • Docker •
                Kubernetes
              </p>
            </div>

            {/* RELIABILITY */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-7">
              <p className="text-sm font-semibold text-cyan-400">
                RELIABILITY
              </p>

              <h3 className="mt-3 text-xl font-bold">
                Production Operations
              </h3>

              <p className="mt-4 leading-7 text-slate-400">
                Alert investigation, incident response, observability,
                troubleshooting and root-cause analysis.
              </p>

              <p className="mt-6 text-sm font-medium leading-7 text-slate-300">
                Azure Monitor • CloudWatch • Nagios • Alerta • Prometheus •
                Grafana • Incident Response • RCA
              </p>
            </div>

            {/* AUTOMATION */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-7">
              <p className="text-sm font-semibold text-cyan-400">
                AUTOMATION
              </p>

              <h3 className="mt-3 text-xl font-bold">
                DevOps Automation
              </h3>

              <p className="mt-4 leading-7 text-slate-400">
                Automation-driven engineering workflows, CI/CD,
                infrastructure as code and operational tooling.
              </p>

              <p className="mt-6 text-sm font-medium leading-7 text-slate-300">
                Python • Bash • GitHub Actions • CI/CD • Terraform •
                Infrastructure as Code
              </p>
            </div>

          </div>
        </div>

        {/* CAREER HISTORY */}
        <div className="mt-24 border-t border-slate-800 pt-16">
          <p className="text-sm font-semibold tracking-[0.25em] text-cyan-400">
            CAREER HISTORY
          </p>

          <h2 className="mt-4 text-3xl font-bold md:text-4xl">
            Professional Experience
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-slate-400">
            My professional journey spans cloud engineering, DevOps,
            automation, infrastructure, technical support and production
            operations.
          </p>

          <div className="mt-10 space-y-5">

            {/* PREMIER NX */}
            <div className="rounded-2xl border border-cyan-500/30 bg-slate-900/50 p-6">
              <p className="text-sm font-semibold text-cyan-400">
                CURRENT
              </p>

              <h3 className="mt-2 text-xl font-bold">
                Premier NX
              </h3>

              <p className="mt-2 text-slate-400">
                Cloud DevOps & Automation Engineer
              </p>
            </div>

            {/* NEXCELL */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
              <h3 className="text-xl font-bold">
                NexCell Solutions
              </h3>

              <p className="mt-2 text-slate-400">
                Previous Professional Experience
              </p>
            </div>

            {/* SYSTEMS LIMITED */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
              <h3 className="text-xl font-bold">
                Systems Limited
              </h3>

              <p className="mt-2 text-slate-400">
                Previous Professional Experience
              </p>
            </div>

            {/* US APPAREL */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
              <h3 className="text-xl font-bold">
                US Apparel & Textiles
              </h3>

              <p className="mt-2 text-slate-400">
                Previous Professional Experience
              </p>
            </div>

          </div>

          {/* RESUME */}
          <div className="mt-10">
            <a
              href="/Minahil_Iqbal_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-xl bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              View Complete Resume →
            </a>
          </div>
        </div>

      </section>
    </main>
  );
}