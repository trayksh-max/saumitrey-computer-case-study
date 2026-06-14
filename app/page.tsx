import {
  ArrowRight,
  Check,
  Clock3,
  Eye,
  FileCheck2,
  HardDrive,
  IndianRupee,
  LockKeyhole,
  MapPin,
  MessageCircle,
  ReceiptText,
  SearchCheck,
  Star,
  Users
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const phone = "09911430640";
const tel = `tel:+91${phone}`;
const whatsapp = `https://wa.me/91${phone}?text=Hi%20Saumitrey%20Computer%2C%20I%20need%20help%20with%20a%20computer%20or%20laptop%20repair.`;

const trustProtocol = [
  {
    title: "Open diagnosis",
    text: "We inspect the device in front of you whenever possible, then explain what we found in plain language."
  },
  {
    title: "Estimate before work",
    text: "You get the diagnosis, expected cost, and timing before the repair begins."
  },
  {
    title: "Approval for every part",
    text: "No part is replaced without your approval, and old parts are returned or shown after replacement."
  },
  {
    title: "Private data handling",
    text: "We ask before any data access, backup, format, password reset, or operating-system work."
  }
];

const trustStats = [
  {
    value: "5.0/5",
    label: "Google rating",
    note: "A perfect rating from the customers who found us."
  },
  {
    value: "19",
    label: "Google reviews",
    note: "Small, real, and growing. A hidden gem signal."
  },
  {
    value: "0",
    label: "surprise repairs",
    note: "Work starts only after diagnosis and approval."
  },
  {
    value: "4",
    label: "trust checks",
    note: "Diagnosis, quote, approval, and returned parts."
  }
];

const fearReasons = [
  {
    icon: IndianRupee,
    title: "Unclear pricing",
    answer: "People worry the final bill will be different from the first conversation. We slow down, explain the likely cause, and quote before repair."
  },
  {
    icon: HardDrive,
    title: "Part swapping",
    answer: "A laptop can feel like a black box once it goes behind the counter. We keep part decisions visible and return or show replaced parts."
  },
  {
    icon: LockKeyhole,
    title: "Private data",
    answer: "Photos, documents, office files, and passwords are sensitive. We ask before touching anything that needs data access."
  },
  {
    icon: Clock3,
    title: "Vague timelines",
    answer: "Customers need to plan around work, study, and office devices. We give the next step and expected timing as clearly as possible."
  }
];

const services = [
  "Laptop and desktop repair",
  "Slow system diagnosis",
  "Motherboard and power issues",
  "Networking and office setup",
  "Accessories and upgrades",
  "On-site service in Delhi"
];

export default function Home() {
  return (
    <main className="min-h-screen">
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-foreground focus:shadow-soft"
        href="#top"
      >
        Skip to main content
      </a>
      <header className="sticky top-0 z-30 border-b bg-background/88 backdrop-blur">
        <div className="container flex h-16 items-center justify-between gap-3 sm:gap-4">
          <a className="flex items-center gap-3" href="#top" aria-label="Saumitrey Computer home">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-sm font-bold text-primary-foreground">
              SC
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-semibold">Saumitrey Computer</span>
              <span className="block text-xs text-muted-foreground">Nehru Place, Delhi</span>
            </span>
          </a>
          <nav className="hidden items-center gap-7 text-sm text-muted-foreground md:flex" aria-label="Main navigation">
            <a className="hover:text-foreground" href="#fears">Trust</a>
            <a className="hover:text-foreground" href="#process">Process</a>
            <a className="hover:text-foreground" href="#services">Services</a>
            <a className="hover:text-foreground" href="#visit">Visit</a>
          </nav>
          <Button asChild className="hidden sm:inline-flex" size="sm">
            <a href={whatsapp} rel="noreferrer" aria-label="Message Saumitrey Computer on WhatsApp">
              WhatsApp
            </a>
          </Button>
        </div>
      </header>

      <section id="top" className="container grid gap-12 pb-16 pt-10 md:grid-cols-[1.04fr_0.96fr] md:pb-28 md:pt-24">
        <div className="flex flex-col justify-center">
          <Badge className="mb-5 w-fit">
            <Star className="mr-2 h-3.5 w-3.5 fill-current" aria-hidden="true" />
            5.0 rating from 19 Google reviews
          </Badge>
          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            The Honest Computer Doctor of Nehru Place.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl sm:leading-9">
            Computer and laptop repair can feel risky when you do not know what is happening inside the machine. We make the process slower, clearer, and easier to trust.
          </p>
          <p className="mt-5 max-w-2xl leading-8 text-muted-foreground">
            Bring your device to B-9, Basement, Manjusha Building, or message first on WhatsApp with the model, issue, and any recent damage.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild className="min-h-12 px-6 text-base shadow-soft" size="lg">
              <a href={whatsapp} rel="noreferrer" aria-label="Describe your repair issue on WhatsApp">
                Describe your issue on WhatsApp
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
            <Button asChild className="min-h-12 px-6 text-base" size="lg" variant="outline">
              <a href={tel}>Call {phone}</a>
            </Button>
          </div>
          <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-lg border bg-border text-sm sm:grid-cols-4">
            {trustStats.map((stat) => (
              <div className="bg-card p-4 sm:p-5" key={stat.label}>
                <dt className="text-xs font-medium uppercase text-muted-foreground">{stat.label}</dt>
                <dd className="mt-2 text-2xl font-semibold tracking-tight">{stat.value}</dd>
                <p className="mt-2 leading-6 text-muted-foreground">{stat.note}</p>
              </div>
            ))}
          </dl>
        </div>

        <Card className="self-center overflow-hidden shadow-soft">
          <CardContent className="p-0">
            <div className="border-b bg-secondary/70 p-6 sm:p-7">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-secondary-foreground">Repair promise</p>
              <p className="mt-3 text-2xl font-semibold tracking-tight">You should never feel confused about your own device.</p>
              <p className="mt-3 leading-7 text-muted-foreground">This is the counter-side checklist we want every repair to follow.</p>
            </div>
            <div className="space-y-4 p-5 sm:p-6">
              {trustProtocol.map((item, index) => (
                <div className="rounded-lg border bg-background p-4" key={item.title}>
                  <div className="flex items-start gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {index + 1}
                    </span>
                    <div>
                      <h3 className="font-semibold">{item.title}</h3>
                      <p className="mt-1 leading-7 text-muted-foreground">{item.text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      <section id="fears" className="border-y bg-card">
        <div className="container py-16 md:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <Badge>Why people fear computer repairs</Badge>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
              Most repair anxiety comes from not knowing what happens next.
            </h2>
            <p className="mt-5 leading-8 text-muted-foreground">
              Delhi computer repair can feel rushed, crowded, and hard to verify. We name those fears directly because trust starts before the screwdriver comes out.
            </p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
          {fearReasons.map((worry) => (
            <article className="rounded-lg border bg-background p-6 sm:p-7" key={worry.title}>
              <worry.icon className="h-6 w-6 text-primary" aria-hidden="true" />
              <h3 className="mt-5 text-xl font-semibold">{worry.title}</h3>
              <p className="mt-3 leading-8 text-muted-foreground">{worry.answer}</p>
            </article>
          ))}
          </div>
        </div>
      </section>

      <section id="process" className="container py-20 md:py-28">
        <div className="max-w-3xl">
          <Badge>Built for trust</Badge>
          <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
            A repair process you can understand while standing at the counter.
          </h2>
          <p className="mt-5 leading-8 text-muted-foreground">
            The goal is not to sound technical. The goal is for you to leave knowing what happened, what changed, and why it was worth doing.
          </p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          <Card className="bg-card/95">
            <CardContent className="p-7">
              <MessageCircle className="h-6 w-6 text-primary" aria-hidden="true" />
              <h3 className="mt-5 text-xl font-semibold">1. Tell us the symptom</h3>
              <p className="mt-3 leading-8 text-muted-foreground">
                Send the issue on WhatsApp or visit directly. We ask a few practical questions before suggesting the next step.
              </p>
            </CardContent>
          </Card>
          <Card className="bg-card/95">
            <CardContent className="p-7">
              <SearchCheck className="h-6 w-6 text-primary" aria-hidden="true" />
              <h3 className="mt-5 text-xl font-semibold">2. Diagnosis before repair</h3>
              <p className="mt-3 leading-8 text-muted-foreground">
                We check hardware, software, power, heat, and storage causes before recommending replacement.
              </p>
            </CardContent>
          </Card>
          <Card className="bg-card/95">
            <CardContent className="p-7">
              <FileCheck2 className="h-6 w-6 text-primary" aria-hidden="true" />
              <h3 className="mt-5 text-xl font-semibold">3. Quote, approve, repair</h3>
              <p className="mt-3 leading-8 text-muted-foreground">
                You receive the estimate and timing first. Work starts only after you are comfortable.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="services" className="bg-primary py-20 text-primary-foreground md:py-28">
        <div className="container grid gap-12 md:grid-cols-[0.9fr_1.1fr]">
          <div>
            <Badge className="border-white/20 bg-white/10 text-white">Computer repair service</Badge>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
              Practical help for home users, students, and small offices.
            </h2>
            <p className="mt-5 leading-8 text-white/78">
              Saumitrey Computer is positioned as a high-trust local specialist: not the loudest shop in Nehru Place, but the one that makes the repair feel less risky.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {services.map((service) => (
              <div className="flex min-h-24 items-start gap-3 rounded-lg border border-white/15 bg-white/8 p-5" key={service}>
                <Check className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <span className="leading-7">{service}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="visit" className="container py-20 md:py-28">
        <div className="grid gap-10 md:grid-cols-[1fr_0.9fr]">
          <div>
            <Badge>Visit or message first</Badge>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
              Easy to reach. Easier to understand.
            </h2>
            <p className="mt-5 max-w-2xl leading-8 text-muted-foreground">
              B-9, Basement, 57, Manjusha Building, Nehru Place, Delhi. Share your device model, issue, and any recent damage on WhatsApp so the first conversation is useful.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border bg-card p-5">
                <Eye className="h-5 w-5 text-primary" aria-hidden="true" />
                <h3 className="mt-3 font-semibold">Bring context</h3>
                <p className="mt-2 leading-7 text-muted-foreground">Charger, error photo, and what changed before the issue started.</p>
              </div>
              <div className="rounded-lg border bg-card p-5">
                <ReceiptText className="h-5 w-5 text-primary" aria-hidden="true" />
                <h3 className="mt-3 font-semibold">Ask for clarity</h3>
                <p className="mt-2 leading-7 text-muted-foreground">Diagnosis, estimated cost, timing, and whether a part is needed.</p>
              </div>
            </div>
          </div>
          <Card>
            <CardContent className="space-y-6 p-7">
              <div className="flex gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold">Saumitrey Computer</h3>
                  <p className="mt-1 text-muted-foreground">B-9, Basement, 57, Manjusha Building, Nehru Place, Delhi</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Users className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold">Best first step</h3>
                  <p className="mt-1 text-muted-foreground">Message the issue on WhatsApp before visiting.</p>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <Button asChild className="min-h-12">
                  <a href={whatsapp} rel="noreferrer" aria-label="Message Saumitrey Computer on WhatsApp now">WhatsApp now</a>
                </Button>
                <Button asChild className="min-h-12" variant="outline">
                  <a href={tel}>Call shop</a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <footer className="border-t bg-card pb-24 pt-12 md:pb-12">
        <div className="container grid gap-8 md:grid-cols-[1.1fr_0.9fr_0.8fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-md bg-primary text-sm font-bold text-primary-foreground">
                SC
              </span>
              <div>
                <p className="font-semibold">Saumitrey Computer</p>
                <p className="text-sm text-muted-foreground">The Honest Computer Doctor of Nehru Place</p>
              </div>
            </div>
            <p className="mt-5 max-w-md leading-8 text-muted-foreground">
              A local computer repair service built around diagnosis, consent, privacy, and plain explanations.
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
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">Promise</h2>
            <ul className="mt-4 space-y-3 text-muted-foreground">
              <li>Diagnosis before repair</li>
              <li>Quote before spending</li>
              <li>Approval before parts</li>
              <li>Respect for private data</li>
            </ul>
          </div>
        </div>
        <div className="container mt-10 border-t pt-6 text-sm text-muted-foreground">
          Honest diagnosis. Clear approval. Calm repair.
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
