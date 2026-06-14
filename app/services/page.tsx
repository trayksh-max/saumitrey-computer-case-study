import type { Metadata } from "next";
import {
  ArrowRight,
  Check,
  Clock,
  HardDrive,
  Monitor,
  Cpu,
  Zap,
  Wifi,
  Package,
  MapPin
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Services | Saumitrey Computer - Laptop, Desktop, Motherboard Repair",
  description:
    "Computer repair services in Nehru Place: laptop repair, desktop repair, motherboard repair, slow system diagnosis, networking setup, and on-site service in Delhi."
};

const phone = "09911430640";
const tel = `tel:+91${phone}`;
const whatsapp = `https://wa.me/91${phone}?text=Hi%20Saumitrey%20Computer%2C%20I%20need%20help%20with%20a%20computer%20or%20laptop%20repair.`;

const services = [
  {
    icon: Monitor,
    title: "Laptop Repair",
    description: "Screen damage, keyboard issues, hinges, trackpad, and internal component failures. We diagnose before replacing parts."
  },
  {
    icon: HardDrive,
    title: "Desktop Repair",
    description: "Power supply failure, hard drive or SSD issues, RAM problems, and fan repairs. Transparent diagnosis at the counter."
  },
  {
    icon: Cpu,
    title: "Motherboard Repair",
    description: "Power delivery issues, component failures, and solder repairs. We test thoroughly before recommending replacement."
  },
  {
    icon: Clock,
    title: "Slow System Diagnosis",
    description: "Software bloat, malware, fragmentation, and hardware limitations. We identify the real cause and suggest practical fixes."
  },
  {
    icon: Wifi,
    title: "Networking and Office Setup",
    description: "Wi-Fi issues, IP configuration, printer setup, and network troubleshooting. On-site support available in Delhi."
  },
  {
    icon: Package,
    title: "Accessories and Upgrades",
    description: "RAM upgrades, SSD replacements, thermal paste reapplication, and compatible part recommendations."
  }
];

const onSiteServiceAreas = [
  "Nehru Place",
  "Central Delhi",
  "Nearby office parks",
  "Adjacent neighborhoods"
];

const whyChoose = [
  {
    title: "Diagnosis before repair",
    description: "We never suggest parts before understanding the real problem. Testing happens in front of you."
  },
  {
    title: "Quote before spending",
    description: "No surprises. You get the cost, parts needed, and timeline before repair starts."
  },
  {
    title: "Approval for every step",
    description: "If a part needs replacement or software needs changes, we ask first and show you old parts after."
  },
  {
    title: "Private data respect",
    description: "We ask permission before accessing files, passwords, or system settings. Your data stays yours."
  }
];

export default function ServicesPage() {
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
          <a className="flex items-center gap-3" href="/" aria-label="Saumitrey Computer home">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-sm font-bold text-primary-foreground">
              SC
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-semibold">Saumitrey Computer</span>
              <span className="block text-xs text-muted-foreground">Nehru Place, Delhi</span>
            </span>
          </a>
          <nav className="hidden items-center gap-7 text-sm text-muted-foreground md:flex" aria-label="Main navigation">
            <a className="hover:text-foreground" href="/#fears">Trust</a>
            <a className="hover:text-foreground" href="/#process">Process</a>
            <a className="hover:text-foreground" href="/services">Services</a>
            <a className="hover:text-foreground" href="/contact">Contact</a>
          </nav>
          <Button asChild className="hidden sm:inline-flex" size="sm">
            <a href={whatsapp} rel="noreferrer" aria-label="Message Saumitrey Computer on WhatsApp">
              WhatsApp
            </a>
          </Button>
        </div>
      </header>

      <section id="top" className="container pb-16 pt-10 md:pb-28 md:pt-24">
        <div className="max-w-3xl">
          <Badge className="mb-5">
            <Zap className="mr-2 h-3.5 w-3.5" aria-hidden="true" />
            Complete repair and support
          </Badge>
          <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Practical help for every device problem.
          </h1>
          <p className="mt-7 text-lg leading-8 text-muted-foreground sm:text-xl sm:leading-9">
            From slow systems to broken screens, we diagnose the real problem and fix it transparently. No guessing. No unnecessary parts. No confusion.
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
        </div>
      </section>

      <section className="grid gap-8 py-12 md:grid-cols-2 md:py-20">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <div className="container" key={service.title}>
              <article className="rounded-lg border bg-card p-6 sm:p-7">
                <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
                <h2 className="mt-5 text-xl font-semibold">{service.title}</h2>
                <p className="mt-3 leading-8 text-muted-foreground">{service.description}</p>
              </article>
            </div>
          );
        })}
      </section>

      <section className="bg-primary py-20 text-primary-foreground md:py-28">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <Badge className="border-white/20 bg-white/10 text-white">On-site service</Badge>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
              We visit offices and homes in Delhi.
            </h2>
            <p className="mt-5 leading-8 text-white/78">
              For businesses and individuals who need help at their location, we offer on-site diagnostic and repair service across Delhi. We bring diagnostic tools and common parts to minimize downtime.
            </p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:max-w-2xl lg:mx-auto">
            {onSiteServiceAreas.map((area) => (
              <div className="flex min-h-24 items-start gap-3 rounded-lg border border-white/15 bg-white/8 p-5" key={area}>
                <Check className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <span className="leading-7">{area}</span>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button asChild className="min-h-12 px-6 text-base bg-white text-primary hover:bg-white/90" size="lg">
              <a href={whatsapp} rel="noreferrer">
                Request on-site service
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
            <p className="mt-4 text-xs text-white/60">Message location, device issue, and preferred date</p>
          </div>
        </div>
      </section>

      <section className="container py-20 md:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
            Why Saumitrey Computer is different.
          </h2>
          <p className="mt-5 leading-8 text-muted-foreground">
            Most computer repair shops rush. They suggest expensive parts without real diagnosis. We do the opposite: slow down, explain clearly, and keep you in control.
          </p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {whyChoose.map((item) => (
            <Card className="bg-card/95" key={item.title}>
              <CardContent className="p-7">
                <Check className="h-6 w-6 text-primary" aria-hidden="true" />
                <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 leading-8 text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="border-t bg-card py-20 md:py-28">
        <div className="container">
          <div className="grid gap-10 md:grid-cols-[1fr_0.9fr]">
            <div>
              <h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
                Have a question about your device?
              </h2>
              <p className="mt-5 max-w-2xl leading-8 text-muted-foreground">
                Describe the issue on WhatsApp or call. We give a rough idea of the problem and cost before you visit. No pressure. No selling. Just honesty.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild className="min-h-12 px-6 text-base shadow-soft" size="lg">
                  <a href={whatsapp} rel="noreferrer">
                    Message on WhatsApp
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
                <Button asChild className="min-h-12 px-6 text-base" size="lg" variant="outline">
                  <a href={tel}>Call {phone}</a>
                </Button>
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
                <div className="border-t pt-6">
                  <div className="flex gap-4">
                    <Clock className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                    <div>
                      <h3 className="font-semibold">Working hours</h3>
                      <p className="mt-1 text-muted-foreground">Mon–Sat: 10 AM – 8 PM (6 PM Sat)</p>
                      <p className="text-muted-foreground">Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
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
            <a href={whatsapp} rel="noreferrer">WhatsApp</a>
          </Button>
          <Button asChild className="min-h-12" variant="outline">
            <a href={tel}>Call</a>
          </Button>
        </div>
      </div>
    </main>
  );
}
