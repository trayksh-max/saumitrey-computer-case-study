import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Eye,
  FileCheck2,
  HardDrive,
  IndianRupee,
  LockKeyhole,
  MapPin,
  MessageCircle,
  RotateCcw,
  ShieldCheck,
  Star,
  Wrench
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "About Saumitrey Computer | Trust-First Computer Repair",
  description:
    "The story and repair philosophy behind Saumitrey Computer in Nehru Place: honest diagnosis, quote-before-work, genuine parts, data privacy, and No Fix No Fee."
};

const phone = "09911430640";
const tel = `tel:+91${phone}`;
const whatsapp = `https://wa.me/91${phone}?text=Hi%20Saumitrey%20Computer%2C%20I%20want%20to%20understand%20your%20repair%20process.`;

const fearCards = [
  {
    icon: IndianRupee,
    title: "The price may change later",
    text: "Many customers have heard stories where a simple repair becomes a confusing bill. That is why the estimate comes before the work."
  },
  {
    icon: HardDrive,
    title: "Parts may be changed without consent",
    text: "A computer has components most people cannot easily verify. We treat part replacement as a decision, not a surprise."
  },
  {
    icon: LockKeyhole,
    title: "Private data may be exposed",
    text: "A device can hold family photos, office files, accounts, and passwords. Privacy is part of the repair, not an afterthought."
  },
  {
    icon: MessageCircle,
    title: "The explanation may be too technical",
    text: "Repair language can make people feel powerless. We aim to explain the problem in words a customer can repeat back with confidence."
  }
];

const promises = [
  {
    icon: Eye,
    title: "Honest diagnosis",
    text: "We start with observation, testing, and explanation. The first job is to understand the real issue, not to sell the most expensive part."
  },
  {
    icon: ShieldCheck,
    title: "Genuine parts policy",
    text: "When a part is needed, we explain the available options, quality difference, and expected reliability before you approve replacement."
  },
  {
    icon: LockKeyhole,
    title: "Data safety and privacy",
    text: "We ask before backup, format, password reset, operating-system work, or anything that requires looking at personal files."
  },
  {
    icon: RotateCcw,
    title: "No Fix No Fee promise",
    text: "If we cannot fix the agreed issue, you should not feel trapped into paying a repair charge for a result you did not receive."
  }
];

