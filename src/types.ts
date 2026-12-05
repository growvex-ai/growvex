export type Language = 'en' | 'ar';

export type PageId = 
  | 'home'
  | 'solutions'
  | 'ai-automation'
  | 'ai-assistants'
  | 'web-development'
  | 'restaurant-systems'
  | 'about'
  | 'contact'
  | 'privacy'
  | 'terms';

export interface ContactFormData {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  country: string;
  service: string;
  message: string;
}
