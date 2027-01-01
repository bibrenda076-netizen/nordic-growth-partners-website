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

          {/* Trust Metrics */}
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

      {/* Footer remains largely the same — update the email links to festus@nordicgrowthpartners.eu */}
    </div>
  );
}