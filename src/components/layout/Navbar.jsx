import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Button from '../common/Button';

// Top Navbar Assets
import logo from '../../assets/img/coinbase_logo@2x.png';
import searchIcon from '../../assets/svg/coinbase.com-3.svg';
import globeIcon from '../../assets/svg/coiny.png';

// Mega Menu Promo Assets
import navUpsellImg from '../../assets/img/navigation-upsell.png';
import onchainImg from '../../assets/img/onchain_payment_protocol.png';
import institutionsImg from '../../assets/img/institutions_upsell.png';
import developersImg from '../../assets/img/developers_upsell_cdxv2_2.jpg';
import companyImg from '../../assets/img/company_upsell.png';

// Crypto Icons for Search Dropdown
import btcIcon from '../../assets/img/b57ac673f06a4b0338a596817eb0a50ce16e2059f327dc117744449a47915cb2.png';
import ethIcon from '../../assets/img/4113b082d21cc5fab17fc8f2d19fb996165bcce635e6900f7fc2d57c4ef33ae9.png';
import usdtIcon from '../../assets/img/1f8489bb280fb0a0fd643c1161312ba49655040e9aaaced5f9ad3eeaf868eadc.png';

// --- Mega Menu Data Structure ---
const menuData = {
  Individuals: {
    columns: [
      [
        { title: 'Buy and sell', desc: 'Buy, sell, and use crypto', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M15 9.5a4 4 0 1 0 0 5"/></svg> },
        { title: 'Base App', desc: 'Post, earn, trade, and chat, all in one place', icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="3" width="18" height="18" rx="4"/></svg> },
        { title: 'Coinbase One', desc: 'Get zero trading fees and more', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><path d="M9.5 14.5L14.5 9.5"/></svg> }
      ],
      [
        { title: 'Advanced', desc: 'Professional-grade trading tools', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 4v16M15 4v16M7 8h4M7 16h4M13 8h4M13 12h4"/></svg> },
        { title: 'Earn', desc: 'Stake your crypto and earn rewards', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="5" x2="5" y2="19"></line><circle cx="6.5" cy="6.5" r="2.5"></circle><circle cx="17.5" cy="17.5" r="2.5"></circle></svg> },
        { title: 'Coinbase Wealth', desc: 'Institutional-grade services for UHNW', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3h12l4 6-10 12L2 9l4-6z"/></svg> }
      ]
    ],
    promo: { title: 'System Update 2025', desc: 'The next chapter of Coinbase. Live on X 12/17.', linkText: 'Learn more', img: navUpsellImg }
  },
  Businesses: {
    columns: [
      [
        { title: 'Business', desc: 'Crypto trading and payments for startups and SMBs', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg> },
        { title: 'Asset Listings', desc: 'List your asset on Coinbase', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="7" cy="7" r="3"/><circle cx="17" cy="7" r="3"/><circle cx="7" cy="17" r="3"/><circle cx="17" cy="17" r="3"/></svg> }
      ],
      [
        { title: 'Payments', desc: 'The stablecoin payments stack for commerce platforms', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg> },
        { title: 'Token Manager', desc: 'The platform for token distributions, vesting, and lockups', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 11-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg> }
      ]
    ],
    promo: { title: 'Commerce Payments Protocol', desc: 'A new standard for onchain payments.', linkText: 'Go to Payments', img: onchainImg }
  },
  Institutions: {
    columns: [
      [
        { title: 'Trading and Financing', desc: 'Professional prime brokerage services', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> },
        { title: 'Custody', desc: 'Securely store all your digital assets', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg> },
        { title: 'Staking', desc: 'Explore staking across our network', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="5" x2="5" y2="19"></line><circle cx="6.5" cy="6.5" r="2.5"></circle><circle cx="17.5" cy="17.5" r="2.5"></circle></svg> }
      ],
      [
        { title: 'Exchange', desc: 'Spot markets for high-frequency trading', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 16V4M3 8l4-4 4 4M17 8v12M13 16l4 4 4-4"/></svg> },
        { title: 'International Exchange', desc: 'Access perpetual futures markets', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg> },
        { title: 'Derivatives Exchange', desc: 'Trade an accessible futures', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 15h18M8 21v-6M16 21v-6M8 9V3M16 9V3M3 9h18"/></svg> }
      ]
    ],
    promo: { title: 'Our clients', desc: 'Trusted by institutions and government.', linkText: 'Learn more', img: institutionsImg }
  },
  Developers: {
    columns: [
      [
        { title: 'Payments', desc: 'Fast and global stablecoin payments with a single integration', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M16 12a4 4 0 1 0-8 0 4 4 0 0 0 8 0z"/></svg> },
        { title: 'Trading', desc: 'Launch crypto trading and custody for your users', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 4v16M15 4v16M7 8h4M7 16h4M13 8h4M13 12h4"/></svg> }
      ],
      [
        { title: 'Banks & Brokerages', desc: 'Secure, regulated offerings for retail, private banking, & clients', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 22 7 12 2"/><line x1="2" y1="22" x2="22" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/><line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/><line x1="18" y1="18" x2="18" y2="11"/></svg> },
        { title: 'Payment Firms', desc: 'Near-instant, low-cost, global payment rails', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg> }
      ]
    ],
    promo: { title: 'World class crypto infrastructure.', desc: "Discover Coinbase's complete crypto-as-a-service", linkText: '', img: developersImg }
  },
  Company: {
    columns: [
      [
        { title: 'About', desc: 'Powering the crypto economy', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg> },
        { title: 'Affiliates', desc: 'Help introduce the world to crypto', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg> },
        { title: 'Blog', desc: 'Read the latest from Coinbase', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/></svg> }
      ],
      [
        { title: 'Careers', desc: 'Work with us', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg> },
        { title: 'Support', desc: 'Find answers to your questions', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><line x1="9" y1="9" x2="15" y2="9"/><line x1="9" y1="13" x2="15" y2="13"/></svg> },
        { title: 'Security', desc: 'The most trusted & secure', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg> }
      ]
    ],
    promo: { title: 'Learn all about Coinbase:', desc: "We're building the open financial system.", linkText: 'Create your account', img: companyImg }
  }
};

// --- Search & Language Data ---
const searchResults = {
  crypto: [
    { name: 'Bitcoin', symbol: 'BTC', rank: '#1', vol: 'GHS 47.2B vol', mcap: 'GHS 1.4T mcap', price: 'GHS 68,840.38', change: '↗ 2.82%', icon: btcIcon },
    { name: 'Ethereum', symbol: 'ETH', rank: '#2', vol: 'GHS 22.5B vol', mcap: 'GHS 244.6B mcap', price: 'GHS 2,020.23', change: '↗ 4.29%', icon: ethIcon },
    { name: 'Tether', symbol: 'USDT', rank: '#3', vol: 'GHS 86.9B vol', mcap: 'GHS 183.9B mcap', price: 'GHS 1.00', change: '↗ 0.00%', icon: usdtIcon },
  ],
  stocks: [
    { name: 'NVIDIA', symbol: 'NVDA', rank: '', vol: 'GHS 67.7M vol', mcap: 'GHS 4.4T mcap', price: 'GHS 179.05', change: '↗ 2.31%', isStock: true }
  ]
};

const languages = [
  { name: 'English', region: 'Global', selected: true },
  { name: 'Español', region: 'United States', selected: false },
  { name: 'English', region: 'United States', selected: false },
  { name: 'Deutsch', region: '', selected: false },
];

export default function Navbar() {
  const [activeMenu, setActiveMenu] = useState(null);
  const [activeModal, setActiveModal] = useState(null); 
  const [user, setUser] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch('https://phil-crypto-backend-api.onrender.com/api/auth/profile', {
          method: 'GET',
          credentials: 'include' 
        });
        if (res.ok) {
          const data = await res.json();
          setUser(data); 
        } else {
          setUser(null); 
        }
      } catch (error) {
        setUser(null);
      }
    };
    checkAuth();
  }, [location.pathname]);

  const renderColumn = (items) => (
    <div className="flex flex-col gap-8">
      {items.map((item) => (
        <Link to={`/${item.title.toLowerCase().replace(/\s+/g, '-')}`} key={item.title} className="flex gap-4 group cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center shrink-0 group-hover:bg-[#0052ff] group-hover:text-white transition-colors text-gray-700">
             {item.icon}
          </div>
          <div>
            <h4 className="text-[15px] text-[#0a0b0d] group-hover:text-[#0052ff] transition-colors">{item.title}</h4>
            <p className="text-[13px] text-[#5b616e] mt-0.5">{item.desc}</p>
          </div>
        </Link>
      ))}
    </div>
  );

  return (
    <>
      {activeModal && (
        <div className="fixed inset-0 z-40" onClick={() => setActiveModal(null)}></div>
      )}

      <nav className="fixed top-0 w-full bg-white z-50 border-b border-[#eceff1]">
        <div 
          className="max-w-[1440px] mx-auto px-6 h-[68px] flex items-center justify-between"
          onMouseLeave={() => setActiveMenu(null)}
        >
          <div className="flex items-center gap-10 h-full">
            <Link to="/" className="flex items-center">
              <img src={logo} alt="Coinbase" className="h-6" />
            </Link>
            
            <div className="hidden lg:flex h-full">
              <Link to="/explore" className="h-full px-4 flex items-center text-[14px] text-[#0a0b0d] hover:text-[#0052ff] transition">
                Cryptocurrencies
              </Link>

              {Object.keys(menuData).map((menuName) => (
                <div 
                  key={menuName}
                  className={`h-full px-4 flex items-center cursor-pointer text-[14px] transition-colors ${activeMenu === menuName ? 'text-[#0052ff] border-b-2 border-[#0052ff]' : 'text-[#0a0b0d] hover:text-[#0052ff]'}`}
                  onMouseEnter={() => setActiveMenu(menuName)}
                >
                  {menuName}
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-6">
            
            <div className="hidden md:flex items-center relative z-50">
              {activeModal === 'search' ? (
                <div className="relative">
                  <div className="flex items-center border border-[#0052ff] rounded-full px-4 h-10 bg-white w-[300px] lg:w-[420px] shadow-[0_0_0_2px_rgba(0,82,255,0.2)]">
                    <svg className="w-4 h-4 text-[#0052ff] mr-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                    <input type="text" placeholder="Search" className="outline-none w-full text-[15px] bg-transparent" autoFocus />
                  </div>
                  
                  <div className="absolute top-[120%] right-0 w-[420px] bg-white rounded-2xl shadow-2xl border border-gray-100 p-4">
                    <div className="flex gap-2 overflow-x-auto no-scrollbar mb-4 border-b border-gray-100 pb-2">
                      <button className="px-4 py-1.5 bg-[#0a0b0d] text-white rounded-full text-[14px]">Top</button>
                      <button className="px-4 py-1.5 text-[#0a0b0d] hover:bg-gray-100 rounded-full text-[14px] transition">Crypto</button>
                      <button className="px-4 py-1.5 text-[#0a0b0d] hover:bg-gray-100 rounded-full text-[14px] transition">Stocks</button>
                      <button className="px-4 py-1.5 text-[#0a0b0d] hover:bg-gray-100 rounded-full text-[14px] transition">Predictions</button>
                      <button className="px-4 py-1.5 text-[#0a0b0d] hover:bg-gray-100 rounded-full text-[14px] transition">Perpetuals</button>
                    </div>

                    <div className="text-[11px] uppercase text-[#5b616e] tracking-wider mb-2">Crypto</div>
                    <div className="flex flex-col mb-4">
                      {searchResults.crypto.map((coin, idx) => (
                        <div key={idx} className="flex items-center justify-between py-2 hover:bg-gray-50 cursor-pointer -mx-2 px-2 rounded-xl transition">
                          <div className="flex items-center gap-3 w-[40%]">
                            <img src={coin.icon} alt={coin.name} className="w-8 h-8 rounded-full" />
                            <div>
                              <div className="text-[15px] text-[#0a0b0d]">{coin.name} <span className="text-[#5b616e] text-[13px]">{coin.rank}</span></div>
                              <div className="text-[13px] text-[#5b616e]">{coin.symbol}</div>
                            </div>
                          </div>
                          <div className="text-right w-[30%]">
                            <div className="text-[13px] text-[#0a0b0d]">{coin.vol}</div>
                            <div className="text-[13px] text-[#5b616e]">{coin.mcap}</div>
                          </div>
                          <div className="text-right w-[30%]">
                            <div className="text-[14px] text-[#0a0b0d]">{coin.price}</div>
                            <div className="text-[13px] text-[#098551]">{coin.change}</div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="text-[11px] uppercase text-[#5b616e] tracking-wider mb-2">Stocks</div>
                    <div className="flex flex-col">
                      {searchResults.stocks.map((stock, idx) => (
                        <div key={idx} className="flex items-center justify-between py-2 hover:bg-gray-50 cursor-pointer -mx-2 px-2 rounded-xl transition">
                          <div className="flex items-center gap-3 w-[40%]">
                            <div className="w-8 h-8 rounded-full flex items-center justify-center text-[#0052ff] bg-[#f0f5ff]">
                              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
                            </div>
                            <div>
                              <div className="text-[15px] text-[#0a0b0d]">{stock.name}</div>
                              <div className="text-[13px] text-[#5b616e]">{stock.symbol}</div>
                            </div>
                          </div>
                          <div className="text-right w-[30%]">
                            <div className="text-[13px] text-[#0a0b0d]">{stock.vol}</div>
                            <div className="text-[13px] text-[#5b616e]">{stock.mcap}</div>
                          </div>
                          <div className="text-right w-[30%]">
                            <div className="text-[14px] text-[#0a0b0d]">{stock.price}</div>
                            <div className="text-[13px] text-[#098551]">{stock.change}</div>
                          </div>
                        </div>
                      ))}
                    </div>

                  </div>
                </div>
              ) : (
                <button onClick={() => setActiveModal('search')} className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center transition">
                  <img src={searchIcon} alt="Search" className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="hidden md:flex items-center relative z-50">
              <button 
                onClick={() => setActiveModal(activeModal === 'language' ? null : 'language')} 
                className={`w-8 h-8 rounded-full flex items-center justify-center transition ${activeModal === 'language' ? 'bg-gray-100' : 'hover:bg-gray-100'}`}
              >
                <img src={globeIcon} alt="Language" className="w-4 h-4" />
              </button>

              {activeModal === 'language' && (
                <div className="absolute top-[130%] right-0 w-[300px] bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-gray-100 p-5">
                  <div className="text-[16px] text-[#0a0b0d] mb-4">Language and region</div>
                  
                  <div className="flex items-center bg-[#f4f5f6] rounded-full px-4 h-10 mb-4">
                    <svg className="w-4 h-4 text-[#0a0b0d] mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                    <input type="text" placeholder="Search" className="outline-none w-full text-[15px] bg-transparent text-[#0a0b0d]" />
                  </div>

                  <div className="flex flex-col max-h-[250px] overflow-y-auto no-scrollbar">
                    {languages.map((lang, idx) => (
                      <div key={idx} className="flex items-center justify-between py-3 cursor-pointer hover:bg-gray-50 -mx-2 px-3 rounded-xl transition">
                        <div>
                          <div className="text-[15px] text-[#0a0b0d]">{lang.name}</div>
                          {lang.region && <div className="text-[13px] text-[#5b616e] mt-0.5">{lang.region}</div>}
                        </div>
                        {lang.selected && (
                          <svg className="w-5 h-5 text-[#098551]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path></svg>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* NEW: Conditional Rendering for Authentication */}
            {user ? (
              <Link to="/profile">
                <Button className="bg-[#0052ff] hover:bg-[#004ada] text-white px-5 py-2.5 rounded-full text-[14px] transition">
                  {user.name}'s Profile
                </Button>
              </Link>
            ) : (
              <>
                <Link to="/signin" className="hidden sm:block text-[14px] text-[#0a0b0d] hover:text-[#0052ff] transition">
                  Sign in
                </Link>
                <Link to="/signup">
                  <Button className="bg-[#0052ff] hover:bg-[#004ada] text-white px-5 py-2.5 rounded-full text-[14px] transition">
                    Sign up
                  </Button>
                </Link>
              </>
            )}

          </div>

          {activeMenu && menuData[activeMenu] && (
            <div 
              className="absolute top-[68px] left-0 w-full bg-white shadow-[0_8px_20px_rgba(0,0,0,0.06)] border-b border-[#eceff1] transition-all"
              onMouseEnter={() => setActiveMenu(activeMenu)}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <div className="max-w-[1440px] mx-auto px-6 py-10 flex gap-12">
                <div className="flex-1 grid grid-cols-2 gap-12">
                  {renderColumn(menuData[activeMenu].columns[0])}
                  {renderColumn(menuData[activeMenu].columns[1])}
                </div>
                <div className="w-[380px] shrink-0 border-l border-[#eceff1] pl-12 flex gap-6 items-center">
                  <img src={menuData[activeMenu].promo.img} alt={menuData[activeMenu].promo.title} className="w-32 h-32 object-cover rounded-2xl shadow-sm"/>
                  <div className="space-y-2">
                    <h3 className="text-[22px] text-[#0a0b0d] leading-tight">{menuData[activeMenu].promo.title}</h3>
                    <p className="text-[15px] text-[#5b616e] leading-snug">{menuData[activeMenu].promo.desc}</p>
                    {menuData[activeMenu].promo.linkText && (
                      <Link to="#" className="block pt-2 text-[#0a0b0d] text-[15px] hover:underline underline-offset-2">{menuData[activeMenu].promo.linkText}</Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  );
}