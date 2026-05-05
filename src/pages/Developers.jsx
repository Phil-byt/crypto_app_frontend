import developersImg from '../assets/img/developers_upsell_cdxv2_2.jpg';

export default function Developers() {
  return (
    <div className="bg-[#0a0b0d] min-h-screen pt-16 text-white">
      <section className="max-w-[1440px] mx-auto px-6 py-24 flex flex-col md:flex-row items-center gap-16">
        <div className="md:w-1/2 space-y-8">
          <p className="text-[#0052ff] font-bold tracking-[0.2em] uppercase">Coinbase Developer Platform</p>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Build the future of finance.
          </h1>
          <p className="text-xl text-gray-400 leading-relaxed">
            Powerful APIs, SDKs, and infrastructure to seamlessly integrate crypto into your applications.
          </p>
          <div className="flex gap-4">
            <button className="bg-[#0052ff] text-white px-8 py-4 text-lg font-bold rounded-xl hover:bg-[#004ada] transition-all">
              Start Building
            </button>
            <button className="bg-transparent border border-gray-600 text-white px-8 py-4 text-lg font-bold rounded-xl hover:bg-gray-800 transition-all">
              Read Docs
            </button>
          </div>
        </div>
        <div className="md:w-1/2">
          <img src={developersImg} alt="Coinbase Developers" className="w-full rounded-[2rem] shadow-2xl opacity-90" />
        </div>
      </section>
    </div>
  );
}