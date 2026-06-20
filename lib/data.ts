import {
  Ship,
  Anchor,
  Container,
  Boxes,
  PackageCheck,
  Truck,
  Globe2,
  LifeBuoy,
  Factory,
  HardHat,
  Zap,
  Fuel,
  Wheat,
  Globe,
  Pickaxe,
  type LucideIcon,
} from 'lucide-react';
import type { Dictionary } from './i18n/translations';

/**
 * Language-neutral company data. Translatable copy lives in `lib/i18n/translations.ts`.
 */
export const COMPANY = {
  name: 'BERIVEL GROUP Côte d’Ivoire SARL',
  shortName: 'BERIVEL GROUP CI',
  address: 'Songon Cité Bel Horizon, Route de Dabou, Abidjan, Côte d’Ivoire',
  addressShort: 'Songon Cité Bel Horizon, Route de Dabou',
  phones: ['+225 05 64 43 73 83', '+225 01 40 94 84 28'],
  email: 'contact@berivelgroup.ci',
  city: 'Abidjan',
  country: 'Côte d’Ivoire',
};

/** Service slugs map to `t.services.items[slug]`. */
export type ServiceSlug = keyof Dictionary['services']['items'];

export const SERVICES: { slug: ServiceSlug; icon: LucideIcon }[] = [
  { slug: 'shipping', icon: Ship },
  { slug: 'port-agency', icon: Anchor },
  { slug: 'bulk-cargo', icon: Boxes },
  { slug: 'project-cargo', icon: Container },
  { slug: 'freight-forwarding', icon: PackageCheck },
  { slug: 'transport-logistics', icon: Truck },
  { slug: 'trading', icon: Globe2 },
  { slug: 'marine-services', icon: LifeBuoy },
];

/** Stat keys map to `t.stats[key]`. */
export type StatKey = keyof Dictionary['stats'];

export const STATS: { key: StatKey; value: number; suffix: string }[] = [
  { key: 'shipments', value: 2500, suffix: '+' },
  { key: 'clients', value: 480, suffix: '+' },
  { key: 'partners', value: 60, suffix: '+' },
  { key: 'experience', value: 12, suffix: '' },
];

/** Sector keys map to `t.sectors.names[key]`. */
export type SectorKey = keyof Dictionary['sectors']['names'];

export const SECTORS: { key: SectorKey; icon: LucideIcon }[] = [
  { key: 'industry', icon: Factory },
  { key: 'construction', icon: HardHat },
  { key: 'energy', icon: Zap },
  { key: 'oilgas', icon: Fuel },
  { key: 'agriculture', icon: Wheat },
  { key: 'trade', icon: Globe },
  { key: 'mining', icon: Pickaxe },
];

/** Gallery keys map to `t.gallery.items[key]`. */
export type GalleryKey = keyof Dictionary['gallery']['items'];

/**
 * Real field photography of BERIVEL GROUP operations (Port of Abidjan).
 * The order drives the bento layout in `components/Gallery.tsx` — `port`
 * leads as the hero tile, `roro` takes the second tall tile.
 */
export const GALLERY: { key: GalleryKey; src: string }[] = [
  { key: 'port', src: '/images/port-abidjan.png' },
  { key: 'roro', src: '/images/operations-navire-roro.jpg' },
  { key: 'handling', src: '/images/manutention-bord-terre-sacherie.jpg' },
  { key: 'projectCargo', src: '/images/cargo-projet.png' },
  { key: 'success', src: '/images/objectif-succes-operations.jpg' },
  { key: 'client', src: '/images/ecoute-client-priorite.jpg' },
];

/** Nav keys map to `t.nav[key]`. */
export type NavKey = 'home' | 'about' | 'services' | 'sectors' | 'gallery' | 'process' | 'contact';

export const NAV_LINKS: { key: NavKey; href: string }[] = [
  { key: 'home', href: '#accueil' },
  { key: 'about', href: '#a-propos' },
  { key: 'services', href: '#services' },
  { key: 'sectors', href: '#secteurs' },
  { key: 'gallery', href: '#galerie' },
  { key: 'process', href: '#processus' },
  { key: 'contact', href: '#contact' },
];
