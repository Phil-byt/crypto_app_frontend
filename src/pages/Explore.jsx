export default function Explore() {
  const assets = [
    { name: 'Bitcoin', symbol: 'BTC', price: '$64,231.50', change: '+2.4%' },
    { name: 'Ethereum', symbol: 'ETH', price: '$3,452.10', change: '+1.8%' },
    { name: 'Solana', symbol: 'SOL', price: '$145.20', change: '-0.5%' },
    { name: 'Cardano', symbol: 'ADA', price: '$0.45', change: '+5.2%' },
  ];

  return (
    <div className="max-w-[1440px] mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold text-[#0a0b0d] mb-4">Explore crypto assets</h1>
      <p className="text-[#5b616e] font-medium mb-12">Browse real-time prices, charts, and daily movers.</p>

      <div className="border border-[#eceff1] rounded-2xl overflow-hidden shadow-sm">
        <div className="grid grid-cols-4 py-4 px-6 border-b border-[#eceff1] text-[12px] text-[#5b616e] font-bold uppercase tracking-widest bg-[#f9f9f9]">
          <div>Asset</div>
          <div>Price</div>
          <div>Change</div>
          <div className="text-right">Trade</div>
        </div>
        
        {assets.map((asset) => (
          <div key={asset.symbol} className="grid grid-cols-4 items-center p-6 border-b border-[#eceff1] hover:bg-[#f0f5ff] transition cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-[#0052ff] text-white rounded-full flex items-center justify-center font-bold">
                {asset.symbol[0]}
              </div>
              <div>
                <p className="font-bold text-[#0a0b0d]">{asset.name}</p>
                <p className="text-sm text-[#5b616e]">{asset.symbol}</p>
              </div>
            </div>
            <div className="font-medium text-[#0a0b0d]">{asset.price}</div>
            <div className={`font-medium ${asset.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
              {asset.change}
            </div>
            <div className="text-right">
              <button className="bg-[#f0f5ff] text-[#0052ff] hover:bg-[#e0ebff] px-6 py-2 rounded-full text-sm font-bold transition">
                Buy
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}