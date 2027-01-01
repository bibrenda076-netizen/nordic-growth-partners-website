import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#1A1A1A]">
      {/* Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#FAFAF8]/90 backdrop-blur-md border-b border-[#E8E6E1]">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <Image
              src="/logo.png"
              alt="Nordic Growth Partners"
              width={44}
              height={44}
              priority
              className="w-11 h-11 transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <div className="hidden sm:block">
              <span className="text-[17px] font-medium tracking-tight block leading-tight text-[#0B3D2E]">
                Nordic Growth Partners
              </span>
              <span className="text-[10px] tracking-[0.18em] text-[#8A8A8A] uppercase">
                Intelligence · Partnership · Growth
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-9 text-[13px] tracking-wide text-[#3A3A3A]">
            <Link href="#about" className="hover:text-[#0B3D2E] transition-colors duration-300">About</Link>
            <Link href="#services" className="hover:text-[#0B3D2E] transition-colors duration-300">Services</Link>
            <Link href="#approach" className="hover:text-[#0B3D2E] transition-colors duration-300">Approach</Link>
            <Link href="#deliverables" className="hover:text-[#0B3D2E] transition-colors duration-300">Deliverables</Link>
            <Link href="#contact" className="hover:text-[#0B3D2E] transition-colors duration-300">Contact</Link>
          </nav>

          <Link
            href="#contact"
            className="hidden sm:inline-flex items-center px-5 py-2.5 bg-[#0B3D2E] text-white text-[13px] tracking-wide rounded-full hover:bg-[#0A3326] transition-all duration-300"
          >
            Request Free Sample
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-36 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[12px] uppercase tracking-[0.28em] text-[#C9A227] mb-7">
            United Kingdom · Finland · Germany · Wider Europe
          </p>
          <h1 className="text-[2rem] sm:text-[2.75rem] md:text-[3.25rem] font-light leading-[1.18] tracking-tight text-[#0B3D2E] mb-6">
            Helping European freight forwarders and businesses win mid-market shippers with verified intelligence.
          </h1>
          <p className="text-[17px] text-[#5C5C5C] max-w-2xl mx-auto leading-relaxed mb-11">
            Research-first lead generation. 100% human-verified. CRM-ready in 3–10 days.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-18">
            <Link
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-[#0B3D2E] text-white text-[13px] tracking-wide rounded-full hover:bg-[#0A3326] transition-all duration-300"
            >
              Request a Free 4-Account Sample
            </Link>
            <Link
              href="#services"
              className="inline-flex items-center justify-center px-8 py-3.5 border border-[#0B3D2E]/80 text-[#0B3D2E] text-[13px] tracking-wide rounded-full hover:bg-[#0B3D2E] hover:text-white transition-all duration-300"
            >
              Explore services
            </Link>
          </div>

          <div className="max-w-5xl mx-auto pt-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-10 lg:gap-y-0">
              {[
                { value: "100%", label: "Human Verified", sub: "Every prospect manually reviewed" },
                { value: "CRM Ready", label: "Excel · CSV · HubSpot · Salesforce", sub: "Structured for immediate use" },
                { value: "3–10 Days", label: "Typical Delivery", sub: "Transparent, scoped turnaround" },
                { value: "Focused", label: "United Kingdom · Finland · Germany", sub: "Wider European markets" },
              ].map((item) => (
                <div key={item.label} className="group text-center lg:text-left">
                  <div className="h-px w-8 bg-[#C9A227] mb-5 mx-auto lg:mx-0 transition-all duration-300 group-hover:w-14" />
                  <p className="text-[1.75rem] md:text-[2rem] font-light tracking-tight text-[#0B3D2E] mb-1.5">{item.value}</p>
                  <p className="text-[13px] font-medium text-[#0B3D2E] tracking-wide mb-1">{item.label}</p>
                  <p className="text-[12px] text-[#8A8A8A] leading-relaxed">{item.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-[#C9A227]/30 flex-shrink-0">
            <Image
              src="/founder.jpg"
              alt="Festus Ayanjong"
              width={192}
              height={192}
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div>
            <p className="text-[12px] uppercase tracking-[0.25em] text-[#C9A227] mb-3">Founder</p>
            <h2 className="text-[1.75rem] font-light text-[#0B3D2E] mb-4">Festus Ayanjong</h2>
            <p className="text-[16px] text-[#5C5C5C] leading-relaxed">
              Nordic Growth Partners was built to give independent freight forwarders and ambitious European businesses a reliable way to reach real mid-market shippers — without buying recycled lists or wasting time on unverified contacts. Every account is researched and manually verified before it reaches you.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <p className="text-sm tracking-wide text-[#C9A227] mb-3 uppercase text-center">Testimonials</p>
          <h2 className="text-3xl font-medium text-[#0B3D2E] mb-12 text-center">What Our Clients Say</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-[#FAFAF8] p-6 rounded-2xl border border-[#EDEBE6]">
              <p className="text-[#3A3A3A] leading-relaxed mb-6">
                “Nordic Growth Partners delivered verified shippers on our exact lanes. We closed two new accounts within the first month.”
              </p>
              <p className="font-medium text-[#0B3D2E]">James M.</p>
              <p className="text-sm text-[#8A8A8A]">Freight Forwarder, UK</p>
            </div>

            <div className="bg-[#FAFAF8] p-6 rounded-2xl border border-[#EDEBE6]">
              <p className="text-[#3A3A3A] leading-relaxed mb-6">
                “The quality of the contacts was excellent. No recycled lists — just real decision-makers who actually ship on our corridors.”
              </p>
              <p className="font-medium text-[#0B3D2E]">Sarah K.</p>
              <p className="text-sm text-[#8A8A8A]">Haulier, Ireland</p>
            </div>

            <div className="bg-[#FAFAF8] p-6 rounded-2xl border border-[#EDEBE6]">
              <p className="text-[#3A3A3A] leading-relaxed mb-6">
                “Zero risk approach worked perfectly for us. We inspected the first 10 accounts before paying and were impressed with the accuracy.”
              </p>
              <p className="font-medium text-[#0B3D2E]">David L.</p>
              <p className="text-sm text-[#8A8A8A]">Logistics Manager, Netherlands</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA after Testimonials */}
      <section className="py-16 px-6 bg-[#0B3D2E] text-white text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-light mb-4">Ready to see real shippers on your lanes?</h2>
          <p className="text-white/75 mb-8">Request a free 4-account sample and judge the quality yourself.</p>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-3.5 bg-white text-[#0B3D2E] text-sm tracking-wide rounded-full hover:bg-[#F5F5F0] transition-all"
          >
            Request Free Sample
          </a>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 px-6 bg-[#FAFAF8]">
        <div className="max-w-3xl mx-auto">
          <p className="text-[12px] uppercase tracking-[0.25em] text-[#C9A227] mb-5">About Us</p>
          <h2 className="text-[2rem] font-light text-[#0B3D2E] mb-8 tracking-tight">
            A research-first consultancy for ambitious European businesses
          </h2>
          <p className="text-[17px] text-[#5C5C5C] leading-[1.75]">
            Nordic Growth Partners is a European business consultancy built for small and medium-sized businesses that need a disciplined path to new customers. We identify qualified prospects, verify them by hand, and organise the results into a structure our clients can act on immediately. Our method rests on research rather than volume: every prospect is selected because the fit is right, not because a list was easy to buy.
          </p>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <p className="text-[12px] uppercase tracking-[0.25em] text-[#C9A227] mb-5 text-center">Services</p>
          <h2 className="text-[2rem] font-light text-[#0B3D2E] mb-12 text-center tracking-tight">
            Verified shipper intelligence for freight forwarders
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-[#FAFAF8] p-7 rounded-2xl border border-[#EDEBE6]">
              <h3 className="text-lg font-medium text-[#0B3D2E] mb-3">Lane-Matched Shipper Research</h3>
              <p className="text-[#5C5C5C] leading-relaxed">
                We identify mid-market shippers that actually move freight on your specific corridors across the UK, Ireland, Europe, and West Africa.
              </p>
            </div>
            <div className="bg-[#FAFAF8] p-7 rounded-2xl border border-[#EDEBE6]">
              <h3 className="text-lg font-medium text-[#0B3D2E] mb-3">Human-Verified Decision Makers</h3>
              <p className="text-[#5C5C5C] leading-relaxed">
                Every contact is manually verified. You receive real names, titles, and direct details of people who influence or own freight decisions.
              </p>
            </div>
            <div className="bg-[#FAFAF8] p-7 rounded-2xl border border-[#EDEBE6]">
              <h3 className="text-lg font-medium text-[#0B3D2E] mb-3">CRM-Ready Delivery</h3>
              <p className="text-[#5C5C5C] leading-relaxed">
                Accounts are delivered in clean Excel, CSV, or directly into HubSpot/Salesforce — structured and ready for your commercial team to use.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="approach" className="py-24 px-6 bg-[#FAFAF8]">
        <div className="max-w-5xl mx-auto">
          <p className="text-[12px] uppercase tracking-[0.25em] text-[#C9A227] mb-5 text-center">Approach</p>
          <h2 className="text-[2rem] font-light text-[#0B3D2E] mb-12 text-center tracking-tight">
            How it works
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-5 rounded-full bg-[#0B3D2E] text-white flex items-center justify-center text-lg font-medium">1</div>
              <h3 className="text-[#0B3D2E] font-medium mb-2">Share your lanes</h3>
              <p className="text-[#5C5C5C] text-sm leading-relaxed">Tell us the corridors and ideal shipper profile you want to target.</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-5 rounded-full bg-[#0B3D2E] text-white flex items-center justify-center text-lg font-medium">2</div>
              <h3 className="text-[#0B3D2E] font-medium mb-2">We research</h3>
              <p className="text-[#5C5C5C] text-sm leading-relaxed">Our team finds and manually verifies mid-market shippers that match your lanes.</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-5 rounded-full bg-[#0B3D2E] text-white flex items-center justify-center text-lg font-medium">3</div>
              <h3 className="text-[#0B3D2E] font-medium mb-2">Review sample</h3>
              <p className="text-[#5C5C5C] text-sm leading-relaxed">You receive a free 4-account sample to judge the quality before deciding.</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-5 rounded-full bg-[#0B3D2E] text-white flex items-center justify-center text-lg font-medium">4</div>
              <h3 className="text-[#0B3D2E] font-medium mb-2">Full delivery</h3>
              <p className="text-[#5C5C5C] text-sm leading-relaxed">Approve the quality and receive your full set of verified accounts, CRM-ready.</p>
            </div>
          </div>
        </div>
      </section>
{/* Sample Brief */}
<section className="py-24 px-6 bg-white">
  <div className="max-w-5xl mx-auto">
    <p className="text-[12px] uppercase tracking-[0.25em] text-[#C9A227] mb-5 text-center">Sample Deliverable</p>
    <h2 className="text-[2rem] font-light text-[#0B3D2E] mb-6 text-center tracking-tight">
      What a verified brief looks like
    </h2>
    <p className="text-[17px] text-[#5C5C5C] leading-relaxed max-w-2xl mx-auto text-center mb-12">
      This is the format of the lane-matched shipper intelligence we deliver. All company names and contacts shown here are placeholders. Real client briefs include verified decision-makers and direct details on your exact lanes.
    </p>

    <div className="rounded-xl overflow-hidden border border-[#EDEBE6] shadow-sm">
      <Image
        src="/sample-brief-1.jpg"
        alt="Sample Lane-Matched Shipper Intelligence Brief"
        width={1200}
        height={700}
        className="w-full h-auto"
      />
    </div>

    <p className="text-[13px] text-[#8A8A8A] text-center mt-8">
      Request a free 4-account sample to see the full quality on your corridors.
    </p>
  </div>
</section>

{/* Company Profile */}
<section className="py-24 px-6 bg-[#FAFAF8]">
  <div className="max-w-5xl mx-auto">
    <p className="text-[12px] uppercase tracking-[0.25em] text-[#C9A227] mb-5 text-center">Overview</p>
    <h2 className="text-[2rem] font-light text-[#0B3D2E] mb-6 text-center tracking-tight">
      How we support European businesses
    </h2>
    <p className="text-[17px] text-[#5C5C5C] leading-relaxed max-w-2xl mx-auto text-center mb-12">
      Research-first consulting across lead generation, market intelligence, and strategic growth for freight forwarders and ambitious European companies.
    </p>

    <div className="rounded-xl overflow-hidden border border-[#EDEBE6] shadow-sm">
      <Image
        src="/sample-brief-2.jpg"
        alt="Nordic Growth Partners company overview and services"
        width={1200}
        height={700}
        className="w-full h-auto"
      />
    </div>
  </div>
</section>
      {/* Contact */}
      <section id="contact" className="py-28 px-6 bg-[#0B3D2E] text-white">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-[12px] uppercase tracking-[0.25em] text-[#C9A227] mb-6">Next Step</p>
          <h2 className="text-[2.25rem] font-light leading-tight mb-8 tracking-tight">
            Request a Free 4-Account Sample
          </h2>
          <p className="text-[17px] text-white/75 mb-10 leading-relaxed max-w-xl mx-auto">
            Tell us your lanes and ideal shipper profile. We’ll send four verified accounts so you can judge the quality firsthand.
          </p>
          <a
            href="mailto:festus@nordicgrowthpartners.eu"
            className="inline-flex items-center justify-center px-9 py-4 bg-white text-[#0B3D2E] text-[14px] tracking-wide rounded-full hover:bg-[#F5F5F0] transition-all duration-300 mb-6"
          >
            festus@nordicgrowthpartners.eu
          </a>
          <p className="text-[13px] text-white/50">
            Serving businesses across the United Kingdom, Finland, Germany, and wider Europe
          </p>
        </div>
      </section>

      <footer className="py-12 px-6 bg-[#0B3D2E] text-white border-t border-white/10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <Image src="/logo.png" alt="Nordic Growth Partners" width={32} height={32} className="w-8 h-8" />
            <span className="text-sm">Nordic Growth Partners</span>
          </div>
          <p className="text-sm text-white/60">
            © {new Date().getFullYear()} Nordic Growth Partners. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="mailto:festus@nordicgrowthpartners.eu" className="text-sm text-white/80 hover:text-white">
              festus@nordicgrowthpartners.eu
            </a>
            <a href="https://www.linkedin.com/company/nordicgrowthpartners/" target="_blank" rel="noopener noreferrer" className="text-sm text-white/80 hover:text-white">
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}