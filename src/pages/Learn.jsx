import learnImg from '../assets/img/Learn_Illustration_Ultimate_Guide_Bitcoin.png';

export default function Learn() {
  return (
    <div className="max-w-[1440px] mx-auto px-6 py-16">
      <h1 className="text-5xl font-bold text-[#0a0b0d] mb-6">Learn about crypto</h1>
      <p className="text-xl text-[#5b616e] mb-16 max-w-2xl">Crypto basics, tutorials, and market updates to help you navigate the future of finance.</p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="group cursor-pointer">
          <div className="overflow-hidden rounded-2xl mb-6">
            <img 
              src={learnImg} 
              className="w-full h-64 object-cover transform group-hover:scale-105 transition duration-500" 
              alt="Ultimate Guide to Bitcoin" 
            />
          </div>
          <p className="text-sm font-bold text-[#0052ff] uppercase tracking-widest mb-2">Crypto Basics</p>
          <h3 className="text-2xl font-bold text-[#0a0b0d] mb-3 group-hover:text-[#0052ff] transition">The ultimate guide to Bitcoin</h3>
          <p className="text-[#5b616e] font-medium leading-relaxed">Everything you need to know about the world's first cryptocurrency, how it works, and why it matters.</p>
        </div>
      </div>
    </div>
  );
}