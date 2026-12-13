export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Takeoffs360',
  url: 'https://takeoffs360.com',
  logo: 'https://takeoffs360.com/logo.png',
  description: 'Reliable construction quantity takeoffs for contractors and builders. Turn drawings into winning bids.',
  sameAs: [
    'https://www.facebook.com/takeoffs360',
    'https://www.linkedin.com/company/takeoffs360',
    'https://twitter.com/takeoffs360',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'Customer Service',
    email: 'info@takeoffs360.com',
  },
};

export const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Takeoffs360',
  image: 'https://takeoffs360.com/logo.png',
  description: 'Construction quantity takeoff services for contractors and builders',
  url: 'https://takeoffs360.com',
  email: 'info@takeoffs360.com',
  priceRange: '$',
};

export const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Construction Quantity Takeoffs',
  description: 'Professional construction quantity takeoff services to help contractors and builders win more bids',
  provider: {
    '@type': 'Organization',
    name: 'Takeoffs360',
    url: 'https://takeoffs360.com',
  },
  areaServed: {
    '@type': 'Country',
    name: 'US',
  },
  serviceType: 'Construction Quantity Takeoff Services',
};
