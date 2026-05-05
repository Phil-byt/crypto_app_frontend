import companyImg from '../assets/img/company_upsell.png';

export default function Businesses() {
  return (
    <div className="bg-white pt-16">
      <section className="max-w-[1440px] mx-auto px-6 py-24 flex flex-col md:flex-row items-center gap-16">
        <div className="md:w-1/2 space-y-8">
          <h1 className="text-5xl md:text-7xl font-bold text-[#0a0b0d] leading-tight">
            Crypto solutions for your business.
          </h1>
          <p className="text-xl text-[#5b616e] leading-relaxed">
            Accept payments, manage treasury, and access global liquidity with Coinbase's suite of business tools.
          </p>
          <div className="flex gap-4">
            <button className="bg-[#0052ff] text-white px-8 py-4 text-lg font-bold rounded-xl hover:bg-[#004ada] transition-all">
              Get Started
            </button>
            <button className="bg-[#f0f5ff] text-[#0052ff] px-8 py-4 text-lg font-bold rounded-xl hover:bg-[#e0ebff] transition-all">
              Contact Sales
            </button>
          </div>
        </div>
        <div className="md:w-1/2">
          <img src={companyImg} alt="Coinbase for Business" className="w-full rounded-[2rem] shadow-xl" />
        </div>
      </section>

      <section className="bg-[#f9f9f9] py-24">
        <div className="max-w-[1440px] mx-auto px-6 grid md:grid-cols-3 gap-8">
          <div className="bg-white p-10 rounded-[2rem] border border-[#eceff1]">
            <h3 className="text-2xl font-bold mb-4">Accept Crypto</h3>
            <p className="text-[#5b616e] font-medium">Let your customers pay with Bitcoin, Ethereum, and other top cryptocurrencies via Coinbase Commerce.</p>
          </div>
          <div className="bg-white p-10 rounded-[2rem] border border-[#eceff1]">
            <h3 className="text-2xl font-bold mb-4">Corporate Treasury</h3>
            <p className="text-[#5b616e] font-medium">Add crypto to your balance sheet with our secure, regulated institutional-grade custody platform.</p>
          </div>
          <div className="bg-white p-10 rounded-[2rem] border border-[#eceff1]">
            <h3 className="text-2xl font-bold mb-4">Global Payments</h3>
            <p className="text-[#5b616e] font-medium">Move money across borders instantly and with lower fees using USDC and the blockchain.</p>
          </div>
        </div>
      </section>
    </div>
  );
}