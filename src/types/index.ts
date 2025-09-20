export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  bio?: string;
  accountType: 'customer' | 'creator';
  socialLinks?: {
    website?: string;
    instagram?: string;
    twitter?: string;
    behance?: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface Image {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  thumbnailUrl?: string;
  category: string;
  tags: string[];
  price: number;
  creatorId: string;
  creator?: User;
  downloads: number;
  likes: number;
  isCustomizable: boolean;
  customizationOptions?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface CustomizationRequest {
  id: string;
  imageId: string;
  image?: Image;
  clientId: string;
  customer?: User;
  creatorId: string;
  creator?: User;
  description: string;
  budget: number;
  deadline?: string;
  status: 'pending' | 'accepted' | 'in_progress' | 'completed' | 'cancelled';
  contactEmail: string;
  additionalNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Message {
  id: string;
  requestId: string;
  senderId: string;
  sender?: User;
  content: string;
  attachments?: string[];
  createdAt: string;
}

export interface Purchase {
  id: string;
  imageId: string;
  image?: Image;
  customerId: string;
  customer?: User;
  amount: number;
  status: 'pending' | 'completed' | 'failed';
  downloadUrl?: string;
  createdAt: string;
}

export interface FilterOptions {
  category?: string;
  priceRange?: [number, number];
  tags?: string[];
  sortBy?: 'newest' | 'oldest' | 'price_low' | 'price_high' | 'popular';
  isCustomizable?: boolean;
}

export interface Stats {
  totalImages: number;
  totalEarnings: number;
  totalDownloads: number;
  pendingRequests: number;
}

export interface NotificationSettings {
  emailNotifications: boolean;
  pushNotifications: boolean;
  marketingEmails: boolean;
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'system';
  language: string;
  notifications: NotificationSettings;
}