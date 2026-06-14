import type { Metadata } from "next";
import {
  ArrowRight,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  ChevronDown
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Contact Saumitrey Computer | Fast Response, Transparent Service",
  description:
    "Get in touch with Saumitrey Computer in Nehru Place. WhatsApp-first communication, working hours, visiting instructions, directions, and FAQ for computer and laptop repair."
};

const phone = "09911430640";
const tel = `tel:+91${phone}`;
const whatsapp = `https://wa.me/91${phone}?text=Hi%20Saumitrey%20Computer%2C%20I%20need%20help%20with%20a%20computer%20or%20laptop%20repair.`;

const workingHours = [
  {
    day: "Monday",
    hours: "10:00 AM – 8:00 PM"
  },
  {
    day: "Tuesday",
    hours: "10:00 AM – 8:00 PM"
  },
  {
    day: "Wednesday",
    hours: "10:00 AM – 8:00 PM"
  },
  {
    day: "Thursday",
    hours: "10:00 AM – 8:00 PM"
  },
  {
    day: "Friday",
    hours: "10:00 AM – 8:00 PM"
  },
  {
    day: "Saturday",
    hours: "10:00 AM – 6:00 PM"
  },
  {
    day: "Sunday",
    hours: "Closed"
  }
];

const faqItems = [
  {
    question: "Should I message on WhatsApp or visit directly?",
    answer: "Both work. WhatsApp is faster because we can suggest the next step or ask about the device before you visit. This saves you a trip if we cannot help or if you need to bring accessories. But walk-ins are always welcome."
  },
  {
    question: "What if I visit and you are busy?",
    answer: "If the shop is full, we ask you to either wait or return later. We cannot rush diagnosis or repair. If you want to schedule, message on WhatsApp with your preferred time and device details."
  },
  {
    question: "Can you do on-site repairs?",
    answer: "Yes, for Nehru Place and surrounding offices. We visit with diagnostic tools and common parts. Message us the device issue, location, and preferred date. On-site charges include travel and equipment setup."
  },
  {
    question: "Do you offer remote support?",
    answer: "Not for hardware repair, but yes for software troubleshooting. For slow system diagnosis or Wi-Fi setup issues, we can guide you over WhatsApp or call first before suggesting a visit."
  },
  {
    question: "What should I bring when I visit?",
    answer: "Bring the device, charger, and any external accessories (mouse, keyboard, external drive). If possible, also bring a photo of any error messages or describe what changed before the issue started."
  },
  {
    question: "How do I know my data is safe?",
    answer: "We never access your files, accounts, or passwords without asking first. If we need to back up data, we ask. If we need to reset the system, we explain why and wait for your approval. Old parts stay with you unless you ask us to recycle them."
  },
  {
    question: "What is the fastest way to contact you?",
    answer: "WhatsApp is fastest. Phone calls work too, but message first if possible so we can focus and give you better help. Email is not available because we move fast and want to stay accessible."
  },
  {
    question: "Do you give estimates over WhatsApp?",
    answer: "Yes, rough estimates based on the description. But the final quote depends on the diagnosis. We explain what we found and the cost before starting any repair."
  }
];

const visitingInstructions = [
  {
    step: "Bring the device and charger",
    detail: "We need power to diagnose. Also bring any external accessories like keyboards or mice if connected to the issue."
  },
  {
    step: "Share the symptom clearly",
    detail: "Describe what is wrong: slow, won't start, overheating, noisy, or specific error messages. Let us know what changed before the issue started."
  },
  {
    step: "Expect a diagnosis conversation",
    detail: "We check the device while you wait or step aside. We explain what we found in simple words, not tech jargon."
  },
  {
    step: "Hear the quote and timeline",
    detail: "Before any repair, we tell you the cost, what parts are needed (if any), and how long it takes. You can decide to proceed or take the device home."
  },
  {
    step: "Approve each step",
    detail: "No part is changed and no system is reset without your say. We keep the process visible and ask for approval before spending."
  }
];

