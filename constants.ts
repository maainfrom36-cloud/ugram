
import { Job, PageContent, RegisteredUser, Category, AppConfig } from './types';

export const DEFAULT_WELCOME_CONTENT = {
    title: 'Best Social App To Make New Friends',
    subtitle: 'Funce at nisi eget dolor rhoncus facilisis. Mauris ante nisl, consectetur et luctus et, porta ut dolor.',
    mainImage: 'https://cdn-icons-png.flaticon.com/512/4140/4140048.png',
    floatingImages: [
        'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
        'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
        'https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=150&q=80',
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80'
    ],
    buttonText: '',
    backgroundColor: '#FDE68A' // Yellow-200
};

export const DEFAULT_APP_CONFIG: AppConfig = {
    homeTitle: 'For You',
    welcomeContent: DEFAULT_WELCOME_CONTENT,
    metaVerificationCode: '4ef6be191641bbfbd447b2de63abf67b', // Default Monetag Code
    adManager: {
        nativeCode: '',
        interstitialCode: '',
        bannerCode: '',
        pushCode: '',
        videoCode: '',
        siteVideoCode: ''
    }
};

export const DEFAULT_CATEGORIES: Category[] = [
    { id: 'cat_tech', name: 'Technology' },
    { id: 'cat_design', name: 'Design' },
    { id: 'cat_mkt', name: 'Marketing' },
    { id: 'cat_sales', name: 'Sales' },
    { id: 'cat_eng', name: 'Engineering' },
    { id: 'cat_hr', name: 'Human Resources' },
    { id: 'cat_fin', name: 'Finance' },
];

export const MOCK_ADS: Job[] = [
    {
        id: 'ad-1',
        title: 'Best Coding Bootcamp',
        company: 'CodeMaster Ads',
        companyLogo: 'https://cdn-icons-png.flaticon.com/512/2920/2920329.png',
        location: 'Sponsored',
        salary: 'Enroll Now',
        type: 'Ad',
        tags: ['Sponsored', 'Course', 'Learn'],
        postedTime: 'Sponsored',
        description: 'Learn to code in 3 months with our intensive bootcamp. 100% placement assistance.',
        bgImage: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-4.0.3&auto=format&fit=crop&w=1080&q=80',
        isAd: true,
        adActionType: 'link',
        adTarget: 'https://www.google.com'
    },
    {
        id: 'ad-2',
        title: 'Local Pizza Offer',
        company: 'Pizza House',
        companyLogo: 'https://cdn-icons-png.flaticon.com/512/3595/3595458.png',
        location: 'Your City',
        salary: '50% Off',
        type: 'Ad',
        tags: ['Food', 'Deal', 'Yummy'],
        postedTime: 'Sponsored',
        description: 'Buy 1 Get 1 Free on all medium pizzas today! Order now on WhatsApp.',
        bgImage: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=1080&q=80',
        isAd: true,
        adActionType: 'whatsapp',
        adTarget: '15550009999'
    }
];

