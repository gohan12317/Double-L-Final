import Link from "next/link";

const projects = () => {
  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">

    <div className="max-w-3xl w-full text-center">

      {/* Branding */}
      <p className="text-sm font-bold tracking-[0.35em] mb-16">
        DOUBLE_L <span className="text-[var(--accent2)]">BUILDERS</span>
      </p>

      {/* Status */}
      <div className="flex items-center justify-center gap-3 mb-8">
        <span className="w-2 h-2 rounded-full bg-[var(--accent2)] animate-pulse"></span>
        <p className="text-[var(--accent2)] text-xs md:text-sm font-semibold tracking-[0.3em]">
          UNDER DEVELOPMENT
        </p>
      </div>

      {/* Main Heading */}
      <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-tight mb-8">
        Something is
        <br />
        <span className="text-[var(--accent2)]">
          taking shape.
        </span>
      </h1>

      {/* Description */}
      <p className="text-white/50 text-sm md:text-lg max-w-xl mx-auto leading-relaxed mb-12">We&apos;re preparing something special. Our property listings are
        currently being developed to give you a better browsing
        experience. Check back soon!
      </p>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">

        <Link
          href="/"
          className="inline-flex items-center justify-center gap-3 bg-white text-black px-7 py-3 text-sm font-semibold tracking-wide transition-all duration-300 hover:bg-[var(--accent2)] hover:text-white"
        >
          Back to Home
          <span className="text-lg">↗</span>
        </Link>

        <Link
          href="/contact"
          className="inline-flex items-center justify-center gap-3 border border-white/30 text-white px-7 py-3 text-sm font-semibold tracking-wide transition-all duration-300 hover:border-[var(--accent2)] hover:text-[var(--accent2)]"
        >
          Contact Us
          <span className="text-lg">↗</span>
        </Link>

      </div>

      {/* Bottom Detail */}
      <div className="mt-24">
        <div className="w-16 h-px bg-[var(--accent2)] mx-auto mb-6"></div>
        <p className="text-white/30 text-xs tracking-[0.25em]">
          WE BUILD YOUR DREAMS
        </p>
      </div>

    </div>
  </main>
  )
}

export default projects