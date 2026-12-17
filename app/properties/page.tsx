import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";

const listings = [
  {
    title: "Lahug House & Lot",
    location: "Lahug, Cebu City",
    type: "House & Lot",
    price: "₱12,500,000",
    area: "180 sqm",
    detail: "4 bedrooms",
    image: "/Images/Services/real-estate513.avif",
  },
  {
    title: "Banilad Family Home",
    location: "Banilad, Cebu City",
    type: "House & Lot",
    price: "₱9,800,000",
    area: "150 sqm",
    detail: "3 bedrooms",
    image: "/Images/Services/real-estate437.jpg",
  },
  {
    title: "Mandaue Corner Lot",
    location: "Mandaue City",
    type: "Lot",
    price: "₱6,200,000",
    area: "240 sqm",
    detail: "Clean title",
    image: "/Images/Services/real-estate438.png",
  },
  {
    title: "Lapu-Lapu Commercial Space",
    location: "Lapu-Lapu City",
    type: "Commercial",
    price: "₱85,000 / mo",
    area: "120 sqm",
    detail: "For lease",
    image: "/Images/Main/photo-1600596542815-ffad4c1539a9.avif",
  },
  {
    title: "Lapu-Lapu Residences",
    location: "Lapu-Lapu City",
    type: "House & Lot",
    price: "₱7,400,000",
    area: "130 sqm",
    detail: "3 bedrooms",
    image: "/Images/Main/hero.jpg",
  },
  {
    title: "Talisay Residential Lot",
    location: "Talisay City",
    type: "Lot",
    price: "₱3,900,000",
    area: "200 sqm",
    detail: "Near highway",
    image: "/Images/Services/real-estate102.jpg",
  },
];

const [featured, ...rest] = listings;

export default function PropertiesPage() {
  return (
    <main className="min-h-screen bg-[#f7f6f3] text-[#141210]">
      <section className="relative h-[42vh] min-h-[280px] max-h-[420px] overflow-hidden text-white">
        <Image
          src="/Images/Properties/hero.jpg"
          alt="A clean modern white house with strong geometric lines"
          fill
          priority
          className="object-cover object-[center_38%]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/20 to-transparent" />
        <div className="relative z-10 flex h-full max-w-6xl flex-col justify-end px-6 pb-10 md:px-10">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.28em] text-white/80">
            Properties
          </p>
          <h1 className="max-w-xl text-4xl font-black leading-[0.95] tracking-tight md:text-6xl">
            Quiet homes.<br />Clear lines.
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14 md:px-10 md:py-20">
        <div className="mb-12 flex items-end justify-between gap-6 border-b border-black/10 pb-6">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[var(--accent)]">
              Available now
            </p>
            <h2 className="mt-2 text-3xl font-black tracking-tight md:text-4xl">
              A short list, chosen carefully.
            </h2>
          </div>
          <p className="text-sm text-gray-500">0{listings.length}</p>
        </div>

        <article className="grid items-center gap-8 md:grid-cols-12 md:gap-12">
          <div className="relative aspect-[16/10] md:col-span-7">
            <Image
              src={featured.image}
              alt={featured.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 60vw"
            />
          </div>
          <div className="md:col-span-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-gray-400">
              01 — {featured.type}
            </p>
            <h3 className="mt-3 text-3xl font-black tracking-tight md:text-4xl">
              {featured.title}
            </h3>
            <p className="mt-4 text-2xl font-black text-[var(--accent)]">{featured.price}</p>
            <p className="mt-4 flex items-center gap-1.5 text-sm text-gray-500">
              <MapPin className="h-4 w-4" />
              {featured.location}
            </p>
            <p className="mt-2 text-sm text-gray-500">
              {featured.area} · {featured.detail}
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex border border-[#141210] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] transition hover:bg-[#141210] hover:text-white"
            >
              Inquire
            </Link>
          </div>
        </article>

        <div className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((listing, index) => (
            <article key={listing.title}>
              <div className="relative aspect-[4/3]">
                <Image
                  src={listing.image}
                  alt={listing.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 33vw"
                />
              </div>
              <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400">
                0{index + 2} — {listing.type}
              </p>
              <h3 className="mt-2 text-xl font-black tracking-tight">{listing.title}</h3>
              <p className="mt-2 text-lg font-black text-[var(--accent)]">{listing.price}</p>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-gray-500">
                <MapPin className="h-4 w-4" />
                {listing.location}
              </p>
              <p className="mt-1 text-sm text-gray-500">
                {listing.area} · {listing.detail}
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-flex text-[11px] font-bold uppercase tracking-[0.16em] underline decoration-[var(--accent)] underline-offset-4"
              >
                Inquire
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
