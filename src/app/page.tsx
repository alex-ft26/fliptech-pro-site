"use client";

import Image from "next/image";
import { motion, useAnimationControls, useInView } from "framer-motion";
import { useEffect, useRef } from "react";

const bentoScreens = [
  {
    src: "/Screenshot_2026-03-13_at_4.43.42_AM-026dcada-7af7-41d9-bc81-925b030f7b21.png",
    label: "Engineering",
  },
  {
    src: "/Screenshot_2026-03-13_at_4.42.53_AM-d057f534-9d90-447a-af6a-3524042a084f.png",
    label: "Mission Control",
  },
  {
    src: "/Screenshot_2026-03-13_at_4.44.00_AM-9d2fc769-48a2-49d7-9299-f98a2b05c6cd.png",
    label: "Data",
  },
  {
    src: "/Screenshot_2026-03-13_at_4.43.50_AM-fffe6e3e-67f9-4f5d-8529-debd358ccfe0.png",
    label: "Social Media",
  },
  {
    src: "/Screenshot_2026-03-13_at_4.43.29_AM-af0d5538-9873-4afe-9ff8-4c8da8c4f5af.png",
    label: "Sales",
  },
  {
    src: "/Screenshot_2026-03-13_at_4.43.22_AM-87a99139-5c26-4fd0-81f4-d0dfb0b291e1.png",
    label: "Research",
  },
];

