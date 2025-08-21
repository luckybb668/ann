export type PortfolioAsset = {
  id: string;
  name: string;
  symbol: string;
  type: "crypto" | "stock" | "cash" | "savings" | "fund";
  amount?: number;
  currentPrice?: number;
  totalValue: number;
  change24h?: number; // -0.023 => -2.3%
  metadata?: {
    walletAddress?: string;
    addMode?: "wallet" | "manual";
    institution?: string;
  };
};