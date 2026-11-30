import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#07111f] text-white">
      {/* NAVIGATION */}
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

      {/* CONTACT HERO */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold tracking-[0.3em] text-cyan-400">
            LET&apos;S CONNECT
          </p>

          <h1 className="mt-5 max-w-4xl text-5xl font-bold tracking-tight md:text-7xl">
            Let&apos;s build reliable
            <span className="block text-cyan-400">
              systems together.
            </span>
          </h1>

          <p className="mt-8 max-w-3xl text-lg leading-8 text-gray-400">
            Open to opportunities across Cloud Engineering, DevOps, Platform
            Engineering, Infrastructure Engineering, SRE, Automation and
            AI-enabled operations.
          </p>

          {/* CONTACT CARDS */}
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {/* EMAIL */}
            <a
              href="mailto:minahiliqbal02@gmail.com"
              className="rounded-2xl border border-white/10 bg-[#091525] p-7 transition hover:border-cyan-400/50"
            >
              <p className="text-sm font-semibold text-cyan-400">
                EMAIL
              </p>

              <h2 className="mt-4 text-2xl font-bold">
                Get in touch
              </h2>

              <p className="mt-3 text-gray-400">
                minahiliqbal02@gmail.com
              </p>

              <p className="mt-6 font-semibold text-cyan-400">
                Send Email →
              </p>
            </a>

            {/* LINKEDIN */}
            <a
              href="https://www.linkedin.com/in/minahil-iqbal/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-white/10 bg-[#091525] p-7 transition hover:border-cyan-400/50"
            >
              <p className="text-sm font-semibold text-cyan-400">
                LINKEDIN
              </p>

              <h2 className="mt-4 text-2xl font-bold">
                Professional Network
              </h2>

              <p className="mt-3 text-gray-400">
                Connect with me on LinkedIn.
              </p>

              <p className="mt-6 font-semibold text-cyan-400">
                View LinkedIn →
              </p>
            </a>

            {/* GITHUB */}
            <a
              href="https://github.com/Minahil-dev"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-white/10 bg-[#091525] p-7 transition hover:border-cyan-400/50"
            >
              <p className="text-sm font-semibold text-cyan-400">
                GITHUB
              </p>

              <h2 className="mt-4 text-2xl font-bold">
                Engineering Work
              </h2>

              <p className="mt-3 text-gray-400">
                Explore my repositories and engineering projects.
              </p>

              <p className="mt-6 font-semibold text-cyan-400">
                View GitHub →
              </p>
            </a>

            {/* RESUME */}
            <a
              href="/Minahil_Iqbal_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-white/10 bg-[#091525] p-7 transition hover:border-cyan-400/50"
            >
              <p className="text-sm font-semibold text-cyan-400">
                RESUME
              </p>

              <h2 className="mt-4 text-2xl font-bold">
                Professional Resume
              </h2>

              <p className="mt-3 text-gray-400">
                View my complete professional experience and technical
                background.
              </p>

              <p className="mt-6 font-semibold text-cyan-400">
                View Resume →
              </p>
            </a>
          </div>

          {/* OPPORTUNITIES */}
          <div className="mt-20 rounded-2xl border border-cyan-400/20 bg-cyan-400/5 p-8">
            <p className="text-sm font-semibold tracking-[0.2em] text-cyan-400">
              OPPORTUNITIES
            </p>

            <h2 className="mt-4 text-3xl font-bold">
              Roles I&apos;m interested in
            </h2>

            <div className="mt-6 flex flex-wrap gap-3">
              {[
                "Cloud Engineer",
                "DevOps Engineer",
                "Platform Engineer",
                "Infrastructure Engineer",
                "Site Reliability Engineer",
                "Automation Engineer",
                "AI-Enabled Cloud Operations",
              ].map((role) => (
                <span
                  key={role}
                  className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300"
                >
                  {role}
                </span>
              ))}
            </div>
          </div>

          {/* BACK HOME */}
          <div className="mt-16 border-t border-white/10 pt-8">
            <Link
              href="/"
              className="font-semibold text-cyan-400 transition hover:text-cyan-300"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}