const process = [
  "Listen to the symptom and what changed before it started.",
  "Inspect the device and separate likely causes from guesses.",
  "Explain the diagnosis, quote, timing, and repair risk clearly.",
  "Begin work only after approval.",
  "Show what changed and share basic care advice before handover."
];

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-foreground focus:shadow-soft"
        href="#about"
      >
        Skip to about content
      </a>

      <header className="border-b bg-background/88 backdrop-blur">
        <div className="container flex h-16 items-center justify-between gap-4">
          <Link className="flex items-center gap-3" href="/" aria-label="Go to Saumitrey Computer homepage">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-sm font-bold text-primary-foreground">
              SC
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-semibold">Saumitrey Computer</span>
              <span className="block text-xs text-muted-foreground">Nehru Place, Delhi</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-7 text-sm text-muted-foreground md:flex" aria-label="About page navigation">
            <a className="hover:text-foreground" href="#fear">Why trust matters</a>
            <a className="hover:text-foreground" href="#promise">Promise</a>
            <a className="hover:text-foreground" href="#process">Process</a>
          </nav>
          <Button asChild className="hidden sm:inline-flex" size="sm">
            <a href={whatsapp} rel="noreferrer" aria-label="Ask about the Saumitrey Computer repair process on WhatsApp">
              Ask on WhatsApp
            </a>
          </Button>
        </div>
      </header>

      <section id="about" className="container grid gap-12 pb-16 pt-12 md:grid-cols-[1.08fr_0.92fr] md:pb-28 md:pt-24">
        <div className="flex flex-col justify-center">
          <Badge className="mb-5 w-fit">
            <Star className="mr-2 h-3.5 w-3.5 fill-current" aria-hidden="true" />
            5.0 Google rating from 19 reviews
          </Badge>
          <h1 className="max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Built for people who want their computer fixed without feeling helpless.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl sm:leading-9">
            Saumitrey Computer is a small computer repair service in B-9, Basement, Manjusha Building, Nehru Place. The business has the rare thing every repair shop wants: customers who already trust the work.
          </p>
          <p className="mt-5 max-w-2xl leading-8 text-muted-foreground">
            The About page exists to make that trust visible. Not with loud claims, but with a clear philosophy: diagnose honestly, quote before work, protect customer data, and never make a customer feel foolish for asking a question.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild className="min-h-12 px-6 text-base shadow-soft" size="lg">
              <a href={whatsapp} rel="noreferrer">
                Ask how repair works
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
            <Button asChild className="min-h-12 px-6 text-base" size="lg" variant="outline">
              <a href={tel}>Call {phone}</a>
            </Button>
          </div>
        </div>

        <Card className="self-center overflow-hidden shadow-soft">
          <CardContent className="p-0">
            <div className="border-b bg-secondary/70 p-6 sm:p-7">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-secondary-foreground">
                The quiet difference
              </p>
              <p className="mt-3 text-2xl font-semibold tracking-tight">
                Trust is not a slogan. It is the order of operations.
              </p>
            </div>
            <div className="space-y-4 p-5 sm:p-6">
              <div className="rounded-lg border bg-background p-5">
                <p className="text-sm font-medium uppercase text-muted-foreground">First</p>
                <p className="mt-2 text-lg font-semibold">Understand the problem.</p>
              </div>
              <div className="rounded-lg border bg-background p-5">
                <p className="text-sm font-medium uppercase text-muted-foreground">Then</p>
                <p className="mt-2 text-lg font-semibold">Explain the options and quote.</p>
              </div>
              <div className="rounded-lg border bg-background p-5">
                <p className="text-sm font-medium uppercase text-muted-foreground">Only after approval</p>
                <p className="mt-2 text-lg font-semibold">Open, repair, replace, or reinstall.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <section id="fear" className="border-y bg-card">
        <div className="container py-20 md:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <Badge>Why trust matters</Badge>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
              Computer repair asks customers to hand over something personal.
            </h2>
            <p className="mt-5 leading-8 text-muted-foreground">
              A device is not just hardware. It carries work, memories, identity, deadlines, and sometimes money. That is why fear is normal, especially in a busy repair market.
            </p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {fearCards.map((item) => (
              <article className="rounded-lg border bg-background p-6 sm:p-7" key={item.title}>
                <item.icon className="h-6 w-6 text-primary" aria-hidden="true" />
                <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 leading-8 text-muted-foreground">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="promise" className="container py-20 md:py-28">
        <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr]">
          <div>
            <Badge>Our repair philosophy</Badge>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
              Good repair is not just technical. It is respectful.
            </h2>
            <p className="mt-5 leading-8 text-muted-foreground">
              The best repair experience is calm because the customer knows what is happening. That means fewer mysteries, fewer assumptions, and no pressure to approve work that has not been explained.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {promises.map((promise) => (
              <Card className="bg-card/95" key={promise.title}>
                <CardContent className="p-6">
                  <promise.icon className="h-6 w-6 text-primary" aria-hidden="true" />
                  <h3 className="mt-5 text-xl font-semibold">{promise.title}</h3>
                  <p className="mt-3 leading-8 text-muted-foreground">{promise.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="bg-primary py-20 text-primary-foreground md:py-28">
        <div className="container grid gap-12 md:grid-cols-[0.9fr_1.1fr]">
          <div>
            <Badge className="border-white/20 bg-white/10 text-white">Quote before work</Badge>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
              The repair process should make the customer feel more in control, not less.
            </h2>
            <p className="mt-5 leading-8 text-white/78">
              Saumitrey Computer’s process is deliberately simple: listen carefully, diagnose honestly, explain clearly, and start work only when the customer understands the path forward.
            </p>
          </div>
          <div className="space-y-4">
            {process.map((step, index) => (
              <div className="flex gap-4 rounded-lg border border-white/15 bg-white/8 p-5" key={step}>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-sm font-bold text-primary">
                  {index + 1}
                </span>
                <p className="leading-7">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-20 md:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <Wrench className="mx-auto h-7 w-7 text-primary" aria-hidden="true" />
          <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
            A small shop can still set a higher standard.
          </h2>
          <p className="mt-5 leading-8 text-muted-foreground">
            Saumitrey’s strength is not scale. It is the feeling a customer has when they can ask a question, understand the answer, and approve a repair without pressure.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild className="min-h-12 px-6 text-base" size="lg">
              <a href={whatsapp} rel="noreferrer">Message on WhatsApp</a>
            </Button>
            <Button asChild className="min-h-12 px-6 text-base" size="lg" variant="outline">
              <Link href="/">Return to homepage</Link>
            </Button>
          </div>
        </div>
      </section>

      <footer className="border-t bg-card pb-8 pt-12">
        <div className="container grid gap-8 md:grid-cols-[1.1fr_0.9fr_0.8fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-md bg-primary text-sm font-bold text-primary-foreground">
                SC
              </span>
              <div>
                <p className="font-semibold">Saumitrey Computer</p>
                <p className="text-sm text-muted-foreground">Trust-first computer repair in Nehru Place</p>
              </div>
            </div>
            <p className="mt-5 max-w-md leading-8 text-muted-foreground">
              Honest diagnosis. Genuine parts discussion. Data privacy. Quote-before-work. No Fix No Fee.
            </p>
          </div>
          <address className="not-italic">
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">Visit</h2>
            <p className="mt-4 leading-8">B-9, Basement, 57, Manjusha Building, Nehru Place, Delhi</p>
            <a className="mt-3 inline-block font-semibold text-primary hover:underline" href={tel}>
              {phone}
            </a>
          </address>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">What matters</h2>
            <ul className="mt-4 space-y-3 text-muted-foreground">
              <li className="flex gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                Clear diagnosis
              </li>
              <li className="flex gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                Customer approval
              </li>
              <li className="flex gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                Respect for data
              </li>
            </ul>
          </div>
        </div>
        <div className="container mt-10 flex flex-col gap-3 border-t pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>Saumitrey Computer, Nehru Place, Delhi</p>
          <p>Built around trust, not pressure.</p>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t bg-background p-3 md:hidden">
        <div className="grid grid-cols-2 gap-3">
          <Button asChild className="min-h-12">
            <a href={whatsapp} rel="noreferrer" aria-label="Message Saumitrey Computer on WhatsApp">WhatsApp</a>
          </Button>
          <Button asChild className="min-h-12" variant="outline">
            <a href={tel}>Call</a>
          </Button>
        </div>
      </div>
    </main>
  );
}
