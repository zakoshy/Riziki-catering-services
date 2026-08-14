import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import FloatingWhatsApp from '@/components/floating-whatsapp';

export const metadata: Metadata = {
  metadataBase: new URL('https://rizikicaterers.co.ke'),
  title: {
    default: 'Riziki Caterers | Best Catering Services in Kisii & Western Kenya',
    template: '%s | Riziki Caterers',
  },
  description:
    'Riziki Caterers provides top-rated outside catering services in Kisii County, Nyanza, and throughout Kenya. Specializing in weddings, corporate events, private parties, graduations, and custom culinary menus with high-quality service.',
  keywords: [
    'Riziki Caterers',
    'Catering services in Kisii',
    'Best catering in Kenya',
    'Wedding caterers Kisii',
    'Corporate event catering Kenya',
    'Outside catering Kisii County',
    'Party catering Kisii',
    'African dishes catering',
    'Swahili cuisine catering Kenya',
    'Event food services Kenya',
    'Affordable catering Kisii',
    'Professional caterers Western Kenya',
  ],
  authors: [{ name: 'Riziki Caterers', url: 'https://rizikicaterers.co.ke' }],
  creator: 'Riziki Caterers',
  publisher: 'Riziki Caterers',
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Riziki Caterers | Premium Catering Services in Kenya',
    description:
      'Delicious moments & unforgettable events. Exquisite wedding, corporate, and private event catering across Kisii County & Kenya.',
    url: 'https://rizikicaterers.co.ke',
    siteName: 'Riziki Caterers',
    images: [
      {
        url: '/food1.jpg',
        width: 1200,
        height: 630,
        alt: 'Riziki Caterers Delicious Food Presentation',
      },
    ],
    locale: 'en_KE',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Riziki Caterers | Top Catering Services in Kenya',
    description:
      'Delicious Moments, Unforgettable Events. Expert event and wedding caterers in Kisii & Western Kenya.',
    images: ['/food1.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': ['FoodEstablishment', 'CateringService', 'LocalBusiness'],
  '@id': 'https://rizikicaterers.co.ke/#organization',
  name: 'Riziki Caterers',
  alternateName: 'Riziki Catering Services',
  url: 'https://rizikicaterers.co.ke',
  logo: 'https://rizikicaterers.co.ke/logo.jpg',
  image: [
    'https://rizikicaterers.co.ke/food1.jpg',
    'https://rizikicaterers.co.ke/riziki0.jpg',
    'https://rizikicaterers.co.ke/osho1.jpg',
  ],
  description:
    'Riziki Caterers is a top-rated professional catering company based in Kisii County, Kenya, offering gourmet wedding catering, corporate dining, private celebration buffets, and outdoor event hospitality.',
  telephone: '+254742795385',
  email: 'zakayooshome254@gmail.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Kisii Town',
    addressLocality: 'Kisii',
    addressRegion: 'Kisii County',
    postalCode: '40200',
    addressCountry: 'KE',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: -0.6817,
    longitude: 34.7667,
  },
  servesCuisine: ['Kenyan', 'African', 'Swahili', 'Continental', 'BBQ'],
  priceRange: '$$',
  paymentAccepted: ['Cash', 'M-Pesa', 'Credit Card', 'Bank Transfer'],
  currenciesAccepted: 'KES',
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '07:00',
      closes: '21:00',
    },
  ],
  areaServed: [
    {
      '@type': 'AdministrativeArea',
      name: 'Kisii County',
    },
    {
      '@type': 'AdministrativeArea',
      name: 'Nyamira County',
    },
    {
      '@type': 'AdministrativeArea',
      name: 'Kisumu County',
    },
    {
      '@type': 'AdministrativeArea',
      name: 'Nyanza Region',
    },
    {
      '@type': 'Country',
      name: 'Kenya',
    },
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Catering Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Wedding Catering',
          description: 'Full-service customized wedding catering menus and beverage services.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Corporate Catering',
          description: 'Professional buffets, executive lunches, and corporate gala dinners.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Private Parties & Birthdays',
          description: 'Specialized menus for anniversaries, birthdays, and family get-togethers.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Graduations & Celebrations',
          description: 'Delightful feasts to celebrate academic and life milestones.',
        },
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="!scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-body antialiased">
        {children}
        <FloatingWhatsApp />
        <Toaster />
      </body>
    </html>
  );
}
