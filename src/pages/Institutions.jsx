import institutionsImg from '../assets/img/institutions_upsell.png';

export default function Institutions() {
  return (
    <div className="bg-[#0a0b0d] min-h-screen pt-16">
      <section className="max-w-[1440px] mx-auto px-6 py-24 flex flex-col md:flex-row items-center gap-16">
        <div className="md:w-1/2 space-y-8 text-white">
          <p className="text-[#0052ff] font-bold tracking-[0.2em] uppercase">Coinbase Prime</p>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            The institutional platform for digital assets.
          </h1>
          <p className="text-xl text-gray-400 leading-relaxed">
            Advanced trading, secure custody, and financing services built for institutions.
          </p>
          <button className="bg-white text-black px-8 py-4 text-lg font-bold rounded-xl hover:bg-gray-200 transition-all">
            Get started with Prime
          </button>
        </div>
        <div className="md:w-1/2">
          <img src={institutionsImg} alt="Coinbase Institutional" className="w-full rounded-[2rem] opacity-90" />
        </div>
      </section>
    </div>
  );
}