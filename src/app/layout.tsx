import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FloatingCTA from '@/components/layout/FloatingCTA';
import PremiumLoader from '@/components/common/PremiumLoader';

export const metadata: Metadata = {
  title: 'Tattvam Salon & Spa | Luxury Hair, Skin & Bridal Care in Moodbidri',
  description:
    'Experience world-class grooming at Tattvam Salon & Spa, Moodbidri. Specializing in precision haircuts, advanced hair Botox, organic Nanoplastia, Rica waxing, and premium HD bridal makeup.',
  keywords: [
    'Tattvam Salon',
    'Salon in Moodbidri',
    'Spa in Moodbidri',
    'Hair Botox Moodbidri',
    'Nanoplastia Moodbidri',
    'Bridal Makeup Moodbidri',
    'Best Hairdresser Karnataka',
  ],
  openGraph: {
    title: 'Tattvam Salon & Spa | Luxury Hair & Skin Care in Moodbidri',
    description:
      'Immerse in premier salon treatments. Book Nanoplastia, hair Botox, premium facials, and grooming in Moodbidri, Karnataka.',
    url: 'https://tattvamsalon.com',
    type: 'website',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1200',
        width: 1200,
        height: 630,
        alt: 'Tattvam Salon & Spa Luxury Lounge',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // LocalBusiness structured schema JSON-LD
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BeautySalon',
    'name': 'Tattvam Salon & Spa',
    'image': 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1200',
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': 'Crystal Court Building, Above Domino\'s Pizza, Opposite Swaraj Maidan',
      'addressLocality': 'Moodbidri',
      'addressRegion': 'Karnataka',
      'postalCode': '574236',
      'addressCountry': 'IN',
    },
    'geo': {
      '@type': 'GeoCoordinates',
      'latitude': '13.0722',
      'longitude': '74.9928',
    },
    'telephone': '+91 91485 44507',
    'priceRange': '₹₹',
    'openingHoursSpecification': [
      {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        'opens': '09:00',
        'closes': '21:00',
      },
    ],
    'sameAs': [
      'https://www.instagram.com',
      'https://www.facebook.com',
    ],
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased bg-luxury-black text-white">
        <PremiumLoader />
        <Header />
        {children}
        <Footer />
        <FloatingCTA />
      </body>
    </html>
  );
}
