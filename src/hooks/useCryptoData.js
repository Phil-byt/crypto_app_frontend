import { useState, useEffect } from 'react';
import { mockAssets } from '../data/mockData';

export function useCryptoData() {
  const [assets, setAssets] = useState([]);

  useEffect(() => {
    // Simulating an API fetch
    setAssets(mockAssets);
  }, []);

  return { assets };
}