export const MOCK_JOBS: Job[] = [
  {
    id: '1',
    title: 'Senior Product Designer',
    company: 'Innovate Inc.',
    companyLogo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA3N1Hef2OfUAXi5bP88Do0DE9JaJVIbYSp8EGZ5C_O6BujugQhtdVna3xYTcXCKtG-995ut-ydHms7r9yRE3UC9u6PH9JxgpOkkxOmKqPCZpiB--xr92BDAisFIFiFKkCcJlzp_xxhPtzUGClq-AZiEQMvdLEe89ZojcC_MhIhhsuvGZ9vHv12WjGSVmctDCkWYd-ZbTx6A2ATDVpPdZThlahTcimviGhxfrIVVuDy-Cibte7mrPS8wmwBqp3atq1_W7fmFwu9PPg',
    location: 'San Francisco, CA',
    salary: '₹12L - ₹15L',
    type: 'Full-time',
    category: 'Design',
    tags: ['Remote Option', 'Full-time', 'Design'],
    postedTime: '2h ago',
    description: 'We are looking for a passionate Senior Product Designer to join our team. You will be responsible for the entire product design lifecycle, from user research and wireframing to creating high-fidelity mockups and prototypes.',
    bgImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCDl0nb2zVxPHuQzHOeKqod1g-s-yaSacKn8-h4dj1VSH8Obma8KgvH7qQoh1oiKVyFcWIbkPubNQ4LZiNwfRfF1VrGyJFCl_T5L-Ej6_WIHg0Abzzp51se2t7G6uSwj5MI3nRw-EC1pDxFZ5-kDhIdP0cFRBoMPGkDLxYIfXCPKfe4nf5HJr7GCvodhqiTVwSbIouKiY8kLAhQMZ5x-S4MAoV9wPUtgJQ41yBRDFGXgBr4sj67T7fRjO3mnidP2ZLOMLJNjM9fO6w',
    isRemote: true,
    callNumber: '+15551234567',
    whatsappNumber: '+15551234567',
    responsibilities: 'Collaborate with cross-functional teams.\nDesign user flows and wireframes.',
    qualifications: '5+ years experience.\nProficiency in Figma.'
  },
  {
    id: '2',
    title: 'Senior Product Designer',
    company: 'Stripe',
    companyLogo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBvz-2fgaMoQEcD0GxPQ8tKQWzRk9YlZBaRQqOudUzHEU7BNcveeUOFmauDCvPMvvbFj0E3kRgTwSvjLE-gMYK123-FIQEZPWyhNExyU05iJFw32Wtyb_TSkWK7HmkGfCkPitjJaLJ-is8bPu_jmUmlEtNBQqiwxaYT4f3GitD7CXMCdMQSpdLcuZWa7FL7LbI0PSgyq7jMwlbTHZ_8-NVdGT97iz6qBVqsChvEBz0nGEMJeGoVjcQruTdQL82r5-ib5NXVgGJ9xjY',
    location: 'San Francisco, CA',
    salary: '₹15L - ₹18L',
    type: 'Full-time',
    category: 'Design',
    tags: ['Full-time', 'Remote', '₹15L - ₹18L'],
    postedTime: '5h ago',
    description: 'Join Stripe to design the future of economic infrastructure. We are looking for designers who care deeply about craft and quality.',
    bgImage: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?ixlib=rb-4.0.3&auto=format&fit=crop&w=1080&q=80',
    isRemote: true,
    callNumber: '+15559876543',
    whatsappNumber: '+15559876543'
  },
  {
    id: '3',
    title: 'Senior Product Designer',
    company: 'Spotify',
    companyLogo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD9OgMr9GqZM9mX1A7UkBIVQvaeyLJcwd0jQnI3n0lumLgwY9dVkHVMu3WnIgVNObXP-GAmqWUZZJ38qyMisFHQ6cXhVuhG9er7UgJIS_6URwEdQxaVutwLbeRFm09ReTwB3pGJngtpsmXvHSg7XH5Of_-ntNlVNXgk_Ntqbzvx34g9tR60icZhrsSdiBMwkw1aiQIEeCLiBgwg4bpsUXmTyzWeLoCv94scWLhy8zzLIs3sy_rDsvukul1h3Vp61bHJT42ZwRDVQ9w',
    location: 'New York, NY',
    salary: '₹12L - ₹18L',
    type: 'Full-time',
    category: 'Design',
    tags: ['Music', 'Streaming', 'UX'],
    postedTime: '2h ago',
    description: 'Help us shape the future of audio listening experience.',
    bgImage: 'https://images.unsplash.com/photo-1611339555312-e607c8352fd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1080&q=80',
    isRemote: false,
    callNumber: '+15551112222',
    whatsappNumber: '+15551112222'
  },
  {
    id: '4',
    title: 'Lead UX Researcher',
    company: 'Airbnb',
    companyLogo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDceWsP1w6aDp28JqpjKjlJuSTkkrPQ9IAzd76y4OTUeNpH7FUs2_2RPMqWyWoH9JBVaiYJuaVDbKD9t4xRShhAeq9NNUl6VZs3uzXa7Ni6aXGMJbzcv3m200IBcWbdfIdzNtfFGEpX7mBMff4f58MdMdJ9rUVfXnUYLlPu48nVZnUAsUSo-W8D6XzSj38hvtkt0NGd8g0sn3m7zwu0Pr28_wCW7LkRgC3GP7-jpAnQFByCv10SY6NWojr-TYZfsPQnLJCuieqQ_A0',
    location: 'San Francisco, CA',
    salary: '₹16L - ₹21L',
    type: 'Full-time',
    category: 'Design',
    tags: ['Research', 'Travel', 'Lead'],
    postedTime: '8h ago',
    description: 'Lead research initiatives that inform product strategy and design.',
    bgImage: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1080&q=80',
    isRemote: true,
    callNumber: '+15553334444',
    whatsappNumber: '+15553334444'
  },
  {
    id: '5',
    title: 'Software Engineer (Frontend)',
    company: 'Google',
    companyLogo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCFryI5xQROf1QYDw0OXtPven1xs3_jck8w_oWjsUEik-TkvcpJG6BcFFu1wqPmcvMKS2-Rlcanjho6twlL7XJGR2eWWmGadLDPQRVSn6Vt2Aow2fy66gpLdJ99PJ1DKN3mFBevBOZK2yHaWx9yNCTV6FrbL98Vb_7vE6C7ndfS1TwQOB9LFdTlVsKAddC5fnDgEfZXy8fUSFCdWmm560f-AeeNPuNqE1EvP7YJ5ZuS_DvZjsUfTJ6FN2qsp9Ja_zv4jw5eoKuUNGo',
    location: 'Mountain View, CA',
    salary: '₹18L - ₹25L',
    type: 'Full-time',
    category: 'Technology',
    tags: ['Engineering', 'React', 'TypeScript'],
    postedTime: '1d ago',
    description: 'Build the next generation of web applications at Google scale.',
    bgImage: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1080&q=80',
    isRemote: false,
    callNumber: '+15555556666',
    whatsappNumber: '+15555556666'
  },
  {
    id: '6',
    title: 'Marketing Manager',
    company: 'Netflix',
    companyLogo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC8pTufocxtquX9GZsIbK-PRZI24XcK62t9O7sLGGc8jpFRwa2zu_-QvbWY-HcCq80elJqzJARVkwlBPT_vUYZ1d8lBpge1RwWToJjd9wCzXMKe36tjPtLb5mAjaY7aLbwG7R6RGHIQhFQxUqrsmow8sZoZtVvYNXWbds7GLnGh_JiyD4WNeG4t02hhsFE49ToRmteSHSqArGq9wQmHvdkisTVYXeHaVDXf93pg7PgpkowczVhAq_hc7LS0BbL_Wzja6we9af-4P-Y',
    location: 'Los Angeles, CA',
    salary: '₹95k - ₹1.5L',
    type: 'Full-time',
    category: 'Marketing',
    tags: ['Marketing', 'Entertainment', 'Social'],
    postedTime: '3d ago',
    description: 'Drive marketing campaigns for our original series and films.',
    bgImage: 'https://images.unsplash.com/photo-1574375927938-d5a98e8efe85?ixlib=rb-4.0.3&auto=format&fit=crop&w=1080&q=80',
    isRemote: false,
    callNumber: '+15557778888',
    whatsappNumber: '+15557778888'
  }
];

