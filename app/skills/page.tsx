import Link from "next/link";

export default function SkillsPage() {
  const skillGroups = [
    {
      title: "Primary Cloud",
      level: "HANDS-ON",
      items: ["AWS", "Azure"],
      description:
        "Cloud infrastructure, deployment, automation, monitoring and operational workflows.",
    },
    {
      title: "Additional Cloud Exposure",
      level: "EXPOSURE",
      items: ["GCP", "OCI"],
      description:
        "Multi-cloud familiarity and continued development across additional cloud platforms.",
    },
    {
      title: "Infrastructure as Code",
      level: "HANDS-ON",
      items: ["Terraform", "Azure Bicep"],
      description:
        "Infrastructure configuration, repeatable deployments and environment-specific cloud configuration.",
    },
    {
      title: "Containers & Platform",
      level: "HANDS-ON + LAB",
      items: ["Docker", "Kubernetes", "AKS", "Minikube"],
      description:
        "Containerization, AKS deployment and hands-on Kubernetes concepts and troubleshooting.",
    },
    {
      title: "CI/CD & Delivery",
      level: "HANDS-ON",
      items: ["GitHub Actions", "Azure DevOps", "Git"],
      description:
        "Automated build, validation and deployment workflows with source-control integration.",
    },
    {
      title: "Automation & Scripting",
      level: "HANDS-ON",
      items: ["Python", "Bash", "REST APIs"],
      description:
        "Operational automation, cloud scripting, ETL workflows and API-driven integration.",
    },
    {
      title: "Observability & Operations",
      level: "WORK + LAB",
      items: [
        "Azure Monitor",
        "CloudWatch",
        "Prometheus",
        "Grafana",
        "OpenTelemetry",
        "Nagios",
      ],
      description:
        "Monitoring, alert investigation, production troubleshooting, metrics and observability practices.",
    },
    {
      title: "Data & Serverless",
      level: "PROJECT EXPERIENCE",
      items: [
        "PostgreSQL",
        "Snowflake",
        "Azure Functions",
        "ETL",
      ],
      description:
        "Serverless data processing, incremental ETL, validation and cloud data workflows.",
    },
    {
      title: "AI-Enabled Operations",
      level: "DEVELOPING FOCUS",
      items: [
        "AI Agents",
        "MCP",
        "Operational Automation",
        "AI Ops",
      ],
      description:
        "Exploring intelligent operational workflows that combine cloud engineering, automation and AI-assisted investigation.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#07111f] text-white">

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
            TECHNICAL CAPABILITIES
          </p>

          <h1 className="mt-5 max-w-4xl text-5xl font-bold md:text-7xl">
            Technologies I use to
            <span className="block text-cyan-400">
              build & operate systems.
            </span>
          </h1>

          <p className="mt-8 max-w-3xl text-lg leading-8 text-gray-400">
            My technical background spans cloud infrastructure, DevOps,
            platform engineering, automation, production operations,
            observability and AI-enabled operational workflows.
          </p>

          <div className="mt-16 grid gap-6 md:grid-cols-2">

            {skillGroups.map((group) => (
              <article
                key={group.title}
                className="rounded-2xl border border-white/10 bg-[#091525] p-7"
              >

                <div className="flex flex-wrap items-start justify-between gap-4">

                  <h2 className="text-2xl font-bold">
                    {group.title}
                  </h2>

                  <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                    {group.level}
                  </span>

                </div>

                <p className="mt-4 leading-7 text-gray-400">
                  {group.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">

                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-gray-300"
                    >
                      {skill}
                    </span>
                  ))}

                </div>

              </article>
            ))}

          </div>

          <div className="mt-16 rounded-2xl border border-cyan-400/20 bg-cyan-400/5 p-8">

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

        </div>
      </section>

    </main>
  );
}