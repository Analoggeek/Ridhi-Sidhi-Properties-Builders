import '@fontsource-variable/manrope';
import WelcomeScreen from '@/components/WelcomeScreen';
import '@fontsource-variable/fraunces';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SmoothScroll from '@/components/SmoothScroll';
import PWARegister from '@/components/PWARegister';
import FloatingActions from '@/components/FloatingActions';
import Cursor from '@/components/Cursor';

export const metadata = {
  metadataBase: new URL('https://ridhisidhiproperties.com'),
  title: {
    default: 'Ridhi Sidhi Properties & Builders — Plots, Loans & Construction | Sri Ganganagar',
    template: '%s | Ridhi Sidhi Properties & Builders',
  },
  description:
    'Ridhi Sidhi Properties & Builders — Sri Ganganagar’s trusted property firm. Plot purchase & registry, plot/home loan assistance, turnkey construction, renovation and property dealing — everything under one roof. GSTIN 08APRPG2966F1ZK.',
  keywords: [
    'Ridhi Sidhi Properties and Builders',
    'plot purchase Sri Ganganagar',
    'plot loan Sri Ganganagar',
    'construction contractor Sri Ganganagar',
    'property dealer Sri Ganganagar',
    'JDA plots Ganganagar',
    'farmhouse Sri Ganganagar',
    'home construction Rajasthan',
    'Sudhir Goswami builder',
    'Kuldeep Godara property',
  ],
  authors: [{ name: 'Ridhi Sidhi Properties & Builders' }],
  creator: 'Ridhi Sidhi Properties & Builders',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://ridhisidhiproperties.com',
    siteName: 'Ridhi Sidhi Properties & Builders',
    title: 'Ridhi Sidhi Properties & Builders — Plots, Loans & Construction | Sri Ganganagar',
    description:
      'Plot purchase, loan assistance, turnkey construction & property dealing in Sri Ganganagar. Stone Farmhouse (40x125) coming soon.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Ridhi Sidhi Properties & Builders' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ridhi Sidhi Properties & Builders',
    description: 'Plots, loans & turnkey construction — Sri Ganganagar, Rajasthan.',
    images: ['/og-image.png'],
  },
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [
      { url: '/icons/icon.svg', type: 'image/svg+xml' },
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' }],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Ridhi Sidhi',
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
  alternates: { canonical: '/' },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'GeneralContractor',
  '@id': 'https://ridhisidhiproperties.com/#organization',
  name: 'Ridhi Sidhi Properties & Builders',
  alternateName: 'Ridhi Sidhi Properties and Builders',
  image: 'https://ridhisidhiproperties.com/og-image.png',
  description:
    'Property dealing, plot purchase & loan assistance, turnkey construction and renovation services in Sri Ganganagar, Rajasthan.',
  url: 'https://ridhisidhiproperties.com',
  telephone: '+91-7454077778',
  email: 'ridhisidhiproperties@gmail.com',
  priceRange: '₹₹',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'C-12, Ridhi Sidhi 2nd, near Pari Chowk',
    addressLocality: 'Sri Ganganagar',
    addressRegion: 'Rajasthan',
    postalCode: '335001',
    addressCountry: 'IN',
  },
  geo: { '@type': 'GeoCoordinates', latitude: 29.9227, longitude: 73.878 },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:30',
      closes: '19:30',
    },
  ],
  founder: [
    { '@type': 'Person', name: 'Sudhir Goswami', telephone: '+91-7454077778', jobTitle: 'Co-Founder & Construction Head' },
    { '@type': 'Person', name: 'Kuldeep Godara', telephone: '+91-8239000098', jobTitle: 'Co-Founder & Property Head' },
  ],
  areaServed: { '@type': 'City', name: 'Sri Ganganagar' },
  sameAs: ['https://www.youtube.com/', 'https://www.instagram.com/'],
};

export const viewport = {
  themeColor: '#14110D',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="grain">
      <WelcomeScreen />
        <SmoothScroll>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <FloatingActions />
          <Cursor />
          <PWARegister />
        </SmoothScroll>
      </body>
    </html>
  );
}
