import {
  Bolt,
  Building,
  Card,
  Devices,
  Landmark,
  People,
  SearchGrowth,
  Shield,
  Signal,
  Store,
  Wallet,
} from "@/components/icons";

const serviceIcons = {
  "revenue-and-civic-platforms": Landmark,
  "payments-and-fintech": Wallet,
  "web-and-mobile-products": Devices,
  "iot-and-field-operations": Signal,
  "security-and-reliability": Shield,
  "seo-and-digital-growth": SearchGrowth,
} as const;

/** Icon for a service, by its slug in content/services.ts. */
export function ServiceIcon({ slug, size = 24 }: { slug: string; size?: number }) {
  const Icon = serviceIcons[slug as keyof typeof serviceIcons] ?? Landmark;
  return <Icon size={size} />;
}

const sectorIcons = [Landmark, Bolt, Card, Building, People, Store];

/** Icon for a sector, by its position in home.sectors. */
export function SectorIcon({ index, size = 24, className }: { index: number; size?: number; className?: string }) {
  const Icon = sectorIcons[index] ?? Landmark;
  return <Icon size={size} className={className} />;
}
