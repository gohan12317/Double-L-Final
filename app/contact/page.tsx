"use client";

import { FormEvent, useRef, useState } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

const details = [
  {
    label: "Visit",
    value: "123 Placeholder Street, Lahug, Cebu City 6000",
    href: undefined,
    icon: MapPin,
  },
  {
    label: "Call",
    value: "+63 918 488 8881",
    href: "tel:+639184888881",
    icon: Phone,
  },
  {
    label: "Email",
    value: "hello@doublelbuilders.com",
    href: "mailto:hello@doublelbuilders.com",
    icon: Mail,
  },
  {
    label: "Hours",
    value: "Monday–Friday, 8:00 AM – 5:00 PM",
    href: undefined,
    icon: Clock,
  },
];

export default function ContactPage() {
  const root = useRef<HTMLElement>(null);
  const [sent, setSent] = useState(false);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from("[data-contact='line']", {
        scaleX: 0,
        duration: 0.55,
        transformOrigin: "left center",
      })
        .from(
          "[data-contact='kicker']",
          { y: 16, autoAlpha: 0, duration: 0.45 },
          "-=0.35",
        )
        .from(
          "[data-contact='title']",
          { y: 28, autoAlpha: 0, duration: 0.7 },
          "-=0.25",
        )
        .from(
          "[data-contact='card']",
          { y: 24, autoAlpha: 0, stagger: 0.1, duration: 0.55 },
          "-=0.35",
        )
        .from(
          "[data-contact='form']",
          { y: 24, autoAlpha: 0, duration: 0.65 },
          "-=0.4",
        );
    },
    { scope: root },
  );

  useGSAP(
    () => {
      if (!sent) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.from("[data-contact='thanks']", {
        y: 16,
        autoAlpha: 0,
        duration: 0.5,
        ease: "power2.out",
      });
    },
    { scope: root, dependencies: [sent] },
  );

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <main ref={root} className="min-h-screen bg-white text-gray-900">
      <section className="relative flex min-h-[420px] items-end overflow-hidden text-white md:min-h-[520px]">
        <Image
          src="/Images/Main/contact-hero.jpg"
          alt="A bright modern living room with timber, stone, and glass"
          fill
          priority
          className="object-cover object-[center_60%]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/15" />
        <div className="relative z-10 mx-auto w-full max-w-[1100px] px-6 pb-14 pt-28 md:pb-20">
          <div
            data-contact="line"
            className="mb-6 h-px w-14 origin-left bg-[#A82020]"
          />
          <p
            data-contact="kicker"
            className="mb-4 text-[11px] font-bold uppercase tracking-[0.28em] text-white/70"
          >
            Contact
          </p>
          <h1
            data-contact="title"
            className="max-w-3xl text-5xl font-black leading-[0.95] tracking-tight md:text-7xl"
          >
            Let&apos;s talk about your project.
          </h1>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1100px] gap-10 px-6 py-16 md:py-24 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {details.map((item) => {
            const Icon = item.icon;
            const body = (
              <>
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#A82020]" />
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-gray-500">
                    {item.label}
                  </p>
                  <p className="mt-2 text-base leading-relaxed text-gray-900">
                    {item.value}
                  </p>
                </div>
              </>
            );

            return item.href ? (
              <a
                key={item.label}
                data-contact="card"
                href={item.href}
                className="flex gap-4 rounded-2xl border border-gray-100 bg-[#f8f9fa] p-6 transition-transform hover:-translate-y-0.5 hover:bg-white hover:shadow-md"
              >
                {body}
              </a>
            ) : (
              <div
                key={item.label}
                data-contact="card"
                className="flex gap-4 rounded-2xl border border-gray-100 bg-[#f8f9fa] p-6"
              >
                {body}
              </div>
            );
          })}
        </div>

        <div
          data-contact="form"
          className="rounded-2xl border border-gray-100 bg-[#f8f9fa] p-6 md:p-10"
        >
          {sent ? (
            <div data-contact="thanks" className="py-10">
              <div className="mb-6 h-px w-12 bg-[#A82020]" />
              <h2 className="text-3xl font-black md:text-4xl">Message received.</h2>
              <p className="mt-4 max-w-md text-gray-600 leading-relaxed">
                Thanks for reaching out. This form is a placeholder for now, so nothing was sent. Swap in your real contact details and connect it when you are ready.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#A82020]">
                  Send a message
                </p>
                <h2 className="mt-3 text-3xl font-black md:text-4xl">
                  Tell us what you need.
                </h2>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-semibold text-gray-700">
                  Name
                  <input
                    name="name"
                    required
                    placeholder="Juan dela Cruz"
                    className="mt-2 w-full rounded-lg border border-gray-200 bg-white px-4 py-3 font-normal outline-none focus:border-[#A82020]"
                  />
                </label>
                <label className="block text-sm font-semibold text-gray-700">
                  Phone
                  <input
                    name="phone"
                    type="tel"
                    placeholder="+63 900 000 0000"
                    className="mt-2 w-full rounded-lg border border-gray-200 bg-white px-4 py-3 font-normal outline-none focus:border-[#A82020]"
                  />
                </label>
              </div>

              <label className="block text-sm font-semibold text-gray-700">
                Email
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="you@email.com"
                  className="mt-2 w-full rounded-lg border border-gray-200 bg-white px-4 py-3 font-normal outline-none focus:border-[#A82020]"
                />
              </label>

              <label className="block text-sm font-semibold text-gray-700">
                I&apos;m interested in
                <select
                  name="interest"
                  defaultValue="Construction"
                  className="mt-2 w-full rounded-lg border border-gray-200 bg-white px-4 py-3 font-normal outline-none focus:border-[#A82020]"
                >
                  <option>Construction</option>
                  <option>Design</option>
                  <option>Real Estate</option>
                  <option>Property Management</option>
                  <option>Something else</option>
                </select>
              </label>

              <label className="block text-sm font-semibold text-gray-700">
                Message
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="A short note about your lot, home, or property."
                  className="mt-2 w-full resize-y rounded-lg border border-gray-200 bg-white px-4 py-3 font-normal outline-none focus:border-[#A82020]"
                />
              </label>

              <button
                type="submit"
                className="rounded-lg bg-[#A82020] px-8 py-4 text-xs font-black uppercase tracking-[0.16em] text-white transition hover:bg-[#8f1d1d]"
              >
                Send message
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
