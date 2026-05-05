import { useParams, Link } from 'react-router-dom';

export default function AssetDetail() {
  const { assetId } = useParams();
  
  // In a real app, this data would be fetched based on the assetId
  const assetName = assetId ? assetId.charAt(0).toUpperCase() + assetId.slice(1) : "Asset";

  return (
    <div className="max-w-[1440px] mx-auto px-6 py-16">
      <div className="mb-8">
        <Link to="/explore" className="text-[#0052ff] font-bold text-sm hover:underline">
          ← Back to all assets
        </Link>
      </div>
      
      <div className="flex flex-col lg:flex-row gap-12">
        <div className="lg:w-2/3">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-[#0052ff] text-white rounded-full flex items-center justify-center font-bold text-xl">
              {assetName.charAt(0)}
            </div>
            <div>
              <h1 className="text-4xl font-bold text-[#0a0b0d]">{assetName}</h1>
              <p className="text-xl text-[#5b616e] font-medium">$0.00</p>
            </div>
          </div>
          
          <div className="w-full h-[400px] border border-[#eceff1] rounded-2xl flex items-center justify-center bg-[#f9f9f9]">
            <p className="text-[#5b616e] font-medium">Interactive Chart Component Placeholder</p>
          </div>
          
          <div className="mt-12 space-y-6">
            <h3 className="text-2xl font-bold">About {assetName}</h3>
            <p className="text-[#5b616e] leading-relaxed">
              This is a placeholder description for {assetName}. In a fully connected application, this section would dynamically pull the specific network details, historical data, and market cap information for the selected cryptocurrency asset.
            </p>
          </div>
        </div>
        
        <div className="lg:w-1/3">
          <div className="border border-[#eceff1] rounded-2xl p-6 shadow-sm sticky top-24">
            <h3 className="text-xl font-bold mb-6">Buy {assetName}</h3>
            <div className="space-y-4">
              <div className="p-4 border border-[#eceff1] rounded-xl flex justify-between items-center">
                <span className="text-[#5b616e] font-medium">Amount</span>
                <span className="font-bold text-xl">$0</span>
              </div>
              <button className="w-full bg-[#0052ff] text-white py-4 rounded-full font-bold text-lg hover:bg-[#004ada] transition shadow-md">
                Sign in to Buy
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}