import type { Metadata, Viewport } from 'next';
import { Inter, Sora } from 'next/font/google';
import './globals.css';
import { COMPANY } from '@/lib/data';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora',
  display: 'swap',
});

const siteUrl = 'https://www.berivelgroup.ci';
const description =
  'BERIVEL GROUP Côte d’Ivoire SARL — Expert en shipping, transit, logistique, transport maritime et services portuaires à Abidjan. Demandez votre devis.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      'BERIVEL GROUP CI | Logistique, Transport Maritime & Services Portuaires en Côte d’Ivoire',
    template: '%s | BERIVEL GROUP CI',
  },
  description,
  keywords: [
    'logistique Côte d’Ivoire',
    'transport maritime Abidjan',
    'shipping Côte d’Ivoire',
    'port agency Abidjan',
    'freight forwarding',
    'transit Abidjan',
    'project cargo',
    'bulk cargo',
    'BERIVEL GROUP',
    'services portuaires',
  ],
  authors: [{ name: COMPANY.name }],
  creator: COMPANY.name,
  publisher: COMPANY.name,
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: 'website',
    locale: 'fr_CI',
    url: siteUrl,
    siteName: COMPANY.shortName,
    title:
      'BERIVEL GROUP CI | Logistique & Transport Maritime en Côte d’Ivoire',
    description,
    images: [
      {
        url: '/logo/download.png',
        width: 1200,
        height: 630,
        alt: COMPANY.name,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BERIVEL GROUP CI | Logistique & Transport Maritime',
    description,
    images: ['/logo/download.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  category: 'Logistics',
};

export const viewport: Viewport = {
  themeColor: '#0A2540',
  width: 'device-width',
  initialScale: 1,
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: COMPANY.name,
  alternateName: COMPANY.shortName,
  url: siteUrl,
  logo: `${siteUrl}/logo/download.png`,
  description,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Songon Cité Bel Horizon, Route de Dabou',
    addressLocality: 'Abidjan',
    addressCountry: 'CI',
  },
  contactPoint: COMPANY.phones.map((phone) => ({
    '@type': 'ContactPoint',
    telephone: phone,
    contactType: 'customer service',
    areaServed: 'CI',
    availableLanguage: ['French', 'English'],
  })),
  areaServed: 'Côte d’Ivoire',
  knowsAbout: [
    'Shipping',
    'Port Agency',
    'Bulk Cargo',
    'Project Cargo',
    'Freight Forwarding',
    'Transport & Logistics',
    'Trading',
    'Marine Services',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${inter.variable} ${sora.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
