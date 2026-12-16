import React from 'react'

export default function Services() {
    return (
      <main>
        <section className="relative min-h-[200px] md:max-h-screen[300px] bg-[var(--dirty-gray)]">

          <div className="py-10 px-30">
          <span className="text-xs md:text-sm font-bold uppercase tracking-[0.25em] text- mb-4 text-[var(--accent2)] tracking-wildest">
            What We Offer
          </span>
          
          <h1 className="text-5xl md:text-6xl lg:text-6xl font-black tracking-tight leading-[1.05] lg:py-3">Our Services</h1>
          <p className="text-white/60 text-sm md:text-base lg:text-lg">Four areas of expertise. One trusted company.</p>
          </div>

        </section>

        <section className="grid grid-cols-2 min-h-[500px]">
          <div className="flex flex-col mx-auto my-auto w-[70%]">
            <h2 className="text-8xl font-sans font-bold">01</h2>
            <h4 className="text-[var(--accent2)] md:text-base lg:text-lg font-bold tracking-wider">Architectural & Project Design</h4>
            <h3 className="text-4xl font-bold">Design</h3>
            <p className="text-white/60 text-sm md:text-base lg:text-lg">Our design team transforms your vision into precise, buildable plans. We provide full architectural design, interior planning, 3D visualization, permit-ready documentation, and site planning.</p>
          </div>
          <div>
            
          </div>
        </section>

        <section className="min-h-[500px] md:grid md:grid-cols-2">
          
            <p>1st section</p>
          
          <div className="flex flex-col mx-auto my-auto">
            <h2 className="text-8xl font-sans font-bold">02</h2>
            <h3 className="text-4xl font-bold">Construction</h3>
            <p className="text-white/60 text-sm md:text-base lg:text-lg">We build your dream home with precision and quality.</p>
          </div>
        </section>
      </main>
    );
}