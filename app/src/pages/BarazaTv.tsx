import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Clapperboard,
  Landmark,
  Megaphone,
  Radio,
  ShieldCheck,
  Sparkles,
  Users,
  Vote,
} from "lucide-react";
import Layout from "@/components/Layout";
import ShowReelSection from "@/components/ShowReelSection";
import { useAkiliChat } from "@/akili/useAkiliChat";
import { useSeo } from "@/lib/seo";

const formats = [
  {
    icon: Landmark,
    title: "Treasury updates",
    detail: "Where the group fund stands, in plain language, straight from the community that owns it.",
  },
  {
    icon: Vote,
    title: "Governance explainers",
    detail: "How a proposal became a vote, and how a vote became a decision — walked through by the people who ran it.",
  },
  {
    icon: Users,
    title: "Member spotlights",
    detail: "The treasurers, stewards, and organisers doing the work, in their own words.",
  },
  {
    icon: Megaphone,
    title: "Financial literacy",
    detail: "Dues, quorum, savings discipline — the fundamentals every chama and SACCO runs on.",
  },
];

const principles = [
  {
    icon: Vote,
    title: "Programmed by the vote",
    detail: "Members shape what airs next. A show earns its next episode the same way a proposal earns funding — support, visibly counted.",
  },
  {
    icon: ShieldCheck,
    title: "Tied to a real community",
    detail: "Every episode traces back to a community actually running on Baraza. No stock footage, no actors.",
  },
  {
    icon: Radio,
    title: "Hosted by the people doing the work",
    detail: "Treasurers, stewards, and organisers present their own communities — not a studio narrating from the outside.",
  },
];

function FormatCard({ item, index }: { item: (typeof formats)[number]; index: number }) {
  const Icon = item.icon;
  return (
    <motion.div
      initial={{ y: 18, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delay: index * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="group min-w-[78%] shrink-0 snap-start rounded-2xl border border-border/70 bg-card/70 p-5 transition-all hover:border-primary/40 hover:bg-surface sm:min-w-0"
    >
      <div className="mb-4 flex items-center justify-between">
        <div className="grid h-10 w-10 place-items-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
          <Icon className="h-5 w-5" />
        </div>
        <span className="font-display text-xs text-muted-foreground">0{index + 1}</span>
      </div>
      <h3 className="font-display text-lg font-bold leading-tight text-foreground">{item.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
    </motion.div>
  );
}

function BarazaTvHero() {
  const { open } = useAkiliChat();

  const scrollToReel = () => {
    document.getElementById("showreel")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="relative overflow-hidden bg-[image:var(--gradient-hero)] pt-14 pb-10 sm:pt-20 lg:pt-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="container relative z-10 mx-auto max-w-5xl px-4 text-center">
        <motion.div
          initial={{ y: 14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-primary sm:mb-6"
        >
          <Clapperboard className="h-3.5 w-3.5" />
          Baraza TV
        </motion.div>

        <motion.h1
          initial={{ y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, delay: 0.05 }}
          className="mx-auto max-w-3xl font-display text-[clamp(2.5rem,8vw,4.2rem)] font-black leading-[0.98] tracking-tight text-foreground"
        >
          The channel your{" "}
          <span className="bg-gradient-to-r from-primary via-warm to-accent bg-clip-text text-transparent">
            community programs
          </span>
        </motion.h1>

        <motion.p
          initial={{ y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, delay: 0.12 }}
          className="mx-auto mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8"
        >
          Real chamas, SACCOs, and co-ops telling their own story — treasury updates, governance
          explainers, member spotlights. Programmed by member votes, not an algorithm.
        </motion.p>

        <motion.div
          initial={{ y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, delay: 0.18 }}
          className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <button
            type="button"
            onClick={scrollToReel}
            className="btn-warm inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-base font-extrabold uppercase tracking-wide sm:w-auto"
          >
            Watch the reel
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => open("Tell me about Baraza TV and how my community can be featured")}
            className="btn-ghost inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-base font-bold sm:w-auto"
          >
            <Bot className="h-4 w-4" />
            Ask Akili
          </button>
        </motion.div>
      </div>
    </section>
  );
}

function ProgrammingFormats() {
  return (
    <section className="relative py-16 sm:py-20" id="formats">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">On the schedule</p>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-foreground md:text-4xl">
            Four formats, all sourced from real communities
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            No scripts written from the outside. Every episode comes from a community that is
            already collecting dues, voting on proposals, and running its own treasury on Baraza.
          </p>
        </div>

        <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
          {formats.map((item, index) => (
            <FormatCard key={item.title} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function VoteToWatch() {
  return (
    <section className="relative py-16 sm:py-20" id="how-it-works">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">How programming works</p>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-foreground md:text-4xl">
            Built on the same governance loop as everything else on Baraza
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {principles.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ y: 18, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                className="rounded-2xl border border-border/70 bg-card p-6 shadow-[var(--shadow-card)]"
              >
                <div className="grid h-11 w-11 place-items-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function CreatorCallout() {
  const { open } = useAkiliChat();

  return (
    <section className="py-16 sm:py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ y: 24, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="dark grid overflow-hidden rounded-2xl border border-border/70 bg-[image:var(--gradient-hero)] text-foreground shadow-[var(--shadow-deep)] lg:grid-cols-[1.05fr_0.95fr]"
        >
          <div className="p-6 sm:p-8 md:p-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">For communities</p>
            <h2 className="mt-3 max-w-xl font-display text-3xl font-bold leading-tight text-foreground md:text-4xl">
              Bring your community's story to Baraza TV
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground">
              If your chama, SACCO, or co-op is running on Baraza, you can pitch an episode.
              Treasury update, governance walkthrough, member spotlight — Akili can walk you
              through what a segment needs.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => open("I want to pitch an episode of Baraza TV for my community")}
                className="btn-warm inline-flex items-center justify-center gap-2 rounded-lg px-7 py-3.5 text-sm font-bold"
              >
                Pitch an episode
                <Sparkles className="h-4 w-4" />
              </button>
              <Link
                to="/communities"
                className="btn-ghost inline-flex items-center justify-center gap-2 rounded-lg px-7 py-3.5 text-sm"
              >
                Browse featured communities
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-center gap-3 border-t border-border/70 bg-surface/45 p-6 sm:p-8 md:p-10 lg:border-t-0 lg:border-l">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              What Akili needs from you
            </p>
            {[
              "Which community — active on Baraza, dues and votes running",
              "What the episode covers — treasury, governance, or a member story",
              "Who's presenting — the treasurer, steward, or organiser on camera",
            ].map((step, index) => (
              <div key={step} className="flex items-start gap-3 rounded-lg border border-border/60 bg-background/35 p-3">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary/15 font-mono text-[11px] font-bold text-primary">
                  {index + 1}
                </span>
                <p className="text-sm leading-relaxed text-foreground">{step}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default function BarazaTv() {
  useSeo({
    title: "Baraza TV — community-programmed shows about governance and group funds",
    description:
      "Baraza TV is the show reel of real chamas, SACCOs, and co-ops running on Baraza — treasury updates, governance explainers, and member spotlights, programmed by member votes.",
    path: "/tv",
  });

  return (
    <Layout>
      <BarazaTvHero />
      <ProgrammingFormats />
      <ShowReelSection />
      <VoteToWatch />
      <CreatorCallout />
    </Layout>
  );
}
