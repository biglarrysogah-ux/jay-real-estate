import { Property, Testimony, WhyChooseItem } from './types';

export const properties: Property[] = [];

export const testimonials: Testimony[] = [
  {
    id: 'test-1',
    name: 'Michael Boateng',
    role: 'Homeowner, Airport Hills',
    review: 'Larry Real Estate helped me find the perfect home quickly and smoothly. Their attention to luxury detail and commitment to client satisfaction is truly unmatched in Ghana.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80'
  },
  {
    id: 'test-2',
    name: 'Dr. Evelyn Mensah',
    role: 'Investor, Cantonments',
    review: 'Professional service and beautiful houses. Highly recommended. Larry’s team handled the negotiation transparently, and the finishing of the house was top tier.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&h=150&q=80'
  },
  {
    id: 'test-3',
    name: 'Samuel & Deborah Taylor',
    role: 'Residents, East Legon',
    review: 'Excellent customer support and trustworthy business. Walking into our new home felt like a dream. Larry stayed with us through every inspection and certification process.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1472586696002-c24933a4af97?auto=format&fit=crop&w=150&h=150&q=80'
  }
];

export const whyChooseUs: WhyChooseItem[] = [
  {
    id: 'why-1',
    title: 'Trusted Service',
    description: 'We prioritize transparency, legal clarity, and structural safety to secure our clients\' life-long investments.',
    iconName: 'ShieldCheck'
  },
  {
    id: 'why-2',
    title: 'Affordable Luxury',
    description: 'Experience ultra-premium finishes, high-ceiling lounges, and gorgeous layouts valued competitively.',
    iconName: 'Gem'
  },
  {
    id: 'why-3',
    title: 'Secure Properties',
    description: 'Located in Ghana’s safest, gated, high-profile neighborhoods equipped with 24/7 security systems.',
    iconName: 'KeyRound'
  },
  {
    id: 'why-4',
    title: 'Fast Communication',
    description: 'Our team responds within minutes on WhatsApp and handles critical inspections swiftly.',
    iconName: 'MessageSquare'
  },
  {
    id: 'why-5',
    title: 'Professional Support',
    description: 'From documentation searches to property inspection scheduling, our seasoned brokers lead you smoothly.',
    iconName: 'Users'
  },
  {
    id: 'why-6',
    title: 'Best Locations',
    description: 'Our houses sit in high-yielding areas of Accra, yielding elite appreciation and rental values.',
    iconName: 'MapPin'
  }
];

export const stats = [
  { value: '$12M+', label: 'Property Sales Volume' },
  { value: '150+', label: 'Happy Families Housed' },
  { value: '100%', label: 'Legal Approval Rate' },
  { value: '10+', label: 'Years of Trustworthy Real Estate Service' }
];

export const businessDetails = {
  name: 'Larry Real Estate',
  whatsapp: '0546995134',
  phone: '0546995134',
  formattedPhone: '+233 546 995 134',
  whatsappUrl: 'https://wa.me/233546995134',
  address: 'No. 12 Liberation Rd, Airport Residential Area, Accra, Ghana',
  hours: 'Monday - Saturday: 8:00 AM - 6:00 PM | Sunday: Closed',
  email: 'info@larryrealestate.com'
};
