import Link from "next/link";

export default function CloudLabPage() {
  const labs = [
    {
      number: "01",
      category: "AWS • INFRASTRUCTURE AS CODE",
      title: "AWS Infrastructure with Terraform",
      status: "PLANNED",
      description:
        "Build a reusable AWS network foundation using Terraform, including VPC networking, public and private subnets, routing and security controls.",
      technologies: ["AWS", "Terraform", "VPC", "EC2", "IAM"],
      architecture:
        "Terraform → VPC → Subnets → Route Tables → Security Groups → EC2",
    },
    {
      number: "02",
      category: "KUBERNETES • PLATFORM ENGINEERING",
      title: "Kubernetes Application Deployment",
      status: "PLANNED",
      description:
        "Deploy a containerized application to Kubernetes and demonstrate deployments, services, configuration, health probes and troubleshooting.",
      technologies: [
        "Docker",
        "Kubernetes",
        "Minikube",
        "YAML",
        "Health Probes",
      ],
      architecture:
        "Docker Image → Deployment → Pods → Service → Health Checks",
    },
    {
      number: "03",
      category: "SRE • OBSERVABILITY",
      title: "Cloud-Native Observability Stack",
      status: "PLANNED",
      description:
        "Instrument a demo service and build an observability workflow for metrics, dashboards and actionable alerting.",
      technologies: [
        "OpenTelemetry",
        "Prometheus",
        "Grafana",
        "Alertmanager",
      ],
      architecture:
        "Application → OpenTelemetry → Prometheus → Grafana → Alertmanager",
    },
    {
      number: "04",
      category: "DEVOPS • CI/CD",
      title: "Automated CI/CD Pipeline",
      status: "PLANNED",
      description:
        "Create a GitHub Actions workflow that validates code, performs a production build and supports automated deployment.",
      technologies: [
        "GitHub Actions",
        "Git",
        "CI/CD",
        "Next.js",
        "Vercel",
      ],
      architecture:
        "Git Push → GitHub Actions → Build & Checks → Deployment",
    },
    {
      number: "05",
      category: "AI OPS • AUTOMATION",
      title: "AI-Assisted Alert Investigation",
      status: "PLANNED",
      description:
        "Prototype an AI-enabled operational workflow that works with sanitized alert information and runbook knowledge to assist human investigation.",
      technologies: [
        "Python",
        "AI Agents",
        "MCP",
        "Automation",
        "Runbooks",
      ],
      architecture:
        "Alert → Python → AI Agent / MCP → Knowledge → Human Validation",
    },
  ];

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

      {/* Hero */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl">

          <p className="text-sm font-semibold tracking-[0.3em] text-cyan-400">
            CLOUD ENGINEERING LAB
          </p>

          <h1 className="mt-5 max-w-4xl text-5xl font-bold md:text-7xl">
            Building skills through
            <span className="block text-cyan-400">
              hands-on engineering.
            </span>
          </h1>

          <p className="mt-8 max-w-3xl text-lg leading-8 text-gray-400">
            A growing collection of hands-on labs across cloud infrastructure,
            Kubernetes, DevOps automation, observability and AI-enabled
            operations.
          </p>

          <div className="mt-8 rounded-xl border border-yellow-400/20 bg-yellow-400/5 p-5">
            <p className="text-sm leading-6 text-gray-300">
              Labs marked <span className="font-semibold text-yellow-300">
                PLANNED
              </span> represent my engineering roadmap and will be updated with
              implementations, architecture diagrams and GitHub repositories as
              they are completed.
            </p>
          </div>

          {/* Labs */}
          <div className="mt-16 space-y-8">

            {labs.map((lab) => (
              <article
                key={lab.number}
                className="rounded-2xl border border-white/10 bg-[#091525] p-8 md:p-10"
              >

                <div className="flex flex-wrap items-start justify-between gap-5">

                  <div>
                    <p className="text-sm font-semibold tracking-[0.2em] text-cyan-400">
                      LAB {lab.number} • {lab.category}
                    </p>

                    <h2 className="mt-4 text-3xl font-bold">
                      {lab.title}
                    </h2>
                  </div>

                  <span className="rounded-full border border-yellow-400/30 bg-yellow-400/10 px-4 py-2 text-sm font-semibold text-yellow-300">
                    {lab.status}
                  </span>

                </div>

                <p className="mt-6 max-w-3xl leading-7 text-gray-400">
                  {lab.description}
                </p>

                {/* Architecture */}
                <div className="mt-8 rounded-xl border border-white/10 bg-black/20 p-5">

                  <p className="text-xs font-semibold tracking-[0.2em] text-gray-500">
                    TARGET ARCHITECTURE
                  </p>

                  <p className="mt-4 font-mono text-sm leading-7 text-cyan-300">
                    {lab.architecture}
                  </p>

                </div>

                {/* Technologies */}
                <div className="mt-7 flex flex-wrap gap-2">

                  {lab.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-gray-300"
                    >
                      {technology}
                    </span>
                  ))}

                </div>

              </article>
            ))}

          </div>

          <div className="mt-16 rounded-2xl border border-cyan-400/20 bg-cyan-400/5 p-8">

            <p className="text-sm font-semibold tracking-[0.2em] text-cyan-400">
              LAB PRINCIPLE
            </p>

            <h2 className="mt-4 text-2xl font-bold">
              Build it. Break it. Observe it. Improve it.
            </h2>

            <p className="mt-4 max-w-3xl leading-7 text-gray-400">
              Each completed lab will document the architecture, implementation,
              validation process, troubleshooting decisions and lessons learned,
              rather than simply listing technologies.
            </p>

          </div>

        </div>
      </section>

    </main>
  );
}