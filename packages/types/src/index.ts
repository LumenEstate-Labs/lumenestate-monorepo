export interface User {
  id: string;
  name: string;
  walletAddress: string;
  createdAt?: string;
}

export interface Property {
  id: string;
  title: string;
  ownerAddress: string;
  priceXLM: number;
  listed?: boolean;
  imageUrl?: string;
}

export interface Transaction {
  id: string;
  propertyId: string;
  fromAddress: string;
  toAddress: string;
  amountXLM: number;
  txHash: string;
  timestamp: string;
}
