export type ServiceId = 'mobile' | 'web' | 'uiux' | 'custom';

export interface ServiceItem {
  id: ServiceId;
  title: string;
  titleBn: string;
  description: string;
  descriptionBn: string;
  icon: string; // Lucide icon name
  technologies: string[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  titleBn: string;
  category: ServiceId;
  imageUrl: string;
  deviceMockup: 'phone' | 'browser';
  description: string;
  descriptionBn: string;
  stats?: { label: string; value: string }[];
}

export interface ClientItem {
  id: string;
  name: string;
  logoType: 'network' | 'cloud' | 'shield' | 'database' | 'cpu' | 'globe';
  industry: string;
  industryBn: string;
  country: string;
}

export interface InquiryForm {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: ServiceId | '';
  message: string;
  budgetRange: string;
}
