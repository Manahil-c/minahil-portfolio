import Link from "next/link";

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-[#07111f] text-white">

      {/* Simple top navigation */}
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

      {/* Projects introduction */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl">

          <p className="mb-4 text-sm font-semibold tracking-[0.3em] text-cyan-400">
            ENGINEERING PORTFOLIO
          </p>

          <h1 className="max-w-4xl text-5xl font-bold tracking-tight md:text-7xl">
            Projects that demonstrate
            <span className="block text-cyan-400">
              engineering in practice.
            </span>
          </h1>

          <p className="mt-8 max-w-3xl text-lg leading-8 text-gray-400">
            A collection of cloud, DevOps, automation, platform engineering,
            reliability and data engineering projects focused on solving
            practical infrastructure and operational problems.
          </p>

          {/* Project 01 */}
          <div className="mt-16 rounded-2xl border border-cyan-400/20 bg-[#091525] p-8 md:p-10">

            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

              <p className="text-sm font-semibold tracking-[0.2em] text-cyan-400">
                PROJECT 01 • AZURE • DATA AUTOMATION
              </p>

              <span className="rounded-full border border-green-400/30 bg-green-400/10 px-4 py-2 text-sm text-green-400">
                VALIDATED
              </span>

            </div>

            <h2 className="text-3xl font-bold md:text-4xl">
              Alerta PostgreSQL → Snowflake ETL
            </h2>

            <p className="mt-5 max-w-3xl leading-7 text-gray-400">
              Python-based Azure Function for incrementally moving operational
              alert data from PostgreSQL into Snowflake through RAW, STAGING and
              CURATED data layers.
            </p>

            {/* Architecture */}
            <div className="mt-10">

              <p className="mb-5 text-xs font-semibold tracking-[0.25em] text-gray-500">
                HIGH-LEVEL ARCHITECTURE
              </p>

              <div className="grid items-center gap-3 md:grid-cols-9">

                <div className="rounded-lg border border-white/10 bg-white/5 p-4 text-center">
                  PostgreSQL
                </div>

                <div className="text-center text-cyan-400">→</div>

                <div className="rounded-lg border border-cyan-400/30 bg-cyan-400/10 p-4 text-center">
                  Azure Function
                </div>

                <div className="text-center text-cyan-400">→</div>

                <div className="rounded-lg border border-white/10 bg-white/5 p-4 text-center">
                  RAW
                </div>

                <div className="text-center text-cyan-400">→</div>

                <div className="rounded-lg border border-white/10 bg-white/5 p-4 text-center">
                  STAGING
                </div>

                <div className="text-center text-cyan-400">→</div>

                <div className="rounded-lg border border-white/10 bg-white/5 p-4 text-center">
                  CURATED
                </div>

              </div>

            </div>

            {/* What it demonstrates */}
            <div className="mt-10 grid gap-6 md:grid-cols-3">

              <div className="rounded-xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm font-semibold text-cyan-400">
                  AUTOMATION
                </p>
                <p className="mt-3 text-sm leading-6 text-gray-400">
                  Timer-triggered processing and incremental data movement.
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm font-semibold text-cyan-400">
                  DATA ENGINEERING
                </p>
                <p className="mt-3 text-sm leading-6 text-gray-400">
                  PostgreSQL extraction with Snowflake RAW, STAGING and CURATED
                  layers.
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm font-semibold text-cyan-400">
                  RELIABILITY
                </p>
                <p className="mt-3 text-sm leading-6 text-gray-400">
                  Incremental watermarks, operational logging and data
                  validation.
                </p>
              </div>

            </div>

            {/* Technology badges */}
            <div className="mt-8 flex flex-wrap gap-2">

              {[
                "Python",
                "Azure Functions",
                "PostgreSQL",
                "Snowflake",
                "ETL",
                "Automation",
                "Monitoring",
              ].map((technology) => (
                <span
                  key={technology}
                  className="rounded-md border border-white/10 px-3 py-2 text-sm text-gray-300"
                >
                  {technology}
                </span>
              ))}

            </div>
              <div className="mt-8">
            <Link
            href="/projects/alerta-etl"
            className="inline-flex items-center rounded-lg bg-cyan-400 px-5 py-3 font-semibold text-[#07111f] transition hover:bg-cyan-300"
            >
             View Full Case Study →
            </Link>
          </div>
          </div>

          {/* Future project placeholders */}
          <div className="mt-8 grid gap-6 md:grid-cols-2">

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8">
              <p className="text-sm font-semibold text-cyan-400">
                CLOUD LAB • PLANNED
              </p>

              <h2 className="mt-4 text-2xl font-bold">
                AWS Infrastructure with Terraform
              </h2>

              <p className="mt-4 leading-7 text-gray-400">
                Infrastructure-as-code lab covering network architecture,
                subnets, routing, security controls and automated AWS
                provisioning.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8">
              <p className="text-sm font-semibold text-cyan-400">
                PLATFORM LAB • PLANNED
              </p>

              <h2 className="mt-4 text-2xl font-bold">
                Kubernetes & Observability
              </h2>

              <p className="mt-4 leading-7 text-gray-400">
                Container deployment and reliability lab incorporating
                Kubernetes, health checks, Prometheus, Grafana and alerting.
              </p>
            </div>

          </div>

        </div>
      </section>

    </main>
  );
}