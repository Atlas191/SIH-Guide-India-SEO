import type { Metadata } from "next";
import Link from "next/link";
import { Award, Compass, ShieldCheck, Code, ArrowRight } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "About SIH Guide India: Team Forge Mission & Mentors",
  description:
    "Learn about SIH Guide India and Team Forge, our mission to democratize hackathon mentorship, and our engineering undergraduate finalist team credentials.",
  alternates: {
    canonical: "https://sih-guide-india.vercel.app/about",
  },
  openGraph: {
    title: "About SIH Guide India: Team Forge Mission & Mentors",
    description:
      "Learn about SIH Guide India and Team Forge, our mission to democratize hackathon mentorship, and our engineering undergraduate finalist team credentials.",
    url: "https://sih-guide-india.vercel.app/about",
    siteName: "SIH Guide India",
    locale: "en_IN",
    type: "website",
  },
};

export default function AboutPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    mainEntity: {
      "@type": "EducationalOrganization",
      name: "SIH Guide India - Team Forge",
      url: "https://sih-guide-india.vercel.app/about",
      description:
        "Open-source hackathon engineering guidance created by past Smart India Hackathon finalists known as Team Forge.",
      foundingDate: "2024",
    },
  };

  const teamMembers = [
    {
      name: "Nikhil Kumar",
      role: "Lead Systems Architect & SIH Grand Finalist",
      credentials: "Smart India Hackathon Software Edition Finalist; 4x National Hackathon Winner",
      focus: "Distributed systems, prototype architecture, and AICTE ministry problem scoping.",
    },
    {
      name: "Aaditya Sharma",
      role: "Full-Stack & DevOps Specialist",
      credentials: "SIH Internal Round Rank #1; Winner at InnoHacks & HackNITR",
      focus: "Rapid Next.js boilerplate delivery, Supabase offline-first schemas, and cloud deployment.",
    },
    {
      name: "Sneha Patel",
      role: "UI/UX & Pitch Deck Lead",
      credentials: "National Hackathon Best Pitch Award; AICTE Innovation Cell Delegate",
      focus: "Jury presentation ergonomics, high-converting problem framing, and Figma-to-code workflows.",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <JsonLd data={structuredData} />
      <Breadcrumbs items={[{ label: "About Us" }]} />

      {/* Hero */}
      <section className="mt-6 mb-16 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-4">
          <Award className="w-3.5 h-3.5" />
          <span>Team Forge Finalist Credentials</span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
          Democratizing Hackathon Mentorship for Indian Engineers
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
          SIH Guide India is an independent, non-profit academic initiative established by <strong>Team Forge</strong>—a collective of passionate undergraduate engineering finalists from past editions of the Smart India Hackathon. Having experienced first-hand the steep learning curve of college screening, ministry problem analysis, and 36-hour sleepless coding showdowns, we created this open resource hub to level the playing field for ambitious student teams across Tier-1, Tier-2, and Tier-3 institutions throughout India.
        </p>
      </section>

      {/* Team Forge Mission & Methodology */}
      <section className="mb-16 bg-slate-900/50 p-8 sm:p-10 rounded-2xl border border-slate-800">
        <div className="max-w-4xl mx-auto space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Team Forge Mission & Hackathon Methodology
          </h2>
          <p className="text-slate-300 leading-relaxed">
            Our mission at Team Forge is to replace guesswork with engineering rigor. Too many promising undergraduate squads get disqualified at the preliminary college stage simply because they misunderstand jury evaluation rubrics, lack an authentic system architecture diagram, or choose oversaturated problem statements that draw hundreds of identical generic submissions.
          </p>
          <p className="text-slate-300 leading-relaxed">
            Our proprietary 4-stage methodology is rooted in real evaluation criteria established by the Ministry of Education&apos;s Innovation Cell (MIC) and AICTE:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
              <h3 className="text-base font-bold text-amber-400 mb-1">1. Systematic Saturation Vetting</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Before writing any code, we teach teams how to audit the{" "}
                <Link href="/blog/sih-problem-statements-breakdown" className="text-amber-400 hover:underline">
                  sih problem statements list
                </Link>{" "}
                and apply our 5-filter matrix on{" "}
                <Link href="/guides/sih-problem-statement-selection" className="text-amber-400 hover:underline">
                  problem statement selection
                </Link>{" "}
                to avoid high-competition traps.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
              <h3 className="text-base font-bold text-cyan-400 mb-1">2. Standardized Presentation Decks</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                We provide the exact 8-slide AICTE-compliant blueprint in our{" "}
                <Link href="/templates/sih-ppt-format" className="text-cyan-400 hover:underline">
                  SIH PPT presentation format
                </Link>{" "}
                to ensure technical clarity, architecture feasibility, and clear unique value propositions.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
              <h3 className="text-base font-bold text-emerald-400 mb-1">3. Offline-First Prototype Stacks</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                We advocate for robust full-stack setups described in our{" "}
                <Link href="/tech-stacks/hackathon-prototype-stack" className="text-emerald-400 hover:underline">
                  hackathon prototype stack guide
                </Link>{" "}
                to ensure demo continuity even during unpredictable convention hall Wi-Fi outages.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
              <h3 className="text-base font-bold text-orange-400 mb-1">4. Squad Role Specialization</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                A winning team requires balanced execution. Our{" "}
                <Link href="/guides/hackathon-team-roles" className="text-orange-400 hover:underline">
                  hackathon team roles breakdown
                </Link>{" "}
                helps squads align UI, backend, AI, and pitching leads with mandatory gender diversity rules.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-4">
            <Compass className="w-5 h-5" />
          </div>
          <h2 className="text-lg font-bold text-white mb-2">Zero-Cost Playbook</h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            Every template, architectural diagram, and vetting checklist is freely accessible to Tier-2 and Tier-3 engineering colleges across India without paywalls or subscriptions.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-4">
            <Code className="w-5 h-5" />
          </div>
          <h2 className="text-lg font-bold text-white mb-2">Technical Rigor</h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            We reject vaporware ideas. Our guides emphasize real architectural feasibility, functional APIs, and prototype resilience under offline jury testing.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-4">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h2 className="text-lg font-bold text-white mb-2">Battle-Tested Truth</h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            Advice born from real jury grilling, AICTE evaluation rubrics, and the high-pressure 3 AM debugging marathons of national hackathons.
          </p>
        </div>
      </section>

      {/* Team Credentials */}
      <section className="mb-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Student Core Team Credentials</h2>
          <p className="text-sm text-slate-400 mt-2">
            The engineering undergraduate cohort behind Team Forge and SIH Guide India.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {teamMembers.map((member, i) => (
            <div key={i} className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-amber-400 font-bold text-base mb-4">
                  {member.name.charAt(0)}
                </div>
                <h3 className="text-lg font-bold text-white">{member.name}</h3>
                <span className="text-xs font-semibold text-amber-400 block mt-0.5 mb-2">{member.role}</span>
                <p className="text-xs text-slate-300 font-medium bg-slate-950/60 p-2.5 rounded-lg border border-slate-800 mb-3">
                  {member.credentials}
                </p>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {member.focus}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="p-8 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-950 border border-slate-800 text-center max-w-3xl mx-auto">
        <h2 className="text-xl sm:text-2xl font-bold text-white">Need Mentorship for Your College Squad?</h2>
        <p className="text-sm text-slate-400 mt-2 max-w-lg mx-auto">
          We offer community reviews of problem statement pitches and presentation slide decks for student teams nationwide. Discover how to prepare starting today on our{" "}
          <Link href="/" className="text-amber-400 hover:underline">
            homepage roadmap
          </Link>
          .
        </p>
        <div className="mt-6 flex justify-center gap-4">
          <Link
            href="/contact"
            className="px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition-colors flex items-center gap-2"
          >
            <span>Request Feedback</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
