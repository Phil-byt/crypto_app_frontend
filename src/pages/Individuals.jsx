import replaceBankImg from '../assets/img/Replace_Bank.png';

export default function Individuals() {
  return (
    <div className="bg-white">
      <section className="max-w-[1440px] mx-auto px-6 py-24 flex flex-col md:flex-row items-center gap-16">
        <div className="md:w-1/2 space-y-8">
          <h1 className="text-5xl md:text-7xl font-bold text-[#0a0b0d] leading-tight">
            Take control of your money.
          </h1>
          <p className="text-xl text-[#5b616e] leading-relaxed">
            The easiest and most secure way to buy, sell, and manage your cryptocurrency portfolio.
          </p>
          <button className="bg-[#0052ff] text-white px-8 py-4 text-lg font-bold rounded-xl hover:bg-[#004ada] transition-all">
            Create an account
          </button>
        </div>
        <div className="md:w-1/2">
          <img src={replaceBankImg} alt="Replace your bank" className="w-full rounded-[2rem] shadow-2xl" />
        </div>
      </section>
    </div>
  );
}