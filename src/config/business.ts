/**
 * Central Business Configuration for Madhav eServices CSC.
 * Update all contact details, placeholders, URLs, and hours here
 * without modifying individual page or component files.
 */

export interface BusinessConfig {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  siteUrl: string;
  location: {
    town: string;
    district: string;
    state: string;
    country: string;
    pinCode: string;
    shortAddress: string;
    fullAddressPlaceholder: string;
    googleMapsEmbedUrl: string;
    googleMapsDirectionsUrl: string;
  };
  contact: {
    /** Digits only with country code for wa.me links, e.g. "919876543210" */
    whatsappNumber: string;
    /** Display-formatted WhatsApp number */
    whatsappDisplay: string;
    /** Display-formatted phone number */
    phoneDisplay: string;
    /** Raw tel: href value */
    phoneHref: string;
    email: string;
  };
  hours: {
    weekdays: string;
    saturday: string;
    sunday: string;
    summary: string;
  };
  social: {
    facebook: string;
    instagram: string;
    x: string;
    youtube: string;
  };
  seo: {
    defaultTitle: string;
    titleTemplate: string;
    defaultDescription: string;
    keywords: string[];
  };
}

export const BUSINESS_CONFIG: BusinessConfig = {
  name: 'Madhav eServices CSC',
  shortName: 'Madhav eServices',
  tagline: 'Your Trusted Digital Service Partner',
  description:
    'Convenient local digital service assistance for government applications, Assam citizen services, insurance support, vehicle & driving licence assistance, and everyday online solutions in Barpeta Road, Assam.',
  siteUrl: 'https://madhaveservices.pages.dev',
  location: {
    town: 'Barpeta Road',
    district: 'Barpeta',
    state: 'Assam',
    country: 'India',
    pinCode: '781315',
    shortAddress: 'Barpeta Road, Assam – 781315',
    fullAddressPlaceholder:
      'GX7R+54, Mairajhar Pathar, Uttar Athiabari, Assam – 781315',
    // Configurable Google Maps embed centered on GX7R+54, Mairajhar Pathar, Uttar Athiabari, Assam 781315
    googleMapsEmbedUrl:
      'https://www.google.com/maps?q=GX7R%2B54,+Mairajhar+Pathar,+Uttar+Athiabari,+Assam+781315&output=embed',
    googleMapsDirectionsUrl:
      'https://maps.app.goo.gl/FSh75AZVieBDYUyw9',
  },
  contact: {
    // Active 10-digit mobile number prefixed with 91
    whatsappNumber: '918822299909',
    whatsappDisplay: '+91 88222 99909',
    phoneDisplay: '+91 88222 99909',
    phoneHref: 'tel:+918822299909',
    email: 'madhaveservicescsc@gmail.com',
  },
  hours: {
    weekdays: 'Monday – Friday: 9:30 AM – 6:30 PM',
    saturday: 'Saturday: 9:30 AM – 5:00 PM',
    sunday: 'Sunday: Closed (or by prior appointment)',
    summary: 'Mon – Sat: 9:30 AM – 6:30 PM',
  },
  social: {
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    x: 'https://x.com',
    youtube: 'https://youtube.com',
  },
  seo: {
    defaultTitle: 'Madhav eServices CSC | Your Trusted Digital Service Partner in Barpeta Road, Assam',
    titleTemplate: '%s | Madhav eServices CSC',
    defaultDescription:
      'Madhav eServices CSC in Barpeta Road, Assam (781315) offers reliable assistance for PAN card services, Sewa Setu & Assam citizen services, LIC & insurance support, driving licence & vehicle services, and online form filling.',
    keywords: [
      'Madhav eServices CSC',
      'CSC Centre in Barpeta Road',
      'PAN Card Services Barpeta Road',
      'Online Services Barpeta Road',
      'Digital Services Assam',
      'Sewa Setu Assistance Barpeta Road',
      'Driving Licence Assistance Barpeta Road',
      'Online Form Filling Barpeta Road',
    ],
  },
};
