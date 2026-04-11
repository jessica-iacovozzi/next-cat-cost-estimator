"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Clock, Sliders, MapPin } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center w-full -mt-12 md:-mt-20">
      {/* Hero Section */}
      <section className="relative w-full flex flex-col items-center justify-center px-6 py-24 md:py-32 overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-12 left-[10%] w-64 h-64 rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute bottom-8 right-[15%] w-80 h-80 rounded-full bg-accent/60 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/3 blur-3xl" />
        </div>

        {/* Decorative whisker lines */}
        <svg className="absolute top-16 right-[8%] w-32 h-24 text-primary/10 hidden lg:block" viewBox="0 0 120 80" fill="none" aria-hidden="true">
          <path d="M60 40 L120 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M60 40 L120 40" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M60 40 L120 65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <svg className="absolute bottom-24 left-[8%] w-32 h-24 text-primary/10 hidden lg:block rotate-180" viewBox="0 0 120 80" fill="none" aria-hidden="true">
          <path d="M60 40 L120 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M60 40 L120 40" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M60 40 L120 65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>

        <p className="text-sm uppercase tracking-[0.2em] text-primary font-medium mb-6">
          Quebec&apos;s Cat Cost Estimator
        </p>
        <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-semibold text-center max-w-3xl leading-[1.1] tracking-tight">
          Know what your cat
          <span className="block text-primary italic"> really costs</span>
        </h1>
        <p className="mt-6 text-lg md:text-xl text-muted-foreground text-center max-w-xl leading-relaxed">
          Get a personalized annual expense breakdown in under a minute — tailored to your cat&apos;s age, sex, and lifestyle.
        </p>
        <Link href="/estimate" className="mt-10">
          <Button
            aria-label="Start Estimating"
            variant="destructive"
            size="lg"
            className="text-base px-8 py-6 rounded-full shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 hover:-translate-y-0.5"
            onClick={() => { localStorage.removeItem("catCostBreakdown") }}
          >
            Start Estimating
          </Button>
        </Link>
      </section>

      {/* Features Section */}
      <section className="w-full max-w-4xl px-6 pb-16 md:pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          <FeatureCard
            icon={<Clock className="w-5 h-5" />}
            title="Under 1 minute"
            description="Answer a few quick questions about your cat and get an instant cost breakdown."
          />
          <FeatureCard
            icon={<Sliders className="w-5 h-5" />}
            title="Fully customizable"
            description="Sign in to save, edit, and add custom expenses to your estimates."
          />
          <FeatureCard
            icon={<MapPin className="w-5 h-5" />}
            title="Made for Quebec"
            description="Costs reflect Quebec veterinary fees and local market prices."
          />
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="group relative p-6 rounded-2xl bg-card border border-border/60 hover:border-primary/20 transition-all duration-300 hover:shadow-md">
      <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 text-primary mb-4 group-hover:bg-primary/15 transition-colors">
        {icon}
      </div>
      <h3 className="font-display text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
}
