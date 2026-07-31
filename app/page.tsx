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
            Start a conversation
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
            Helping European businesses grow smarter through research, intelligence, and strategic partnerships.
          </h1>
          <p className="text-[17px] text-[#5C5C5C] max-w-2xl mx-auto leading-relaxed mb-11">
            Turning market intelligence into predictable growth.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-18">
            <Link
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-[#0B3D2E] text-white text-[13px] tracking-wide rounded-full hover:bg-[#0A3326] transition-all duration-300"
            >
              Start a conversation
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
                {
                  value: "100%",
                  label: "Human Verified",
                  sub: "Every prospect manually reviewed",
                },
                {
                  value: "CRM Ready",
                  label: "Excel · CSV · HubSpot · Salesforce",
                  sub: "Structured for immediate use",
                },
                {
                  value: "3–10 Days",
                  label: "Typical Delivery",
                  sub: "Transparent, scoped turnaround",
                },
                {
                  value: "Focused",
                  label: "United Kingdom · Finland · Germany",
                  sub: "Wider European markets",
                },
              ].map((item) => (
                <div key={item.label} className="group text-center lg:text-left">
                  <div className="h-px w-8 bg-[#C9A227] mb-5 mx-auto lg:mx-0 transition-all duration-300 group-hover:w-14" />
                  <p className="text-[1.75rem] md:text-[2rem] font-light tracking-tight text-[#0B3D2E] mb-1.5">
                    {item.value}
                  </p>
                  <p className="text-[13px] font-medium text-[#0B3D2E] tracking-wide mb-1">
                    {item.label}
                  </p>
                  <p className="text-[12px] text-[#8A8A8A] leading-relaxed">
                    {item.sub}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <p className="text-[12px] uppercase tracking-[0.25em] text-[#C9A227] mb-5">About Us</p>
          <h2 className="text-[2rem] font-light text-[#0B3D2E] mb-8 tracking-tight">
            A research-first consultancy for ambitious European businesses
          </h2>
          <p className="text-[17px] text-[#5C5C5C] leading-[1.75]">
            Nordic Growth Partners is a European business consultancy built for small and medium-sized businesses that need a disciplined path to new customers. We identify qualified prospects, verify them by hand, and organise the results into a structure our clients can act on immediately. Our method rests on research rather than volume: every prospect is selected because the fit is right, not because a list was easy to buy. We exist to give business leaders the confidence to make decisions grounded in evidence, a pipeline of qualified prospects worth acting on, and a foundation for sustainable, long-term growth.
          </p>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 px-6 bg-[#FAFAF8]">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-xl mb-16">
            <p className="text-[12px] uppercase tracking-[0.25em] text-[#C9A227] mb-5">What We Do</p>
            <h2 className="text-[2rem] font-light text-[#0B3D2E] tracking-tight">
              Focused expertise for lasting growth
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {[
              {
                title: "B2B Lead Generation",
                desc: "Qualified prospects delivered on a defined schedule, so your team spends its time selling rather than searching.",
              },
              {
                title: "Market Research",
                desc: "A clear, evidence-based view of your market, competitors, and buyers before resources are committed.",
              },
              {
                title: "AI-Assisted Business Development",
                desc: "Technology applied to research and outreach, with every result reviewed and verified by a person.",
              },
              {
                title: "Sales Intelligence",
                desc: "Structured data on the accounts and contacts that matter most, organised for direct use in your CRM.",
              },
              {
                title: "Market Expansion",
                desc: "A grounded assessment of new markets, so expansion decisions rest on evidence, not assumption.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="group bg-white p-9 rounded-2xl border border-[#EDEBE6] hover:border-[#C9A227]/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_-12px_rgba(11,61,46,0.08)]"
              >
                <div className="h-px w-10 bg-[#C9A227] mb-6 transition-all duration-300 group-hover:w-16" />
                <h3 className="text-[18px] font-medium text-[#0B3D2E] mb-3 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-[15px] text-[#5C5C5C] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Research Wins */}
      <section id="approach" className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-xl mb-16">
            <p className="text-[12px] uppercase tracking-[0.25em] text-[#C9A227] mb-5">Our Approach</p>
            <h2 className="text-[2rem] font-light text-[#0B3D2E] tracking-tight">
              Why Research Wins
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
            {/* Traditional */}
            <div className="p-10 rounded-2xl bg-[#FAFAF8] border border-[#EDEBE6]">
              <p className="text-[13px] uppercase tracking-[0.2em] text-[#8A8A8A] mb-8">
                Traditional Prospecting
              </p>
              <ul className="space-y-5">
                {[
                  "Random databases",
                  "Mass scraping",
                  "Unverified contacts",
                  "Generic lists",
                  "Poor conversion potential",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-4 text-[15px] text-[#5C5C5C]">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#C4C4C4] flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Nordic */}
            <div className="p-10 rounded-2xl bg-[#0B3D2E] text-white">
              <p className="text-[13px] uppercase tracking-[0.2em] text-[#C9A227] mb-8">
                Nordic Growth Partners
              </p>
              <ul className="space-y-5">
                {[
                  "Research-first methodology",
                  "Human verification",
                  "Qualified, high-fit prospects",
                  "CRM-ready delivery",
                  "Evidence-based targeting",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-4 text-[15px] text-white/90">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#C9A227] flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* What Clients Receive */}
      <section id="deliverables" className="py-24 px-6 bg-[#FAFAF8]">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-xl mb-16">
            <p className="text-[12px] uppercase tracking-[0.25em] text-[#C9A227] mb-5">Deliverables</p>
            <h2 className="text-[2rem] font-light text-[#0B3D2E] tracking-tight">
              What Clients Receive
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {[
              "Market Research Report",
              "Lead Intelligence Report",
              "Qualified Prospect List",
              "CRM-ready Spreadsheet",
              "Market Expansion Analysis",
              "Buyer Profile",
            ].map((item) => (
              <div
                key={item}
                className="group bg-white p-8 rounded-2xl border border-[#EDEBE6] hover:border-[#C9A227]/40 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="h-28 mb-7 rounded-xl bg-gradient-to-br from-[#F5F4F0] to-[#EDEBE6] flex items-center justify-center overflow-hidden">
                  <div className="w-16 h-20 bg-white shadow-sm rounded border border-[#E8E6E1] flex flex-col items-center justify-center gap-1.5">
                    <div className="w-8 h-1 bg-[#C9A227]/60 rounded-full" />
                    <div className="w-10 h-1 bg-[#0B3D2E]/20 rounded-full" />
                    <div className="w-7 h-1 bg-[#0B3D2E]/15 rounded-full" />
                    <div className="w-9 h-1 bg-[#0B3D2E]/10 rounded-full" />
                  </div>
                </div>
                <h3 className="text-[16px] font-medium text-[#0B3D2E] tracking-tight">
                  {item}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-xl mb-16">
            <p className="text-[12px] uppercase tracking-[0.25em] text-[#C9A227] mb-5">Our Process</p>
            <h2 className="text-[2rem] font-light text-[#0B3D2E] tracking-tight">
              How we work
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {[
              { num: "01", title: "Research", desc: "Identify the right prospects using market and company-level data." },
              { num: "02", title: "Verify", desc: "Confirm accuracy and relevance through manual review." },
              { num: "03", title: "Organise", desc: "Structure findings into a CRM-ready format." },
              { num: "04", title: "Deliver", desc: "Provide results within the agreed turnaround window." },
              { num: "05", title: "Support", desc: "Remain available to refine targeting as priorities evolve." },
            ].map((item) => (
              <div key={item.num} className="group">
                <span className="text-[2rem] font-light text-[#C9A227] block mb-4 tracking-tight">
                  {item.num}
                </span>
                <h3 className="text-[16px] font-medium text-[#0B3D2E] mb-2 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-[14px] text-[#5C5C5C] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="py-24 px-6 bg-[#FAFAF8]">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[12px] uppercase tracking-[0.25em] text-[#C9A227] mb-5">Our Principles</p>
          <h2 className="text-[2rem] font-light text-[#0B3D2E] mb-14 tracking-tight">
            What we stand for
          </h2>
          <div className="grid sm:grid-cols-2 gap-5 text-left">
            {[
              "Research before prospecting.",
              "Accuracy before speed.",
              "Partnership before transactions.",
              "Long-term value over short-term gains.",
            ].map((principle) => (
              <div
                key={principle}
                className="flex items-start gap-4 p-6 bg-white rounded-xl border border-[#EDEBE6]"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[#C9A227] mt-2.5 flex-shrink-0" />
                <p className="text-[15px] text-[#0B3D2E] font-medium tracking-tight">
                  {principle}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-28 px-6 bg-[#0B3D2E] text-white">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-[12px] uppercase tracking-[0.25em] text-[#C9A227] mb-6">
            Next Step
          </p>
          <h2 className="text-[2.25rem] font-light leading-tight mb-8 tracking-tight">
            Let’s discuss your growth ambitions
          </h2>
          <p className="text-[17px] text-white/75 mb-12 leading-relaxed max-w-xl mx-auto">
            Whether you are scaling in the Nordics or looking to enter the region, we would be glad to explore how we can support you.
          </p>
          <a
            href="mailto:nordicgrowthpartners.eu@gmail.com"
            className="inline-flex items-center justify-center px-9 py-4 bg-white text-[#0B3D2E] text-[14px] tracking-wide rounded-full hover:bg-[#F5F5F0] transition-all duration-300 mb-8"
          >
            nordicgrowthpartners.eu@gmail.com
          </a>
          <p className="text-[13px] text-white/50">
            Serving businesses across the United Kingdom, Finland, Germany, and wider Europe
          </p>
        </div>
      </section>

      {/* Premium Footer */}
      <footer className="bg-[#0A2F24] text-white/80 pt-20 pb-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
            {/* Company */}
            <div>
              <p className="text-[12px] uppercase tracking-[0.2em] text-[#C9A227] mb-6">
                Company
              </p>
              <ul className="space-y-3 text-[14px]">
                <li><Link href="#about" className="hover:text-white transition-colors">About</Link></li>
                <li><Link href="#approach" className="hover:text-white transition-colors">Approach</Link></li>
                <li><Link href="#deliverables" className="hover:text-white transition-colors">Deliverables</Link></li>
                <li><Link href="#contact" className="hover:text-white transition-colors">Contact</Link></li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <p className="text-[12px] uppercase tracking-[0.2em] text-[#C9A227] mb-6">
                Services
              </p>
              <ul className="space-y-3 text-[14px]">
                <li>B2B Lead Generation</li>
                <li>Market Research</li>
                <li>Sales Intelligence</li>
                <li>Market Expansion</li>
              </ul>
            </div>

            {/* Industries */}
            <div>
              <p className="text-[12px] uppercase tracking-[0.2em] text-[#C9A227] mb-6">
                Industries
              </p>
              <ul className="space-y-3 text-[14px]">
                <li>Logistics</li>
                <li>Manufacturing</li>
                <li>Technology</li>
                <li>Professional Services</li>
                <li>Import & Export</li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <p className="text-[12px] uppercase tracking-[0.2em] text-[#C9A227] mb-6">
                Contact
              </p>
              <ul className="space-y-3 text-[14px]">
                <li>
                  <a href="mailto:nordicgrowthpartners.eu@gmail.com" className="hover:text-white transition-colors">
                    nordicgrowthpartners.eu@gmail.com
                  </a>
                </li>
                <li>
                  <a
                    href="https://linkedin.com/company/nordic-growth-partners"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    LinkedIn
                  </a>
                </li>
                <li className="pt-2 text-[13px] text-white/50 leading-relaxed">
                  United Kingdom · Finland<br />
                  Germany · Wider Europe
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-10 border-t border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
            <div className="flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="Nordic Growth Partners"
                width={28}
                height={28}
                className="w-7 h-7 opacity-80"
              />
              <div>
                <p className="text-[14px] text-white/90">Nordic Growth Partners</p>
                <p className="text-[12px] text-white/40 mt-0.5">
                  Research-first consulting for European growth
                </p>
              </div>
            </div>
            <p className="text-[12px] text-white/40">
              © {new Date().getFullYear()} Nordic Growth Partners. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}