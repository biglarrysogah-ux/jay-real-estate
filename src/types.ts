export interface UploadedMedia {
  id: string;
  url: string; // base64 string or mock premium property image
  type: 'image' | 'video';
  name: string;
  uploadedAt: string;
  notes?: string;
}

export interface Property {
  id: string;
  title: string;
  price: number;
  description: string;
  beds: number;
  baths: number;
  sqft: number;
  location: string;
  image: string;
  gallery: string[];
  features: string[];
  type: 'Villa' | 'Mansion' | 'Penthouse' | 'Family House';
}

export interface Testimony {
  id: string;
  name: string;
  role: string;
  review: string;
  rating: number;
  avatar: string;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Inquiry {
  name: string;
  phone: string;
  email: string;
  message: string;
  propertyTitle?: string;
  date: string;
}