export const MOCK_TIPS: Job[] = [
    {
      id: 'tip-1',
      title: '3 Resume Hacks',
      company: 'Career Coach',
      companyLogo: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png',
      location: 'Career Advice',
      salary: 'Free',
      type: 'Tip',
      tags: ['Resume', 'Hacks', 'Career'],
      postedTime: '1h ago',
      description: 'Learn three simple changes to your resume that will double your callback rate. 1. Quantify your achievements. 2. Use action verbs. 3. Tailor to the job description.',
      bgImage: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1080&q=80',
      isRemote: true,
      likes: 124
    },
    {
      id: 'tip-2',
      title: 'Acing the Interview',
      company: 'Job Reels Team',
      companyLogo: 'https://cdn-icons-png.flaticon.com/512/4712/4712035.png',
      location: 'Interview Prep',
      salary: 'Free',
      type: 'Tip',
      tags: ['Interview', 'Confidence', 'Tips'],
      postedTime: '3h ago',
      description: 'The STAR method is your best friend in behavioral interviews. Situation, Task, Action, Result. Practice this structure to answer questions confidently.',
      bgImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1080&q=80',
      isRemote: true,
      likes: 892
    },
    {
      id: 'tip-3',
      title: 'Negotiating Salary',
      company: 'HR Insider',
      companyLogo: 'https://cdn-icons-png.flaticon.com/512/4564/4564344.png',
      location: 'Salary',
      salary: 'Value',
      type: 'Tip',
      tags: ['Money', 'Negotiation', 'Success'],
      postedTime: '1d ago',
      description: 'Never give a number first. Always ask for the budget range for the role. Research market rates and be prepared to articulate the value you bring.',
      bgImage: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1080&q=80',
      isRemote: true,
      likes: 450
    }
  ];

