import Link from "next/link";

export default function AlertaETLPage() {
  return (
    <main className="min-h-screen bg-[#07111f] text-white">

      <nav className="border-b border-white/10 bg-[#07111f]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-xl font-bold">
            MI<span className="text-cyan-400">.</span>
          </Link>

          <Link
            href="/projects"
            className="text-sm text-gray-300 hover:text-cyan-400"
          >
            ← Back to Projects
          </Link>
        </div>
      </nav>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">

          <p className="text-sm font-semibold tracking-[0.3em] text-cyan-400">
            AZURE • PYTHON • DATA ENGINEERING
          </p>

          <h1 className="mt-5 max-w-4xl text-5xl font-bold md:text-7xl">
            Alerta PostgreSQL
            <span className="block text-cyan-400">
              → Snowflake ETL
            </span>
          </h1>

          <p className="mt-8 max-w-3xl text-lg leading-8 text-gray-400">
            A Python-based Azure Function developed in the Lab environment
            for incrementally moving Alerta operational data from PostgreSQL
            into Snowflake through RAW, STAGING and CURATED data layers.
          </p>

          {/* PROJECT STATUS */}

          <div className="mt-10 flex flex-wrap gap-3">
            {[
              "Python",
              "Azure Functions",
              "PostgreSQL",
              "Snowflake",
              "ETL",
              "Incremental Processing",
            ].map((item) => (
              <span
                key={item}
                className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300"
              >
                {item}
              </span>
            ))}
          </div>

          {/* PROBLEM */}

          <section className="mt-24">
            <p className="text-sm font-semibold tracking-[0.25em] text-cyan-400">
              01 / PROBLEM
            </p>

            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Creating a reliable operational data pipeline.
            </h2>

            <p className="mt-6 max-w-4xl leading-8 text-gray-400">
              Operational alert data stored in PostgreSQL required a repeatable
              process for moving new records into Snowflake for downstream
              processing and curated analysis. The pipeline needed incremental
              processing so that previously processed records would not need
              to be loaded again on every scheduled execution.
            </p>
          </section>

          {/* ARCHITECTURE */}

          <section className="mt-24">
            <p className="text-sm font-semibold tracking-[0.25em] text-cyan-400">
              02 / ARCHITECTURE
            </p>

            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              End-to-end data flow.
            </h2>

            <div className="mt-10 grid items-center gap-3 md:grid-cols-9">

              <div className="rounded-xl border border-white/10 bg-white/5 p-5 text-center">
                PostgreSQL
              </div>

              <div className="text-center text-cyan-400">→</div>

              <div className="rounded-xl border border-cyan-400/30 bg-cyan-400/10 p-5 text-center">
                Azure Function
              </div>

              <div className="text-center text-cyan-400">→</div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-5 text-center">
                RAW
              </div>

              <div className="text-center text-cyan-400">→</div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-5 text-center">
                STAGING
              </div>

              <div className="text-center text-cyan-400">→</div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-5 text-center">
                CURATED
              </div>

            </div>
          </section>

          {/* IMPLEMENTATION */}

          <section className="mt-24">
            <p className="text-sm font-semibold tracking-[0.25em] text-cyan-400">
              03 / IMPLEMENTATION
            </p>

            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              How the pipeline works.
            </h2>

            <div className="mt-10 grid gap-5 md:grid-cols-2">

              {[
                [
                  "Python Azure Function",
                  "Implemented the PostgreSQL ETL as a separate Python Azure Function inside the existing Lab Function App.",
                ],
                [
                  "Scheduled Processing",
                  "Configured timer-based execution so the ETL can run automatically on its configured schedule.",
                ],
                [
                  "Incremental Watermark",
                  "Uses incremental processing to retrieve new records rather than repeatedly processing the complete dataset.",
                ],
                [
                  "Snowflake Layers",
                  "Moves data through RAW, STAGING and CURATED layers to separate ingestion, transformation and curated output.",
                ],
              ].map(([title, description]) => (
                <div
                  key={title}
                  className="rounded-xl border border-white/10 bg-[#091525] p-6"
                >
                  <h3 className="text-xl font-bold text-cyan-400">
                    {title}
                  </h3>

                  <p className="mt-4 leading-7 text-gray-400">
                    {description}
                  </p>
                </div>
              ))}

            </div>
          </section>

          {/* VALIDATION */}

          <section className="mt-24">
            <p className="text-sm font-semibold tracking-[0.25em] text-cyan-400">
              04 / VALIDATION
            </p>

            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Verifying the data end-to-end.
            </h2>

            <p className="mt-6 max-w-4xl leading-8 text-gray-400">
              Validation included comparing source records in PostgreSQL with
              Snowflake CURATED results. For a validated eight-alert batch,
              all eight alert IDs were confirmed in the CURATED layer exactly
              once, with no rejected records in that validated batch.
            </p>

            <div className="mt-10 grid gap-5 md:grid-cols-3">

              <div className="rounded-xl border border-white/10 bg-white/5 p-6">
                <p className="text-3xl font-bold text-cyan-400">
                  8 / 8
                </p>
                <p className="mt-2 text-gray-400">
                  Validated source records
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-6">
                <p className="text-3xl font-bold text-cyan-400">
                  1×
                </p>
                <p className="mt-2 text-gray-400">
                  Each validated alert ID
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-6">
                <p className="text-3xl font-bold text-cyan-400">
                  0
                </p>
                <p className="mt-2 text-gray-400">
                  Rejected records in validated batch
                </p>
              </div>

            </div>
          </section>

          {/* RELIABILITY */}

          <section className="mt-24">
            <p className="text-sm font-semibold tracking-[0.25em] text-cyan-400">
              05 / RELIABILITY
            </p>

            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Operational behavior.
            </h2>

            <div className="mt-8 space-y-4 text-gray-300">
              <p>✓ Scheduled timer-triggered execution</p>
              <p>✓ Incremental processing using watermarks</p>
              <p>✓ Operational execution logging</p>
              <p>✓ Successful handling when no new records are available</p>
              <p>✓ Source-to-curated validation</p>
            </div>
          </section>
                        {/* OUTCOME */}

          <section className="mt-24">
            <p className="text-sm font-semibold tracking-[0.25em] text-cyan-400">
              06 / OUTCOME
            </p>

            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Engineering outcome.
            </h2>

            <p className="mt-6 max-w-4xl leading-8 text-gray-400">
              The Lab implementation established a scheduled,
              incremental PostgreSQL-to-Snowflake data pipeline and
              demonstrated successful end-to-end movement of operational
              alert data through RAW, STAGING and CURATED layers.
            </p>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              <div className="rounded-xl border border-white/10 bg-white/5 p-6">
                <p className="text-sm font-semibold text-cyan-400">
                  AUTOMATED
                </p>
                <p className="mt-3 leading-7 text-gray-400">
                  Timer-triggered execution reduces the need for manual
                  ETL runs.
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-6">
                <p className="text-sm font-semibold text-cyan-400">
                  INCREMENTAL
                </p>
                <p className="mt-3 leading-7 text-gray-400">
                  Watermark-based processing focuses each run on newly
                  available records.
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-6">
                <p className="text-sm font-semibold text-cyan-400">
                  VALIDATED
                </p>
                <p className="mt-3 leading-7 text-gray-400">
                  Source-to-curated checks confirmed successful processing
                  for the validated eight-alert batch.
                </p>
              </div>
            </div>
          </section>
          {/* IMPORTANT SCOPE */}

          <section className="mt-24 rounded-2xl border border-yellow-400/20 bg-yellow-400/5 p-8">

            <p className="text-sm font-semibold tracking-[0.2em] text-yellow-300">
              PROJECT SCOPE
            </p>

            <p className="mt-4 max-w-4xl leading-7 text-gray-300">
              This portfolio case study represents work performed and validated
              in the Lab environment. It should not be interpreted as evidence
              of an independent production deployment.
            </p>

          </section>

          <div className="mt-20 border-t border-white/10 pt-8">
            <Link
              href="/projects"
              className="font-semibold text-cyan-400 hover:text-cyan-300"
            >
              ← Back to all projects
            </Link>
          </div>

        </div>
      </section>

    </main>
  );
}