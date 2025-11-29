
export enum ViewState {
  WELCOME = 'WELCOME',
  HOME = 'HOME', // The Reel View
  DISCOVER = 'DISCOVER',
  CREATE = 'CREATE',
  TIPS = 'TIPS',
  LOANS = 'LOANS',
  PROFILE = 'PROFILE',
  DETAILS = 'DETAILS',
  EDIT_COMPANY = 'EDIT_COMPANY',
  EDIT_JOB = 'EDIT_JOB',
  INFO_PAGE = 'INFO_PAGE',
  ADMIN_LOGIN = 'ADMIN_LOGIN',
  ADMIN_DASHBOARD = 'ADMIN_DASHBOARD'
}

export interface Category {
  id: string;
  name: string;
}

export interface WelcomeContent {
  title: string;
  subtitle: string;
  mainImage: string;
  floatingImages: string[];
  buttonText: string;
  backgroundColor: string;
}

export interface AdManagerConfig {
  nativeCode: string;       // In-Feed Native Ads
  interstitialCode: string; // Popup between screens
  bannerCode: string;       // Bottom/Top Banners
  pushCode: string;         // Push Notification / Float scripts
  videoCode: string;        // VAST/Video Script for Feed
  siteVideoCode: string;    // Global Floating Video Player
}

export interface AppConfig {
  homeTitle: string;
  welcomeContent: WelcomeContent;
  adManager: AdManagerConfig;
  metaVerificationCode?: string; // New field for Monetag/Head verification
}

export interface Job {
  id: string;
  title: string;
  company: string;
  companyLogo: string;
  location: string;
  salary: string;
  salaryMin?: number;
  salaryMax?: number;
  type: string;
  tags: string[];
  postedTime: string;
  description: string;
  bgImage?: string; // For the Reel view
  videoUrl?: string; // For video reels
  isRemote?: boolean;
  likes?: number; // For Tips
  applyUrl?: string; // For Loans and Govt Jobs
  isGovt?: boolean; // For Govt Jobs
  
  // New Fields for Jobs
  category?: string; // Linked to Category
  responsibilities?: string;
  qualifications?: string;
  aboutCompany?: string;
  callNumber?: string;
  whatsappNumber?: string;

  // New Fields for Ads
  isAd?: boolean;
  adActionType?: 'link' | 'whatsapp';
  adTarget?: string; // URL or Phone Number
  
  // New Fields for Code Ads
  isCodeAd?: boolean;
  htmlCode?: string;
}

export interface CompanyProfile {
  name: string;
  logo: string;
  email: string;
  mobile: string;
  description: string;
  status?: 'active' | 'blocked';
}

export interface RegisteredUser extends CompanyProfile {
  id: string;
  joinedDate: string;
}

export interface PageContent {
  title: string;
  content: string;
  lastUpdated: string;
}