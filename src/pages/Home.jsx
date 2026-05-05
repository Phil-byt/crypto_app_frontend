import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/common/Button';

// Image Imports
import heroImg from '../assets/img/Hero__4_.png';
import advancedImg from '../assets/img/Advanced.png';
import zeroFeesImg from '../assets/img/zero_fees_us.png';
import baseAppImg from '../assets/img/CB_LOLP__1_.png';
import circleIconsImg from '../assets/img/image.png';
import usdcImg from '../assets/img/0_4mVyVaU6yLa--GR_.png';
import replaceBankImg from '../assets/img/Replace_Bank.png';
import learnImg from '../assets/img/Learn_Illustration_Ultimate_Guide_Bitcoin.png';

export default function Home() {
  const [activeTab, setActiveTab] = useState('tradable');
  
  // NEW: State variables to hold database data
  const [tradableData, setTradableData] = useState([]);
  const [topGainersData, setTopGainersData] = useState([]);
  const [newOnCoinbaseData, setNewOnCoinbaseData] = useState([]);
  const [loading, setLoading] = useState(true);

  // NEW: Fetch data from our Node.js backend when component mounts
  useEffect(() => {
    const fetchCryptos = async () => {
      try {
        // Fetch all three endpoints at the same time
        const [allRes, gainersRes, newRes] = await Promise.all([
          fetch('https://phil-crypto-backend-api.onrender.com/api/crypto'),
          fetch('https://phil-crypto-backend-api.onrender.com/api/crypto/gainers'),
          fetch('https://phil-crypto-backend-api.onrender.com/api/crypto/new')
        ]);

        const allData = await allRes.json();
        const gainersData = await gainersRes.json();
        const newData = await newRes.json();

        setTradableData(allData);
        setTopGainersData(gainersData);
        setNewOnCoinbaseData(newData);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching crypto data:", error);
        setLoading(false);
      }
    };

    fetchCryptos();
  }, []);

  const getDisplayData = () => {
    if (activeTab === 'topGainers') return topGainersData;
    if (activeTab === 'newOnCoinbase') return newOnCoinbaseData;
    return tradableData;
  };

  return (
    <div className="bg-white">
      
      {/* 1. Hero Section */}
      <section className="max-w-[1440px] mx-auto px-6 pt-12 pb-16 flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
        <div className="w-full lg:w-[50%] order-2 lg:order-1 flex flex-col mt-10 lg:mt-0">
          <img src={heroImg} alt="Coinbase App" className="w-full max-w-[650px] rounded-[2rem] lg:rounded-[3rem] object-cover shadow-sm" />
          <p className="text-[12px] text-[#5b616e] mt-4 lg:ml-8">Stocks and prediction markets not available in your jurisdiction.</p>
        </div>
        <div className="w-full lg:w-[50%] order-1 lg:order-2 flex flex-col items-start z-10 space-y-6">
          <div className="inline-flex items-center bg-[#f0f5ff] text-[#0052ff] px-3 py-1.5 rounded-full text-[13px]">New: Trade stocks 24/5 with zero commission</div>
          <h1 className="text-[56px] md:text-[72px] lg:text-[84px] tracking-tighter text-[#0a0b0d] leading-[1.02]">The future of <br />finance is here.</h1>
          <p className="text-[20px] text-[#0a0b0d] leading-relaxed max-w-[480px]">Trade crypto, stocks, and more on a platform you can trust.</p>
          <div className="flex flex-col sm:flex-row gap-3 pt-2 w-full max-w-[440px]">
            <input type="email" placeholder="satoshi@nakamoto.com" className="flex-grow p-4 border border-[#eceff1] rounded-xl focus:border-[#0052ff] outline-none text-base transition" />
            <Link to="/signup" className="shrink-0"><Button className="w-full sm:w-auto bg-[#0052ff] text-white px-8 py-4 text-base rounded-full hover:bg-[#004ada] transition-all whitespace-nowrap">Sign up</Button></Link>
          </div>
        </div>
      </section>

      {/* 2. Explore Crypto Table*/}
      <section className="bg-[#f4f5f6] py-24 border-y border-[#eceff1]">
        <div className="max-w-[1440px] mx-auto px-6 flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          <div className="lg:w-[45%] space-y-8">
            <h2 className="text-4xl md:text-[56px] tracking-tighter text-[#0a0b0d] leading-[1.05]">
              Explore crypto like Bitcoin, Ethereum, and Dogecoin.
            </h2>
            <p className="text-[19px] text-[#5b616e] leading-relaxed max-w-md">
              Simply and securely buy, sell, and manage hundreds of cryptocurrencies.
            </p>
            <Button className="bg-[#0a0b0d] text-white px-8 py-4 text-[17px] rounded-full hover:bg-gray-800 transition-all">
              See more assets
            </Button>
          </div>

          <div className="lg:w-[55%] w-full">
            <div className="bg-[#0a0b0d] rounded-[2rem] p-8 md:p-10 text-white shadow-2xl min-h-[400px]">
              
              <div className="flex flex-wrap gap-2 mb-8 text-[15px]">
                <button 
                  onClick={() => setActiveTab('tradable')}
                  className={`px-6 py-2.5 rounded-full transition ${activeTab === 'tradable' ? 'bg-[#24272a] text-white' : 'text-gray-400 hover:text-white'}`}
                >
                  Tradable
                </button>
                <button 
                  onClick={() => setActiveTab('topGainers')}
                  className={`px-6 py-2.5 rounded-full transition ${activeTab === 'topGainers' ? 'bg-[#24272a] text-white' : 'text-gray-400 hover:text-white'}`}
                >
                  Top gainers
                </button>
                <button 
                  onClick={() => setActiveTab('newOnCoinbase')}
                  className={`px-6 py-2.5 rounded-full transition ${activeTab === 'newOnCoinbase' ? 'bg-[#24272a] text-white' : 'text-gray-400 hover:text-white'}`}
                >
                  New on Coinbase
                </button>
              </div>

              {loading ? (
                <div className="flex justify-center items-center h-[200px] text-gray-400">Loading live data...</div>
              ) : (
                <div className="flex flex-col">
                  {getDisplayData().length === 0 ? (
                    <div className="text-center text-gray-400 py-10">No cryptocurrencies found in the database. Add some!</div>
                  ) : (
                    getDisplayData().map((crypto) => {
                      // Dynamically figure out if the price is up or down based on the string
                      const isUp = crypto.change24h.includes('↗') || crypto.change24h.includes('+');
                      const isDown = crypto.change24h.includes('↙') || crypto.change24h.includes('-');

                      return (
                        <div key={crypto._id} className="flex items-center justify-between py-5 border-b border-[#24272a] last:border-0 hover:bg-[#24272a]/50 transition cursor-pointer rounded-xl px-4 -mx-4">
                          <div className="flex items-center gap-5">
                            <img src={crypto.image} alt={crypto.name} className="w-10 h-10 rounded-full bg-white object-contain p-0.5" />
                            <h4 className="text-[22px] tracking-tight">{crypto.name} <span className="text-gray-400 text-[15px] ml-2">{crypto.symbol}</span></h4>
                          </div>
                          
                          <div className="text-right">
                            <h4 className="text-[22px] tracking-tight">{crypto.price}</h4>
                            <p className={`text-[17px] flex items-center justify-end gap-1 mt-0.5
                              ${isUp ? 'text-[#098551]' : ''} 
                              ${isDown ? 'text-[#cf202f]' : ''}
                              ${!isUp && !isDown ? 'text-[#5b616e]' : ''}
                            `}>
                              {crypto.change24h}
                            </p>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              )}
              
            </div>
          </div>
        </div>
      </section>

      {/* 3. Alternating Features */}
      <section className="py-24 space-y-32">
        
        {/* Advanced Trade */}
        <div className="max-w-[1440px] mx-auto px-6 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="w-full lg:w-[50%] flex justify-center lg:justify-start">
            <img src={advancedImg} alt="Advanced Trading" className="w-full max-w-[640px] h-auto object-cover rounded-[3rem] shadow-sm" />
          </div>
          <div className="w-full lg:w-[50%] space-y-8 lg:pr-12">
            <h2 className="text-[44px] md:text-[56px] lg:text-[64px] tracking-tighter text-[#0a0b0d] leading-[1.05]">
              Powerful tools, designed for the advanced trader.
            </h2>
            <p className="text-[19px] text-[#5b616e] leading-relaxed max-w-[540px]">
              Powerful analytical tools with the safety and security of Coinbase deliver the ultimate trading experience. Tap into sophisticated charting capabilities, real-time order books, and deep liquidity across hundreds of markets.
            </p>
            <Button className="bg-[#0a0b0d] text-white px-8 py-4 text-[17px] rounded-full hover:bg-gray-800 transition-all">Start trading</Button>
          </div>
        </div>

        {/* Coinbase One */}
        <div className="max-w-[1440px] mx-auto px-6 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="w-full lg:w-[50%] space-y-8 lg:pr-12">
            <div className="inline-flex items-center gap-2 border border-[#eceff1] rounded-full px-4 py-1.5 text-[13px] tracking-widest uppercase text-[#0a0b0d]">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
              Coinbase One
            </div>
            <h2 className="text-[44px] md:text-[56px] lg:text-[64px] tracking-tighter text-[#0a0b0d] leading-[1.05]">
              Zero trading fees,<br />more rewards.
            </h2>
            <p className="text-[19px] text-[#5b616e] leading-relaxed max-w-[540px]">
              Get more out of crypto with one membership: zero trading fees, boosted rewards, priority support, and more.
            </p>
            <Button className="bg-[#0a0b0d] text-white px-8 py-4 text-[17px] rounded-full hover:bg-gray-800 transition-all">Claim free trial</Button>
          </div>
          <div className="w-full lg:w-[50%] flex justify-center lg:justify-end">
            <div className="w-full max-w-[640px] bg-[#f4f5f6] rounded-[3rem] p-10 md:p-16 flex justify-center items-center overflow-hidden">
              <img src={zeroFeesImg} alt="Coinbase One Interface" className="w-full max-w-[400px] h-auto object-contain drop-shadow-xl" />
            </div>
          </div>
        </div>

        {/* Base App */}
        <div className="max-w-[1440px] mx-auto px-6 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="w-full lg:w-[50%] flex justify-center lg:justify-start">
            <div className="w-full max-w-[640px] bg-[#f4f5f6] rounded-[3rem] py-16 px-10 md:py-24 md:px-16 flex justify-center items-center overflow-hidden">
              <img src={baseAppImg} alt="Base App Interface" className="w-full max-w-[320px] sm:max-w-[360px] h-auto object-contain mix-blend-multiply" />
            </div>
          </div>
          <div className="w-full lg:w-[50%] space-y-8 lg:pl-12">
            <div className="inline-flex items-center gap-2 border border-[#eceff1] rounded-full px-4 py-1.5 text-[13px] tracking-widest uppercase text-[#0a0b0d]">
              <div className="w-3.5 h-3.5 border-[3.5px] border-[#0a0b0d] rounded-full"></div>
              Base App
            </div>
            <h2 className="text-[44px] md:text-[56px] lg:text-[64px] tracking-tighter text-[#0a0b0d] leading-[1.05]">
              Countless ways to earn crypto with the Base App.
            </h2>
            <p className="text-[19px] text-[#5b616e] leading-relaxed max-w-[540px]">
              An everything app to trade, create, discover, and chat, all in one place.
            </p>
            <Button className="bg-[#0a0b0d] text-white px-8 py-4 text-[17px] rounded-full hover:bg-gray-800 transition-all">Learn more</Button>
          </div>
        </div>
      </section>

      {/* 4. New to Crypto Blog Section */}
      <section className="bg-[#f4f5f6] py-24 border-t border-[#eceff1]">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-16 mb-20">
            <h2 className="text-[52px] md:text-[64px] tracking-tighter text-[#0a0b0d] leading-[1.05] lg:w-1/2">
              New to crypto?<br />Learn some<br />crypto basics
            </h2>
            <div className="lg:w-1/2 max-w-[480px] space-y-8 pt-2 lg:pl-8">
              <p className="text-[19px] text-[#5b616e] leading-relaxed">
                Beginner guides, practical tips, and market updates for first-timers, experienced investors, and everyone in between
              </p>
              <Button className="bg-[#0a0b0d] text-white px-8 py-4 text-[17px] rounded-full hover:bg-gray-800 transition-all">Read More</Button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group cursor-pointer flex flex-col">
              <div className="overflow-hidden rounded-[2rem] mb-6">
                <img src={usdcImg} className="w-full h-auto aspect-[4/3] object-cover group-hover:scale-105 transition duration-500" alt="USDC" />
              </div>
              <h3 className="text-[22px] lg:text-[24px] text-[#0a0b0d] leading-snug">USDC: The digital dollar for the global crypto economy</h3>
              <p className="text-[#5b616e] text-[17px] leading-relaxed mt-3">Coinbase believes crypto will be part of the solution for creating an open financial system that is both more efficient and more...</p>
            </div>
            
            <div className="group cursor-pointer flex flex-col">
              <div className="overflow-hidden rounded-[2rem] mb-6">
                <img src={replaceBankImg} className="w-full h-auto aspect-[4/3] object-cover group-hover:scale-105 transition duration-500" alt="Bank" />
              </div>
              <h3 className="text-[22px] lg:text-[24px] text-[#0a0b0d] leading-snug">Can crypto really replace your bank account?</h3>
              <p className="text-[#5b616e] text-[17px] leading-relaxed mt-3">If you're a big enough fan of crypto, you've probably heard the phrase "be your own bank" or the term "bankless"...</p>
            </div>

            <div className="group cursor-pointer flex flex-col">
              <div className="overflow-hidden rounded-[2rem] mb-6">
                <img src={learnImg} className="w-full h-auto aspect-[4/3] object-cover group-hover:scale-105 transition duration-500" alt="Invest" />
              </div>
              <h3 className="text-[22px] lg:text-[24px] text-[#0a0b0d] leading-snug">When is the best time to invest in crypto?</h3>
              <p className="text-[#5b616e] text-[17px] leading-relaxed mt-3">Cryptocurrencies like Bitcoin can experience daily (or even hourly) price volatility. As with any kind of investment...</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Take Control Bottom CTA */}
      <section className="bg-white py-24 border-t border-[#eceff1]">
        <div className="max-w-[1440px] mx-auto px-6 flex flex-col md:flex-row items-center gap-16 lg:gap-32">
          <div className="md:w-[50%] space-y-6">
            <h2 className="text-[52px] md:text-[64px] tracking-tighter text-[#0a0b0d] leading-tight">Take control of your money</h2>
            <p className="text-xl text-[#0a0b0d]">Start your portfolio today and discover crypto</p>
            
            <div className="flex flex-col sm:flex-row gap-3 pt-4 w-full max-w-[440px]">
              <input type="email" placeholder="satoshi@nakamoto.com" className="flex-grow p-4 border border-[#eceff1] rounded-xl focus:border-[#0052ff] outline-none text-base transition" />
              <Link to="/signup" className="shrink-0">
                <Button className="w-full bg-[#0052ff] text-white px-8 py-4 text-base rounded-full hover:bg-[#004ada] transition-all whitespace-nowrap">Sign up</Button>
              </Link>
            </div>
          </div>
          <div className="md:w-[50%] flex justify-end">
            <img src={circleIconsImg} alt="Crypto Icons" className="w-[85%] max-w-[450px] object-contain" />
          </div>
        </div>
      </section>
    </div>
  );
}