function Hero() {
  const controls = useAnimationControls();

  useEffect(() => {
    async function runSequence() {
      await controls.start("chatIn");
      await controls.start("chatGlow");
      await controls.start("lightSweep");
      await controls.start("swapToBento");
    }

    runSequence();
  }, [controls]);

  return (
    <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden bg-gradient-to-b from-black via-[#050509] to-black px-6 py-16 text-zinc-50">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(120,119,198,0.35),transparent_55%),radial-gradient(circle_at_bottom,_rgba(16,185,129,0.22),transparent_55%)]" />

      <div className="relative z-10 flex w-full max-w-6xl flex-col gap-16 md:flex-row md:items-center">
        <div className="flex-1 space-y-6">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-400">
            FlipTech Pro
          </p>
          <h1 className="text-balance text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">
            Where{" "}
            <span className="bg-gradient-to-r from-sky-400 via-violet-400 to-emerald-300 bg-clip-text text-transparent">
              vision
            </span>{" "}
            meets{" "}
            <span className="bg-gradient-to-r from-emerald-300 to-sky-400 bg-clip-text text-transparent">
              velocity
            </span>
            .
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            Operational AI systems that deploy coordinated AI teams inside your
            workflows — so your team focuses on strategy while the system
            handles execution.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button className="rounded-full bg-sky-500 px-6 py-2.5 text-sm font-medium text-black shadow-[0_0_40px_rgba(56,189,248,0.45)] transition hover:bg-sky-400">
              Book demo
            </button>
            <span className="text-sm text-zinc-500">
              Operational AI teams for marketing, sales, ops & beyond.
            </span>
          </div>
        </div>

        <div className="relative flex-1">
          <motion.div
            variants={{
              initial: { opacity: 0, y: 16, scale: 0.98 },
              chatIn: { opacity: 1, y: 0, scale: 1 },
              chatGlow: { boxShadow: "0 0 0px rgba(125,211,252,0)" },
              lightSweep: { opacity: 1 },
              swapToBento: { opacity: 0, y: -8 },
            }}
            initial="initial"
            animate={controls}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative mx-auto flex max-w-md items-center justify-between rounded-2xl border border-zinc-800 bg-zinc-900/80 px-4 py-3 backdrop-blur"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-sky-500 to-violet-400 text-xs font-semibold text-black">
                FT
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-zinc-50">
                  Let&apos;s get started.
                </p>
                <p className="text-xs text-zinc-500">
                  FlipTech Pro is ready to deploy an AI team for your ops.
                </p>
              </div>
            </div>
            <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
              Live
            </span>

            <motion.div
              variants={{
                initial: { opacity: 0 },
                chatIn: { opacity: 0 },
                chatGlow: {
                  opacity: 0,
                  transition: { duration: 0.001 },
                },
                lightSweep: {
                  opacity: 1,
                  transition: { duration: 0.001 },
                },
              }}
              className="pointer-events-none absolute inset-0 rounded-2xl ring-2 ring-sky-400/60 ring-offset-2 ring-offset-zinc-900/80"
            />

            <motion.div
              variants={{
                initial: { x: "-120%", opacity: 0 },
                chatIn: { x: "-120%", opacity: 0 },
                chatGlow: { x: "-120%", opacity: 0 },
                lightSweep: {
                  x: "120%",
                  opacity: 1,
                  transition: { duration: 1.3, ease: "easeInOut" },
                },
                swapToBento: { opacity: 0 },
              }}
              className="pointer-events-none absolute inset-y-[-40%] left-0 w-1/2 bg-gradient-to-r from-transparent via-sky-400/80 to-transparent blur-2xl"
            />
          </motion.div>

          <motion.div
            variants={{
              initial: { opacity: 0, y: 16, scale: 0.98 },
              chatIn: { opacity: 0, y: 16, scale: 0.98 },
              chatGlow: { opacity: 0, y: 16, scale: 0.98 },
              lightSweep: { opacity: 0, y: 16, scale: 0.98 },
              swapToBento: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { duration: 0.7, ease: "easeOut" },
              },
            }}
            initial="initial"
            animate={controls}
            className="pointer-events-auto mt-6 grid grid-cols-2 gap-4 md:mt-10"
          >
            {bentoScreens.map((item) => (
              <motion.div
                key={item.src}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="group relative overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-900/60 p-3 shadow-[0_0_40px_rgba(15,23,42,0.7)]"
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-sky-500/0 via-violet-500/5 to-emerald-400/0 opacity-0 transition group-hover:opacity-100" />
                <div className="relative aspect-video overflow-hidden rounded-xl bg-zinc-900/80">
                  <Image
                    src={item.src}
                    alt={item.label}
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between text-xs text-zinc-400">
                  <span>{item.label}</span>
                  <span className="rounded-full bg-zinc-800/80 px-2 py-0.5 text-[10px] text-zinc-300">
                    AI Team View
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-10% 0px" });

  const lines = [
    "FlipTech Pro is an operational AI partner focused on deployment, not prototypes.",
    "We design AI teams that live inside your workflows — marketing, operations, sales, and product.",
    "The goal is simple: give your team more capacity without adding more headcount.",
  ];

  return (
    <section
      ref={ref}
      className="relative border-t border-zinc-800 bg-black px-6 py-24 text-zinc-50"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(129,140,248,0.22),transparent_55%)]" />
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col gap-8 md:flex-row">
        <div className="flex-1 space-y-3">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-400">
            About FlipTech Pro
          </p>
          <h2 className="text-balance text-3xl font-semibold leading-tight md:text-4xl">
            A warm partner in a high-velocity AI world.
          </h2>
        </div>
        <div className="flex-1 space-y-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
          {lines.map((line, index) => (
            <motion.p
              key={line}
              initial={{ opacity: 0, y: 8 }}
              animate={
                isInView
                  ? {
                      opacity: 1,
                      y: 0,
                      transition: {
                        delay: 0.15 * index,
                        duration: 0.5,
                        ease: "easeOut",
                      },
                    }
                  : { opacity: 0, y: 8 }
              }
            >
              {line}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-zinc-50">
      <Hero />
      <AboutSection />
      <TrustSection />
      <PositioningSection />
      <CapabilitiesSection />
      <TeamsSection />
      <CommandCenterSection />
      <DifferentiationSection />
      <SecuritySection />
      <ProcessSection />
      <CaseStudiesSection />
      <ResourcesSection />
      <WhyNowSection />
      <PricingSection />
      <RoiSection />
      <TestimonialsSection />
      <FaqSection />
      <FinalCtaSection />
    </div>
  );
}

function SectionShell({
  eyebrow,
  title,
  kicker,
  children,
}: {
  eyebrow?: string;
  title: string;
  kicker?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-zinc-900 bg-black px-6 py-20 text-zinc-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 lg:flex-row">
        <div className="max-w-md space-y-3">
          {eyebrow && (
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
              {eyebrow}
            </p>
          )}
          <h2 className="text-balance text-3xl font-semibold leading-tight md:text-4xl">
            {title}
          </h2>
          {kicker && (
            <p className="text-sm text-zinc-400 sm:text-base">{kicker}</p>
          )}
        </div>
        <div className="flex-1">{children}</div>
      </div>
    </section>
  );
}

function TrustSection() {
  const logos = ["Client A", "Client B", "Client C", "Client D"];

  return (
    <SectionShell
      eyebrow="Trusted"
      title="Trusted by teams building the future."
      kicker="FlipTech Pro deployments support teams where execution, reliability, and visibility matter most."
    >
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {logos.map((name) => (
          <div
            key={name}
            className="flex h-16 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/60 text-xs font-medium text-zinc-400"
          >
            {name}
          </div>
        ))}
      </div>
    </SectionShell>
  );
}

function PositioningSection() {
  return (
    <SectionShell
      eyebrow="Positioning"
      title="Turn AI into operational capacity."
      kicker="Most companies experiment with AI. Few turn it into real operational leverage."
    >
      <div className="space-y-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
        <p>
          AI tools today are fragmented across platforms, dashboards, and
          isolated automations. They generate insights — but rarely execute real
          work.
        </p>
        <p>
          FlipTech Pro deploys coordinated AI teams that operate inside your
          workflows, handling execution across marketing, operations, research,
          and product.
        </p>
        <p className="font-medium text-zinc-200">
          Your team focuses on strategy. The system handles execution.
        </p>
      </div>
    </SectionShell>
  );
}

function CapabilitiesSection() {
  const capabilities = [
    {
      title: "Autonomous execution",
      body: "AI teams perform real operational tasks — not just generate suggestions.",
    },
    {
      title: "Workflow integration",
      body: "Systems are built around your existing tools, data, and processes.",
    },
    {
      title: "Cross-team coordination",
      body: "AI teams communicate across departments to move work forward.",
    },
    {
      title: "Operational visibility",
      body: "Track activity, progress, and performance from a central command dashboard.",
    },
  ];

  return (
    <SectionShell
      eyebrow="Core capabilities"
      title="Designed for real business execution."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {capabilities.map((capability) => (
          <div
            key={capability.title}
            className="group rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-900/80 via-zinc-900/40 to-emerald-900/20 p-5 shadow-[0_18px_60px_rgba(15,23,42,0.75)] transition hover:border-emerald-400/60"
          >
            <h3 className="text-sm font-semibold text-zinc-50">
              {capability.title}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
              {capability.body}
            </p>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}

function TeamsSection() {
  const teams = [
    {
      name: "Revenue & Sales",
      bullets: [
        "Identify high-conversion prospects using behavioral and engagement signals.",
        "Automate follow-ups and CRM updates.",
        "Generate personalized outreach and proposals.",
        "Predict deal probability and revenue trends.",
      ],
    },
    {
      name: "Marketing",
      bullets: [
        "Produce content aligned with brand voice and SEO strategy.",
        "Deploy and monitor campaigns across platforms.",
        "Analyze audience behavior and engagement.",
        "Continuously optimize targeting and messaging.",
      ],
    },
    {
      name: "Operations",
      bullets: [
        "Automate workflows and administrative tasks.",
        "Monitor workload distribution and efficiency.",
        "Identify operational bottlenecks.",
        "Maintain searchable documentation and knowledge.",
      ],
    },
    {
      name: "Engineering",
      bullets: [
        "Support development with structured code insights.",
        "Generate and maintain technical documentation.",
        "Assist with testing scenarios and debugging.",
        "Monitor infrastructure performance and optimization opportunities.",
      ],
    },
  ];

  return (
    <SectionShell
      eyebrow="Specialized AI teams"
      title="Specialized AI teams. One coordinated system."
      kicker="Each team operates independently — and collaboratively — inside your environment."
    >
      <div className="grid gap-4 md:grid-cols-2">
        {teams.map((team) => (
          <div
            key={team.name}
            className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5"
          >
            <h3 className="text-sm font-semibold text-zinc-50">{team.name}</h3>
            <ul className="mt-3 space-y-2 text-xs text-zinc-400 sm:text-sm">
              {team.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-emerald-400" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}

function CommandCenterSection() {
  return (
    <SectionShell
      eyebrow="Platform"
      title="The operational command center."
      kicker="Every deployment includes a centralized dashboard for visibility and control."
    >
      <div className="grid gap-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950/80 p-4">
          <div className="mb-3 flex items-center justify-between text-xs text-zinc-500">
            <span>Mission Control</span>
            <span className="rounded-full bg-zinc-900 px-2 py-0.5 text-[10px] text-emerald-300">
              Live systems
            </span>
          </div>
          <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-zinc-900">
            <Image
              src="/Screenshot_2026-03-13_at_4.43.14_AM-24a628a9-eccc-4c26-b0b4-9b325ae815c7.png"
              alt="Mission control dashboard"
              fill
              className="object-cover object-top"
            />
          </div>
        </div>
        <ul className="space-y-3 text-xs text-zinc-400 sm:text-sm">
          <li>
            <span className="font-medium text-zinc-200">
              Communicate with AI teams
            </span>{" "}
            from one place — no hopping between tools.
          </li>
          <li>
            <span className="font-medium text-zinc-200">
              Monitor active tasks and workflows
            </span>{" "}
            with real-time status.
          </li>
          <li>
            <span className="font-medium text-zinc-200">
              Track execution progress and performance
            </span>{" "}
            with metrics that map to business outcomes.
          </li>
          <li>
            <span className="font-medium text-zinc-200">
              Maintain full visibility and control
            </span>{" "}
            while the system handles the execution.
          </li>
        </ul>
      </div>
    </SectionShell>
  );
}

function DifferentiationSection() {
  return (
    <SectionShell
      eyebrow="Differentiation"
      title="Built for deployment — not just prototypes."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {[
          "Proven system architectures designed for operational reliability.",
          "Cross-department AI coordination so work doesn&apos;t get stuck between teams.",
          "Enterprise-ready infrastructure aligned with your security posture.",
          "Continuous optimization based on live usage and performance data.",
        ].map((item) => (
          <div
            key={item}
            className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-4 text-sm text-zinc-300"
          >
            {item}
          </div>
        ))}
      </div>
    </SectionShell>
  );
}

function SecuritySection() {
  const columns = [
    {
      title: "Infrastructure security",
      bullets: [
        "Secure API integrations.",
        "Encrypted data handling.",
        "Role-based access controls.",
        "Isolated deployment environments.",
      ],
    },
    {
      title: "Data governance",
      bullets: [
        "Client-controlled data ownership.",
        "No cross-client data sharing.",
        "Transparent data flow mapping.",
      ],
    },
    {
      title: "Operational oversight",
      bullets: [
        "Activity logging.",
        "Usage visibility.",
        "Controlled deployment processes.",
      ],
    },
  ];

  return (
    <SectionShell
      eyebrow="Security"
      title="Built with operational security in mind."
      kicker="AI systems should strengthen operations — not introduce risk."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {columns.map((col) => (
          <div
            key={col.title}
            className="rounded-2xl border border-emerald-500/20 bg-emerald-900/10 p-4"
          >
            <h3 className="text-sm font-semibold text-zinc-50">
              {col.title}
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-zinc-300 sm:text-sm">
              {col.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-2">
                  <span className="mt-1 h-1 w-1 flex-none rounded-full bg-emerald-400" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}

function ProcessSection() {
  const phases = [
    {
      title: "Phase 1 — System architecture",
      body: "Analyze workflows, integrations, and operational needs across your teams.",
    },
    {
      title: "Phase 2 — AI team design",
      body: "Define the AI teams, responsibilities, and handoffs inside your organization.",
    },
    {
      title: "Phase 3 — Workflow integration",
      body: "Embed systems directly into your operational stack and tools.",
    },
    {
      title: "Phase 4 — Operational rollout",
      body: "Launch across departments with performance monitoring and iteration.",
    },
  ];

  return (
    <SectionShell
      eyebrow="Deployment process"
      title="From strategy to operational deployment."
      kicker="Built for speed. Designed for long-term operation."
    >
      <ol className="grid gap-4 md:grid-cols-2">
        {phases.map((phase, index) => (
          <li
            key={phase.title}
            className="flex gap-3 rounded-2xl border border-zinc-800 bg-zinc-950/70 p-4"
          >
            <div className="mt-1 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-900 text-xs font-semibold text-zinc-300">
              {index + 1}
            </div>
            <div>
              <h3 className="text-sm font-semibold text-zinc-50">
                {phase.title}
              </h3>
              <p className="mt-2 text-xs text-zinc-400 sm:text-sm">
                {phase.body}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </SectionShell>
  );
}

function CaseStudiesSection() {
  return (
    <SectionShell
      eyebrow="Case studies"
      title="Operational impact in action."
      kicker="Real companies. Real deployments. Measurable outcomes."
    >
      <div className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-6 text-sm text-zinc-400">
        <p>
          Case studies are available on request. Each engagement includes
          clearly defined success metrics, baseline measurements, and post-roll
          out impact analysis.
        </p>
      </div>
    </SectionShell>
  );
}

function ResourcesSection() {
  return (
    <SectionShell
      eyebrow="Resource"
      title="AI implementation blueprint."
      kicker="For teams exploring operational AI and planning their first deployments."
    >
      <ul className="space-y-2 text-sm text-zinc-300">
        <li>System planning frameworks.</li>
        <li>Deployment considerations.</li>
        <li>ROI modeling.</li>
        <li>Risk mitigation strategies.</li>
      </ul>
      <div className="mt-5">
        <button className="rounded-full bg-zinc-100 px-5 py-2 text-sm font-medium text-black transition hover:bg-white">
          Download the blueprint
        </button>
      </div>
    </SectionShell>
  );
}

function WhyNowSection() {
  return (
    <SectionShell
      eyebrow="Why now"
      title="Why operational AI matters now."
    >
      <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
        <p>
          AI capability has moved beyond experimentation. The advantage now
          comes from operational integration.
        </p>
        <ul className="space-y-2">
          {[
            "Faster execution cycles.",
            "Increased operational capacity.",
            "Reduced reliance on manual coordination.",
            "Structural competitive advantage.",
          ].map((item) => (
            <li key={item} className="flex gap-2">
              <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-sky-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="text-zinc-400">
          The future isn&apos;t about adopting AI tools. It&apos;s about
          redesigning how work gets done.
        </p>
      </div>
    </SectionShell>
  );
}

function PricingSection() {
  return (
    <SectionShell
      eyebrow="Pricing"
      title="Strategic deployment investment."
      kicker="Deployments are scoped based on operational complexity, integration depth, and scale."
    >
      <div className="flex flex-col gap-6 rounded-2xl border border-zinc-800 bg-zinc-950/70 p-6 sm:flex-row sm:items-center">
        <div className="flex-1 space-y-2">
          <p className="text-sm text-zinc-300">
            Typical engagements begin at{" "}
            <span className="font-semibold text-zinc-50">$9,500/month</span>{" "}
            for multi-team deployments.
          </p>
          <p className="text-xs text-zinc-400 sm:text-sm">
            This is not a subscription tool. It is a deployed operational
            system.
          </p>
        </div>
        <ul className="flex-1 space-y-2 text-xs text-zinc-300 sm:text-sm">
          <li>System architecture.</li>
          <li>Custom AI team deployment.</li>
          <li>Workflow integration.</li>
          <li>Operational dashboard.</li>
          <li>Ongoing optimization.</li>
        </ul>
      </div>
    </SectionShell>
  );
}

function RoiSection() {
  return (
    <SectionShell
      eyebrow="ROI calculator"
      title="Model your operational leverage."
    >
      <div className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-6 text-sm text-zinc-300">
        <p>
          Estimate the operational capacity your company could gain with
          AI-driven execution systems. A simple ROI model is included as part of
          every engagement.
        </p>
      </div>
    </SectionShell>
  );
}

function TestimonialsSection() {
  return (
    <SectionShell
      eyebrow="Testimonials"
      title="What operational deployment looks like."
    >
      <div className="space-y-4">
        <div className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-5 text-sm text-zinc-300">
          <p>
            &quot;FlipTech Pro gave us a way to deploy AI into our day-to-day
            operations without asking our team to change tools or habits.&quot;
          </p>
        </div>
        <div className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-5 text-sm text-zinc-300">
          <p>
            &quot;The impact showed up as fewer bottlenecks, faster execution,
            and clearer visibility into what our systems were actually
            doing.&quot;
          </p>
        </div>
      </div>
    </SectionShell>
  );
}

function FaqSection() {
  const faqs = [
    "How do you determine which AI teams to deploy?",
    "Can this integrate with our existing tools?",
    "What level of internal involvement is required?",
    "How is performance measured?",
    "What happens after deployment?",
  ];

  return (
    <SectionShell eyebrow="FAQ" title="Answers to common questions.">
      <div className="space-y-3 text-sm text-zinc-300">
        {faqs.map((question) => (
          <details
            key={question}
            className="group rounded-2xl border border-zinc-800 bg-zinc-950/70 p-4"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-medium text-zinc-50">
              <span>{question}</span>
              <span className="rounded-full bg-zinc-900 px-2 py-0.5 text-[10px] text-zinc-400 group-open:text-zinc-100">
                Open
              </span>
            </summary>
            <p className="mt-3 text-xs text-zinc-400 sm:text-sm">
              We tailor each answer to your environment during a strategy call,
              including which workflows to prioritize and how deployment would
              look inside your stack.
            </p>
          </details>
        ))}
      </div>
    </SectionShell>
  );
}

function FinalCtaSection() {
  return (
    <section className="border-t border-zinc-900 bg-gradient-to-b from-black via-slate-950 to-black px-6 py-24 text-zinc-50">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
          Build your operational AI system
        </p>
        <h2 className="text-balance text-3xl font-semibold leading-tight md:text-4xl">
          Deploy intelligence where execution matters most.
        </h2>
        <p className="max-w-2xl text-sm text-zinc-400 sm:text-base">
          Book a strategy call to explore how operational AI systems could
          support your organization — and see how FlipTech Pro would deploy
          inside your workflows.
        </p>
        <button className="mt-2 rounded-full bg-sky-500 px-7 py-2.5 text-sm font-medium text-black shadow-[0_0_40px_rgba(56,189,248,0.6)] transition hover:bg-sky-400">
          Book demo
        </button>
      </div>
    </section>
  );
}
