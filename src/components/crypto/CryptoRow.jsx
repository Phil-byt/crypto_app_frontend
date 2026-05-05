// src/components/crypto/CryptoRow.jsx
import { BitcoinIcon, EthereumIcon, SolanaIcon } from '../../assets/Icons';

const iconMap = {
  bitcoin: <BitcoinIcon />,
  ethereum: <EthereumIcon />,
  solana: <SolanaIcon />,
};

export default function CryptoRow({ id, name, symbol, price, change }) {
  return (
    <div className="grid grid-cols-4 items-center p-4 border-b hover:bg-gray-50 transition cursor-pointer">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 flex items-center justify-center">
          {iconMap[id] || <div className="bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center font-bold text-xs">{symbol[0]}</div>}
        </div>
        <div>
          <p className="font-bold">{name}</p>
          <p className="text-sm text-gray-500">{symbol}</p>
        </div>
      </div>
      <div className="font-medium">${price.toLocaleString()}</div>
      <div className={change >= 0 ? 'text-green-600' : 'text-red-600'}>
        {change >= 0 ? '+' : ''}{change}%
      </div>
      <div className="text-right">
        <Button className="bg-blue-50 text-blue-600 hover:bg-blue-100 px-4 py-1.5 rounded-full text-sm font-bold">
          Buy
        </Button>
      </div>
    </div>
  );
}