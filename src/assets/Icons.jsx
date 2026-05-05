import React from 'react';

const Icon = ({ src, className = "w-6 h-6" }) => (
  <img src={src} className={className} alt="icon" />
);

export const Logo = () => <Icon src="/assets/svg/coinbase.com-0.svg" className="w-32 h-auto" />;
export const BitcoinIcon = () => <Icon src="/assets/svg/coinbase.com-1.svg" />;
export const EthereumIcon = () => <Icon src="/assets/svg/coinbase.com-2.svg" />;
export const SolanaIcon = () => <Icon src="/assets/svg/coinbase.com-3.svg" />;
export const SearchIcon = () => <Icon src="/assets/svg/coinbase.com-4.svg" className="w-5 h-5 opacity-70" />;
export const GlobeIcon = () => <Icon src="/assets/svg/coinbase.com-5.svg" className="w-5 h-5 opacity-70" />;