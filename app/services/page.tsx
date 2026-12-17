import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

export default function Services() {
    return (
      <main>
        <section className="relative min-h-[200px] md:max-h-screen[300px] xl:min-h-[250px] bg-[var(--dirty-gray)]">

          <div className="py-10 px-30 xl:px-60 max-w-6xl">
          <span className="text-xs md:text-sm font-bold uppercase tracking-[0.25em] text- mb-4 text-[var(--accent2)] tracking-wildest">
            What We Offer
          </span>
          
          <h1 className="text-5xl md:text-6xl lg:text-6xl font-black tracking-tight leading-[1.05] lg:py-3">Our Services</h1>
          <p className="text-white/60 text-sm md:text-base lg:text-lg">Four areas of expertise. One trusted company.</p>
          </div>

        </section>

        <section className="grid lg:grid-cols-2 min-h-[850px] lg:min-h-[500px] max-w-6xl mx-auto">                          {/* 1st section */}
          <div className="flex flex-col mx-auto my-auto sm:w-[85%] md:w-[80%] lg:w-full"> {/* 1st section left side */}
            <h2 className="text-8xl font-sans font-bold text-gray-400">01</h2>
            <h4 className="text-[var(--accent2)] md:text-base lg:text-lg font-bold tracking-wider">Architectural & Project Design</h4>
            <h3 className="text-4xl font-bold">Design</h3>
            <p className="text-white/60 text-sm md:text-base lg:text-lg">Our design team transforms your vision into precise, buildable plans. We provide full architectural design, interior planning, 3D visualization, permit-ready documentation, and site planning.</p>

            <div className="grid grid-cols-2 my-5 gap-4">
              <div>
                <p><span className="text-[var(--accent2)] mr-2">✓</span> Residential Lots</p>
                <p><span className="text-[var(--accent2)] mr-2">✓</span> House & Lot Packages</p>
                <p><span className="text-[var(--accent2)] mr-2">✓</span> Commercial Properties</p>
              </div>
              <div>
                <p><span className="text-[var(--accent2)] mr-2">✓</span> Rental Properties</p>
                <p><span className="text-[var(--accent2)] mr-2">✓</span> Investment Consultation</p>
                <p><span className="text-[var(--accent2)] mr-2">✓</span> Property Valuation</p>
              </div>
            </div>
            <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-3 bg-white text-black px-3 py-2 mt-4 text-sm font-semibold tracking-wide transition-all duration-300 hover:bg-[var(--accent2)] hover:text-white w-fit"
              >
                Inquire About Design
                <span className="text-lg">↗</span>
              </Link>
          </div>
          <div className="flex flex-col mx-auto my-auto">
            <Image src="/Images/Services/design143.jpg" 
              alt="Design" 
              width={600} 
              height={500} 
              className="object-cover w-full lg:w-[600px]"
            />
          </div>
        </section>

        <section className="bg-[var(--dirty-gray)] ">                     {/* 2nd section */}
        <div className=" min-h-[850px] lg:min-h-[500px] lg:max-w-6xl mx-auto grid lg:grid-cols-2 items-center">
          <div className="order-last lg:order-first flex flex-col mx-auto lg:my-auto">
          <Image src="/Images/Services/construction317.png" 
              alt="Construction" 
              width={550} 
              height={400} 
              className="object-cover"
            />
          </div>
          <div className="flex flex-col sm:w-[85%] md:w-[80%] lg:w-[90%] mx-auto">
            <h2 className="text-8xl font-sans font-bold text-gray-400">02</h2>
            <h4 className="text-[var(--accent2)] md:text-base lg:text-lg font-bold tracking-wider">
              Build with Confidence
            </h4>
            <h3 className="text-4xl font-bold">Construction</h3>
            <p className="text-white/60 text-sm md:text-base lg:text-lg">
              From foundation to finishing, our construction team delivers quality builds on time and within budget.
            </p>
            <div className="grid grid-cols-2 mt-8">
              <p><span className="text-[var(--accent2)] mr-2">✓</span> Residential Construction</p>
              <p><span className="text-[var(--accent2)] mr-2">✓</span> Commercial Construction</p>
              <p><span className="text-[var(--accent2)] mr-2">✓</span> Design & Build Projects</p>
              <p><span className="text-[var(--accent2)] mr-2">✓</span> Renovation & Fit-Out</p>
              <p><span className="text-[var(--accent2)] mr-2">✓</span> Construction Management</p>
              <p><span className="text-[var(--accent2)] mr-2">✓</span> Quality Assurance</p>
            </div>
            <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-4 bg-white text-black px-3 py-2 mt-4 text-sm font-semibold tracking-wide transition-all duration-300 hover:bg-[var(--accent2)] hover:text-white w-fit"
              >
                Inquire About Construction
                <span className="text-lg">↗</span>
              </Link>
          </div>

      </div> 
        </section>

        <section className="grid lg:grid-cols-2 max-w-6xl mx-auto  min-h-[850px] lg:min-h-[500px]"> {/* 3rd section */}

          <div className="flex flex-col mx-auto my-auto sm:w-[85%] md:w-[80%] lg:w-[90%]">
            <h2 className="text-8xl font-sans font-bold text-gray-400">03</h2>
            <h4 className="text-[var(--accent2)] md:text-base lg:text-lg font-bold tracking-wider">Buy, Sell, Invest</h4>
            <h3 className="text-4xl font-bold">Real Estate</h3>
            <p className="text-white/60 text-sm md:text-base lg:text-lg">Browse our curated portfolio of residential lots, house and lot packages, commercial properties, and rental units across Metro Cebu. Our licensed brokers guide every transaction from inquiry to title.</p>
            <div className="grid grid-cols-2 my-5 gap-4">
            <div>
              <p><span className="text-[var(--accent2)] mr-2">✓</span> Residential Lots</p>
              <p><span className="text-[var(--accent2)] mr-2">✓</span> House & Lot Packages</p>
              <p><span className="text-[var(--accent2)] mr-2">✓</span> Commercial Properties</p>
            </div>
            <div>
            <p><span className="text-[var(--accent2)] mr-2">✓</span> Rental Properties</p>
              <p><span className="text-[var(--accent2)] mr-2">✓</span> Investment Consultation</p>
              <p><span className="text-[var(--accent2)] mr-2">✓</span> Property Valuation</p>
            </div>
          </div>
          <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-4 bg-white text-black px-3 py-2 mt-4 text-sm font-semibold tracking-wide transition-all duration-300 hover:bg-[var(--accent2)] hover:text-white w-fit"
              >
                Inquire About Real Estate
                <span className="text-lg">↗</span>
              </Link>
          </div>
          <div className="flex flex-col mx-auto my-auto">
            <Image src="/Images/Services/real-estate438.png" 
                alt="Real Estate" 
                width={550} 
                height={400} 
                className="object-cover"
              />
          </div>
        </section>

        <section className="bg-[var(--dirty-gray)]"> {/* 4th section */}
          <div className="grid lg:grid-cols-2 max-w-6xl mx-auto min-h-[850px] lg:min-h-[500px]">
            <div className="order-last lg:order-first flex flex-col mx-auto my-auto">
              <Image src="/Images/Services/real-estate314.png" 
                  alt="Property Management" 
                  width={550} 
                  height={400} 
                  className="object-cover"
                />
            </div>
              
              <div className="flex flex-col my-auto mx-auto sm:w-[85%] md:w-[80%] lg:w-[90%]"> {/* 4th section right side */}
                <h2 className="text-8xl font-sans font-bold text-gray-400">04</h2>
                <h4 className="text-[var(--accent2)] md:text-base lg:text-lg font-bold tracking-wider">Protect Your Investment</h4>
                <h3 className="text-4xl font-bold">Property Management</h3>
                <p className="text-white/60 text-sm md:text-base lg:text-lg">Our property management division offers comprehensive services for property owners. We handle tenants, maintenance, finances, and compliance — so you can enjoy passive income without the operational burden.</p>
                <div className="grid grid-cols-2 my-5 gap-4">
                <div>
                  <p><span className="text-[var(--accent2)] mr-2">✓</span> Tenant Screening & Placement</p>
                  <p><span className="text-[var(--accent2)] mr-2">✓</span> Property Maintenance</p>
                  <p><span className="text-[var(--accent2)] mr-2">✓</span> Financial Reporting</p>
                </div>
                <div>
                  <p><span className="text-[var(--accent2)] mr-2">✓</span> Rent Collection & Disbursement</p>
                  <p><span className="text-[var(--accent2)] mr-2">✓</span> Regular Inspections</p>
                  <p><span className="text-[var(--accent2)] mr-2">✓</span> Legal Compliance</p>
                </div>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-4 bg-white text-black px-3 py-2 mt-4 text-sm font-semibold tracking-wide transition-all duration-300 hover:bg-[var(--accent2)] hover:text-white w-fit"
              >
                Inquire About Real Estate
                <span className="text-lg">↗</span>
              </Link>
              </div>
          </div>
        </section>
      </main>
    );
}