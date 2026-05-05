export default function PriceChart({ assetId }) {
  return (
    <div className="w-full h-64 bg-gray-50 flex items-center justify-center border border-gray-100 rounded-lg mt-6">
      <span className="text-gray-400 font-medium capitalize">{assetId} Price Chart Data</span>
    </div>
  );
}