export const MOCK_LOANS: Job[] = [
    {
      id: 'loan-1',
      title: 'Instant Personal Loan',
      company: 'EasyFinance',
      companyLogo: 'https://cdn-icons-png.flaticon.com/512/2764/2764433.png',
      location: 'Online',
      salary: 'Up to ₹50k',
      type: 'Loan',
      tags: ['Instant', 'Low Interest', 'Cash'],
      postedTime: '1h ago',
      description: 'Get approved for a personal loan in under 10 minutes. No hidden fees.',
      bgImage: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1080&q=80',
      isRemote: true,
      applyUrl: 'https://www.google.com'
    },
    {
      id: 'loan-2',
      title: 'Business Startup Loan',
      company: 'GrowthCapital',
      companyLogo: 'https://cdn-icons-png.flaticon.com/512/2830/2830289.png',
      location: 'Global',
      salary: 'Up to ₹1Cr',
      type: 'Loan',
      tags: ['Business', 'Startup', 'Fund'],
      postedTime: '5h ago',
      description: 'Fuel your business growth with our startup friendly loan packages.',
      bgImage: 'https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1080&q=80',
      isRemote: true,
      applyUrl: 'https://www.google.com'
    }
];

export const DEFAULT_PAGES: Record<string, PageContent> = {
    'About Us': {
        title: 'About Us',
        content: `Welcome to Job Reels.\n\nJob Reels is a cutting-edge platform revolutionizing how companies connect with talent through short-form video.\n\nFounded in 2024, our mission is to bring authenticity back to hiring by allowing candidates to see the real culture and environment of their potential workplace before applying.\n\nWe believe that a 30-second video can convey more than a 2-page text description ever could.`,
        lastUpdated: new Date().toISOString()
    },
    'Privacy Policy': {
        title: 'Privacy Policy',
        content: `Your privacy is important to us. This policy outlines how we collect, use, and protect your data.\n\n1. Data Collection\nWe collect information you provide directly to us, such as when you create an account, update your profile, or post a job.\n\n2. Usage\nWe use your information to operate and improve our services, facilitate job applications, and communicate with you.`,
        lastUpdated: new Date().toISOString()
    },
    'Disclaimer': {
        title: 'Disclaimer',
        content: `The information provided on this app is for general informational purposes only.\n\nAll job postings are user-generated. We make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information on the application.`,
        lastUpdated: new Date().toISOString()
    },
    'Terms and Conditions': {
        title: 'Terms and Conditions',
        content: `By using this app, you agree to these terms and conditions.\n\nUser Conduct\nYou agree not to use the app for any unlawful purpose or any purpose prohibited by these terms.\n\nContent\nYou retain ownership of the content you post, but you grant us a license to use, store, and display that content.`,
        lastUpdated: new Date().toISOString()
    },
    'Contact Us': {
        title: 'Contact Us',
        content: `Have questions or feedback? We'd love to hear from you.\n\nEmail: support@jobreels.app\nPhone: +91 98765 43210\nAddress: Tech City, Bangalore, India`,
        lastUpdated: new Date().toISOString()
    }
};

export const MOCK_USERS: RegisteredUser[] = [
    {
        id: 'user_001',
        name: 'StartUp Alpha',
        email: 'founder@startupalpha.com',
        mobile: '+91 99999 88888',
        description: 'A stealth mode startup.',
        logo: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1080&q=80',
        status: 'active',
        joinedDate: '2023-11-15'
    },
    {
        id: 'user_002',
        name: 'Tech Giants Ltd',
        email: 'hr@techgiants.com',
        mobile: '+91 88888 77777',
        description: 'Big tech solutions.',
        logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?ixlib=rb-4.0.3&auto=format&fit=crop&w=1080&q=80',
        status: 'blocked',
        joinedDate: '2023-12-01'
    }
];
