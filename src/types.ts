export type Language = 'nl' | 'en' | 'es';
export type Page = 'home' | 'story' | 'route' | 'terro' | 'blog' | 'cause' | 'donate' | 'contact' | 'privacy' | 'sponsoring';

export interface Donation {
  id: string;
  name: string;
  amount_eur: number;
  message: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  created_at: string;
}

export interface Sponsor {
  id: string;
  company: string;
  contact_person: string;
  email: string;
  phone: string | null;
  tier: 'Gold' | 'Silver' | 'Bronze';
  amount_eur: number;
  message: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  created_at: string;
}

export interface SponsorLogo {
  _id: string;
  company: string;
  tier: 'Gold' | 'Silver' | 'Bronze';
  websiteUrl?: string;
  src: string;
  order: number;
  active: boolean;
}

export interface TranslationContent {
  nav: Record<'home' | 'story' | 'route' | 'terro' | 'blog' | 'cause' | 'sponsoring' | 'donate' | 'contact', string>;
  support: string;
  heroEyebrow: [string, string];
  heroTitle: string;
  heroText: string;
  discover: string;
  introOfficial: string;
  stats: Array<[string, string, Page]>;
  trainingStats: Array<{ label: string; unit: string }>;
  sponsorText: string;
  sponsorLink: string;
  sponsorCards: Array<[string, string]>;
  storyTitle: string;
  storyBlocks: Array<{ type: 'paragraph' | 'subtitle'; text: string }>;
  storyLead: string;
  storyQuote: string;
  storyOutro: string;
  storySections: Array<[string, string]>;
  routeTitle: string;
  routeLead: string;
  stages: string[];
  routePlaceholder: string;
  routeViewer: {
    day: string;
    daysAria: string;
    loadingRoute: string;
    noRouteData: string;
    downloadGpx: string;
    viewOnStrava: string;
    previewButton: string;
    distance: string;
    elevationGain: string;
    elevationLoss: string;
    maxGradient: string;
    lowestPoint: string;
    highestPoint: string;
    avgSpeed: string;
    estTime: string;
    ascent: string;
    descent: string;
    difficulty: string;
    speed: string;
    avgLabel: string;
    hard: string;
    moderate: string;
    easy: string;
    axisDistance: string;
    axisElevation: string;
    hoverHint: string;
    loadingGpx: string;
    noGpx: string;
    elevation: string;
    gradient: string;
    location: string;
    wayType: string;
    surface: string;
    surfaceValue: string;
    wayTypeValue: string;
    hourAbbr: string;
    weatherTitle: string;
    weatherToday: string;
    weatherTemp: string;
    weatherWind: string;
    weatherPrecip: string;
    weatherError: string;
    axisHint: string;
  };
  terroTitle: string;
  terroSections: Array<[string, string]>;
  causeTitle: string;
  causeLead: string;
  causeSections: Array<[string, string]>;
  causeLinkLabel: string;
  causeVideoTitle: string;
  donateCauseTitle: string;
  donateCauseText: string;
  donateCauseLink: string;
  messageBlocked: string;
  nameInvalid: string;
  goalReached: string;
  blogTitle: string;
  blogLead: string;
  blogBanner: string;
  rekensomBanner: string;
  donateTitle: string;
  donateLead: string;
  donated: string;
  sponsored: string;
  goal: string;
  donateIntro: string;
  donateInfoTitle: string;
  donateInfo: string;
  donationForm: string;
  choose: string;
  name: string;
  required: string;
  message: string;
  donateNow: string;
  recent: string;
  noDonors: string;
  tiers: Array<[string, string, string]>;
  contactTitle: string;
  contactLead: string;
  send: string;
  sent: string;
  donationThanks: string;
  email: string;
  contactSubjects: { general: string; products: string; financial: string };
  holding: string;
  subscribeLabel: string;
  subscribeSubject: string;
  subscribeHeading: string;
  subscribeSubtext: string;
  subscribePlaceholder: string;
  subscribeButton: string;
  subscribeSuccess: string;
  subscribeError: string;
  alreadySubscribed: string;
  invalidEmail: string;
  footerSubscribeText: string;
  footerSubscribeButton: string;
}

export interface BlogPhoto {
  src: string;
  alt: string;
  caption: Record<Language, string>;
}

export interface BlogPost {
  date: string;
  slug: string;
  category?: string;
  label: Record<Language, string>;
  title: Record<Language, string>;
  fullTitle: Record<Language, string>;
  image?: string;
  status: 'published' | 'upcoming';
  expected?: string;
  inleiding?: Record<Language, any[]>;
  strava?: {
    image?: string;
    url?: string;
    alt?: string;
  };
  body: Record<Language, any[]>;
  photos?: BlogPhoto[];
}

export interface RouteDay {
  day: number;
  title: string;
  gpx: string;
  komootUrl?: string;
  stravaLink?: string;
  url?: string;
  postSlug?: string;
}


