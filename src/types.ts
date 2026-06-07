export interface AdPlacement {
  id: string;
  name: string;
  payoutBonus: number;
  badge: string;
  title: string;
  description: string;
  ctaText: string;
  iconText: string;
  colorClass: string; // Tailwind class coloring
}

export interface AdClickLog {
  id: string;
  timestamp: string;
  placement: string;
  payout: number;
  type: 'click' | 'impression' | 'surge';
}

export interface MonetizationStats {
  impressions: number;
  clicks: number;
  earnings: number;
  cpm: number;
}