export default function ContactPage() {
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
            <a className="hover:text-foreground" href="/#services">Services</a>
            <a className="hover:text-foreground" href="/contact">Contact</a>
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
            <MessageCircle className="mr-2 h-3.5 w-3.5" aria-hidden="true" />
            Fast, clear, and direct
          </Badge>
          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Get in touch. We reply fast.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl sm:leading-9">
            Message on WhatsApp or call to describe the issue. We ask a few practical questions and suggest the next step—visit, on-site, or troubleshoot over chat.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild className="min-h-12 px-6 text-base shadow-soft" size="lg">
              <a href={whatsapp} rel="noreferrer" aria-label="Message Saumitrey Computer on WhatsApp">
                Message on WhatsApp
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
            <Button asChild className="min-h-12 px-6 text-base" size="lg" variant="outline">
              <a href={tel}>Call {phone}</a>
            </Button>
          </div>
        </div>

        <Card className="self-center overflow-hidden shadow-soft">
          <CardContent className="space-y-6 p-7">
            <div className="flex gap-4">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <h3 className="font-semibold">Visit us</h3>
                <p className="mt-1 text-muted-foreground">
                  B-9, Basement<br />
                  57, Manjusha Building<br />
                  Nehru Place, Delhi
                </p>
                <a
                  href="https://maps.google.com/?q=B-9+Basement+57+Manjusha+Building+Nehru+Place+Delhi"
                  rel="noreferrer"
                  className="mt-3 inline-block text-sm font-semibold text-primary hover:underline"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
            <div className="border-t pt-6">
              <div className="flex gap-4">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold">Call us</h3>
                  <a href={tel} className="mt-1 text-muted-foreground hover:text-foreground">
                    {phone}
                  </a>
                  <p className="mt-1 text-xs text-muted-foreground">Available during working hours</p>
                </div>
              </div>
            </div>
            <div className="border-t pt-6">
              <div className="flex gap-4">
                <MessageCircle className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold">WhatsApp (preferred)</h3>
                  <p className="mt-1 text-xs text-muted-foreground">Share device model, issue, and any recent damage.</p>
                  <a href={whatsapp} rel="noreferrer" className="mt-3 inline-block text-sm font-semibold text-primary hover:underline">
                    Start chat
                  </a>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="bg-card py-20 md:py-28">
        <div className="container">
          <div className="mx-auto max-w-3xl">
            <Badge>Working hours</Badge>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
              Open most days. Closed on Sundays.
            </h2>
            <p className="mt-5 leading-8 text-muted-foreground">
              We keep normal shop hours so you can visit after school, work, or office. No appointment needed, but WhatsApp first if you want to avoid waiting.
            </p>
          </div>
          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:max-w-2xl">
            {workingHours.map((item) => (
              <div className="rounded-lg border bg-background p-4" key={item.day}>
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">{item.day}</h3>
                  <Clock className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{item.hours}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-20 md:py-28">
        <div className="mx-auto max-w-3xl">
          <Badge>Visiting instructions</Badge>
          <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
            How to get the fastest diagnosis.
          </h2>
          <p className="mt-5 leading-8 text-muted-foreground">
            Walk-ins are welcome. But messaging first helps us ask the right questions and give better help on your first visit.
          </p>
        </div>
        <div className="mt-12 max-w-3xl space-y-4">
          {visitingInstructions.map((item, index) => (
            <div className="rounded-lg border bg-card p-6 sm:p-7" key={item.step}>
              <div className="flex items-start gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-semibold">{item.step}</h3>
                  <p className="mt-2 leading-7 text-muted-foreground">{item.detail}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y bg-background py-20 md:py-28">
        <div className="container">
          <div className="mx-auto max-w-3xl">
            <Badge>Directions</Badge>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
              Easy to find. Basement entrance, visible sign.
            </h2>
            <p className="mt-5 leading-8 text-muted-foreground">
              We are in Nehru Place, one of Delhi's oldest computer markets. The building is Manjusha, and we are in the basement with a clear sign at the entrance.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <Card>
              <CardContent className="p-6 sm:p-7">
                <h3 className="font-semibold">From metro</h3>
                <p className="mt-3 leading-7 text-muted-foreground">
                  Nehru Place Metro is 5 minutes away. Exit towards the computer market. Ask for Manjusha Building near the fruit shop. Basement entrance is clearly marked.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 sm:p-7">
                <h3 className="font-semibold">Parking</h3>
                <p className="mt-3 leading-7 text-muted-foreground">
                  Street parking is available in Nehru Place. The building has a basement entry for vehicles. If parking is tight, the metro is the easiest option.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 sm:p-7">
                <h3 className="font-semibold">Shop entrance</h3>
                <p className="mt-3 leading-7 text-muted-foreground">
                  B-9 is our shop number. Look for the blue "Saumitrey Computer" sign at the basement entrance. If you cannot find us, WhatsApp or call and we will meet you outside.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 sm:p-7">
                <h3 className="font-semibold">Use Google Maps</h3>
                <p className="mt-3 leading-7 text-muted-foreground">
                  Search "Saumitrey Computer Nehru Place" in Google Maps. The location is verified and directions are accurate. It shows the exact building and basement entrance.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="container py-20 md:py-28">
        <div className="mx-auto max-w-3xl">
          <Badge>Frequently asked questions</Badge>
          <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
            Questions we hear most often.
          </h2>
        </div>
        <div className="mt-12 max-w-3xl space-y-4">
          {faqItems.map((item) => (
            <details
              key={item.question}
              className="group rounded-lg border bg-card p-6 sm:p-7 [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4">
                <h3 className="font-semibold">{item.question}</h3>
                <ChevronDown className="h-5 w-5 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="mt-4 leading-7 text-muted-foreground">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section className="border-t bg-card py-20 md:py-28">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
              Ready to get your device fixed?
            </h2>
            <p className="mt-5 leading-8 text-muted-foreground">
              Message us the device model, issue, and any recent changes. We will suggest the next step.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row justify-center">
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
