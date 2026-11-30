import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#07111f] text-white">
      {/* TOP NAVIGATION */}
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

      {/* ABOUT HERO */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold tracking-[0.3em] text-cyan-400">
            ABOUT ME
          </p>

          <h1 className="mt-5 max-w-4xl text-5xl font-bold tracking-tight md:text-7xl">
            Engineering reliable systems
            <span className="block text-cyan-400">
              beyond just deployment.
            </span>
          </h1>

          <p className="mt-8 max-w-3xl text-lg leading-8 text-gray-400">
            I&apos;m Minahil Iqbal, a Cloud & DevOps Engineer with 4+ years of
            combined experience across cloud infrastructure, DevOps,
            automation, production operations and technical support.
          </p>

          {/* ABOUT CONTENT */}
          <div className="mt-16 grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold">
                Cloud, automation & reliability.
              </h2>

              <p className="mt-6 leading-8 text-gray-400">
                My technical background spans cloud infrastructure,
                infrastructure as code, CI/CD, containerization, automation,
                monitoring, incident investigation and production
                troubleshooting.
              </p>

              <p className="mt-5 leading-8 text-gray-400">
                My primary cloud experience is across AWS and Azure, with
                additional exposure to Google Cloud Platform and Oracle Cloud
                Infrastructure.
              </p>

              <p className="mt-5 leading-8 text-gray-400">
                I&apos;m developing my engineering direction toward Platform
                Engineering, Infrastructure Engineering, SRE, Automation
                Engineering and AI-enabled cloud operations.
              </p>
            </div>

            {/* QUICK FACTS */}
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-white/10 bg-white/5 p-6">
                <p className="text-4xl font-bold text-cyan-400">4+</p>
                <p className="mt-2 text-sm text-gray-400">
                  Years Combined Experience
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-6">
                <p className="text-4xl font-bold text-cyan-400">4</p>
                <p className="mt-2 text-sm text-gray-400">
                  Cloud Platforms
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-6">
                <p className="font-bold">Multi-Cloud</p>

                <p className="mt-2 text-sm text-cyan-400">
                  AWS • Azure • GCP • OCI
                </p>

                <p className="mt-2 text-sm text-gray-400">
                  Cloud infrastructure and operations
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-6">
                <p className="font-bold">Engineering Focus</p>

                <p className="mt-2 text-sm text-cyan-400">
                  Cloud • DevOps • Platform • SRE
                </p>

                <p className="mt-2 text-sm text-gray-400">
                  Infrastructure • Automation • AI Ops
                </p>
              </div>
            </div>
          </div>

          {/* ENGINEERING DIRECTION */}
          <div className="mt-20 rounded-2xl border border-cyan-400/20 bg-cyan-400/5 p-8">
            <p className="text-sm font-semibold tracking-[0.2em] text-cyan-400">
              ENGINEERING DIRECTION
            </p>

            <h2 className="mt-4 text-3xl font-bold">
              Cloud → Platform → Reliability → Intelligent Operations
            </h2>

            <p className="mt-5 max-w-4xl leading-7 text-gray-400">
              My focus is evolving toward platform engineering and SRE,
              combining cloud infrastructure, automation, observability and
              AI-assisted operational workflows while continuing to deepen
              hands-on AWS, Azure and Kubernetes experience.
            </p>
          </div>

          {/* NEXT LINKS */}
          <div className="mt-16 flex flex-wrap gap-4">
            <Link
              href="/skills"
              className="rounded-lg bg-cyan-400 px-6 py-3 font-semibold text-[#07111f] transition hover:bg-cyan-300"
            >
              View My Skills →
            </Link>

            <Link
              href="/journey"
              className="rounded-lg border border-white/20 px-6 py-3 font-semibold transition hover:border-cyan-400 hover:text-cyan-400"
            >
              View My Journey →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}