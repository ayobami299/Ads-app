import { AdPlacement } from './types.ts';

export const DEFAULT_PLACEMENTS: AdPlacement[] = [
  {
    id: 'top-leaderboard',
    name: 'Top Leaderboard',
    payoutBonus: 0.45,
    badge: 'Web3 Node Hosting',
    title: 'Deploy RPC Nodes in 1-Click',
    description: 'Instantly provision dedicated high-productivity endpoints globally.',
    ctaText: 'Get Started',
    iconText: '⚡',
    colorClass: 'from-blue-600 to-indigo-600'
  },
  {
    id: 'in-feed-native',
    name: 'In-Feed Native',
    payoutBonus: 0.65,
    badge: 'Ad',
    title: 'Supabase Protocol',
    description: 'The open-source Firebase alternative. Deploy your database framework globally in 2 minutes.',
    ctaText: 'Try Free',
    iconText: 'db',
    colorClass: 'from-emerald-600/20 to-emerald-500/10 text-emerald-400'
  },
  {
    id: 'sidebar-skyscraper',
    name: 'Sidebar Skyscraper',
    payoutBonus: 0.80,
    badge: 'Premium Sponsor Slot',
    title: 'Vercel Pro Tier',
    description: 'Get automatic frontend deployments, edge middleware network, and atomic rollbacks seamlessly.',
    ctaText: 'Deploy Free Now',
    iconText: '▲',
    colorClass: 'from-indigo-950 to-indigo-900 border border-indigo-500/20'
  },
  {
    id: 'sticky-footer',
    name: 'Sticky Footer',
    payoutBonus: 0.25,
    badge: 'NordVPN Offer',
    title: '🔒 NordVPN Offer: Secure your cloud dev instances and local traffic workflows. Save 65% on plans.',
    description: 'Protect intellectual properties and mock databases against leakage.',
    ctaText: 'Claim Discount',
    iconText: '🛡️',
    colorClass: 'bg-slate-900'
  },
  {
    id: 'interstitial',
    name: 'Fullscreen Interstitial',
    payoutBonus: 1.25,
    badge: 'Sponsored Interstitial Event',
    title: 'Google AI Studio API Keys',
    description: 'Build production-ready native AI features instantly using Gemini 1.5 Pro models with industry-leading context sizing.',
    ctaText: 'Claim Free API Credits',
    iconText: 'AI',
    colorClass: 'from-blue-500/10 to-blue-600/10 text-blue-400'
  }
];

export const SAMPLE_TEXTS = [
  "const originalValue = 'hello world';\nconsole.log(originalValue.toUpperCase());",
  "DevHub offers premium utilities with client-side execution.",
  "Web traffic surge simulation is running at maximum efficiency."
];

export const SAMPLE_JSONS = [
  `{"ugly": "json", "data": true, "statistics": {"impressions": 304, "ctr": 2.4}, "tags": ["react", "tailwind", "fast"]}`,
  `{"company": "Google AI Studio", "models": ["Gemini 1.5 Flash", "Gemini 1.5 Pro", "Gemini 2.0 Flash"], "isDeveloperFriendly": true}`,
  `{"header": "Web Monetization Config", "cpm": 4.5, "currency": "USD", "autoSimulation": false}`
];
