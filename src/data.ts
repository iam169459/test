import { ServiceItem, PortfolioItem, ClientItem } from './types';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'mobile',
    title: 'MOBILE APP DEVELOPMENT',
    titleBn: 'মোবাইল অ্যাপ ডেভেলপমেন্ট',
    description: 'We develop high-performance native and cross-platform mobile apps targeting iOS and Android with immersive animations.',
    descriptionBn: 'আমরা আধুনিক অ্যানিমেশন ও সর্বোচ্চ কর্মদক্ষতা সম্পন্ন আইওএস ও অ্যান্ড্রয়েড অ্যাপ তৈরি করি।',
    icon: 'Rocket',
    technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase']
  },
  {
    id: 'web',
    title: 'WEB SOLUTIONS',
    titleBn: 'ওয়েব সল্যুশনস',
    description: 'Enterprise-grade full-stack web applications, dynamic cloud platforms, and lightning-fast SEO-optimized responsive websites.',
    descriptionBn: 'এন্টারপ্রাইজ-গ্রেড ফুল-স্ট্যাক ওয়েব অ্যাপ্লিকেশন, ক্লাউড প্ল্যাটফর্ম এবং দ্রুতগতির রেসপন্সিভ ওয়েবসাইট।',
    icon: 'Globe',
    technologies: ['React', 'Next.js', 'Node.js', 'TailwindCSS', 'PostgreSQL']
  },
  {
    id: 'uiux',
    title: 'UI/UX DESIGN',
    titleBn: 'ইউআই/ইউএক্স ডিজাইন',
    description: 'Transforming complex systems into simplistic, gorgeous interactive user journeys backed by thorough research and prototyping.',
    descriptionBn: 'গবেষণা এবং প্রোটোটাইপিংয়ের মাধ্যমে জটিল সিস্টেমকে সহজ এবং চমৎকার ইউজার জার্নিতে রূপান্তর।',
    icon: 'Palette',
    technologies: ['Figma', 'Adobe XD', 'Prototyping', 'Design Systems', 'Motion']
  },
  {
    id: 'custom',
    title: 'CUSTOM SOFTWARE',
    titleBn: 'কাস্টম সফটওয়্যার',
    description: 'Robust desktop dashboards, secure automation tools, enterprise management tools (ERP, CRM) tailored precisely for your business core.',
    descriptionBn: 'ব্যবসায়িক ক্রিয়াকলাপের জন্য কাস্টমাইজড ডেস্কটপ ড্যাশবোর্ড, অটোমেশন এবং এন্টারপ্রাইজ ম্যানেজমেন্ট সফটওয়্যার।',
    icon: 'Settings',
    technologies: ['Python', 'Golang', 'Docker', 'AWS', 'GraphQL']
  }
];

export const PORTFOLIO_DATA: PortfolioItem[] = [
  {
    id: 'port-1',
    title: 'Rifah FinTech App',
    titleBn: 'রিফাহ ফিনটেক অ্যাপ',
    category: 'mobile',
    imageUrl: 'https://images.unsplash.com/photo-1616077168079-7e09a677fb2c?auto=format&fit=crop&w=600&h=450&q=80',
    deviceMockup: 'phone',
    description: 'A cutting-edge micro-investment and multi-currency secure mobile digital wallet with biometrics.',
    descriptionBn: 'বায়োমেট্রিক সিকিউরিটিসহ মাইক্রো-ইনভেস্টমেন্ট এবং মাল্টি-কারেন্সি সুরক্ষিত ডিজিটাল ওয়ালেট।',
    stats: [
      { label: 'Active Users', value: '45K+' },
      { label: 'Rating', value: '4.9 ⭐' }
    ]
  },
  {
    id: 'port-2',
    title: 'BazaarHub E-Commerce Platform',
    titleBn: 'বাজারহাব ই-কমার্স প্ল্যাটফর্ম',
    category: 'web',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afedd827c52f?auto=format&fit=crop&w=600&h=450&q=80',
    deviceMockup: 'browser',
    description: 'An ultra-fast headless dynamic commerce storefront serving thousands of daily operational orders smoothly.',
    descriptionBn: 'হাজার হাজার দৈনিক অর্ডার প্রসেসিং ক্ষমতাসম্পন্ন আল্ট্রা-ফাস্ট হেডলেস ডাইনামিক কমার্স স্টোরফ্রন্ট।',
    stats: [
      { label: 'Page Speed', value: '99/100' },
      { label: 'Sales Growth', value: '180%' }
    ]
  },
  {
    id: 'port-3',
    title: 'Smart Health IoT Dashboard',
    titleBn: 'স্মার্ট হেলথ আইওটি ড্যাশবোর্ড',
    category: 'custom',
    imageUrl: 'https://images.unsplash.com/photo-1518152006812-cdab29b26dbd?auto=format&fit=crop&w=600&h=450&q=80',
    deviceMockup: 'browser',
    description: 'Telemetry visualization console for tracking real-time smart health devices and automated doctor dispatches.',
    descriptionBn: 'রিয়েল-টাইম স্মার্ট হেলথ ডিভাইস ট্র্যাকিং এবং অটোমেটেড ডাক্তার ডেসপ্যাচের জন্য টেলিমেট্রি ভিজ্যুয়ালাইজেশন কনসোল।',
    stats: [
      { label: 'Data Latency', value: '<20ms' },
      { label: 'Hospitals Connected', value: '50+' }
    ]
  },
  {
    id: 'port-4',
    title: 'Zen Meditation Mobile Ecosystem',
    titleBn: 'জেন মেডিটেশন মোবাইল ইকোসিস্টেম',
    category: 'uiux',
    imageUrl: 'https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&w=600&h=450&q=80',
    deviceMockup: 'phone',
    description: 'Dark mode meditative breath companion with generative sounds, minimalist geometry, and customized audio engines.',
    descriptionBn: 'জেনারেটিভ সাউন্ড, মিনিমালিস্ট জ্যামিতি এবং কাস্টমাইজড অডিও ইঞ্জিনসহ ডার্ক মোড মেডিটেশন মোবাইল অ্যাপ।',
    stats: [
      { label: 'Engagement', value: '+210%' },
      { label: 'Retention', value: '78%' }
    ]
  },
  {
    id: 'port-5',
    title: 'Sheba Courier & Rider App',
    titleBn: 'সেবা কুরিয়ার ও রাইডার অ্যাপ',
    category: 'mobile',
    imageUrl: 'https://images.unsplash.com/photo-1580907115718-4c3bf47574d3?auto=format&fit=crop&w=600&h=450&q=80',
    deviceMockup: 'phone',
    description: 'High-performance logistics & real-time map tracking with auto-dispatch algorithm and instant SMS gateway.',
    descriptionBn: 'অটোমেটিক রাইডার ম্যাচিং, রিয়েল-টাইম ম্যাপ ট্র্যাকিং এবং ইনস্ট্যান্ট এসএমএস সুবিধাসহ উচ্চগতির লজিস্টিকস অ্যাপ।',
    stats: [
      { label: 'Riders Active', value: '12K+' },
      { label: 'Delivery Speed', value: '98.5%' }
    ]
  },
  {
    id: 'port-6',
    title: 'BariChai Rental Management SaaS',
    titleBn: 'বাড়িচাই রেন্টাল ম্যানেজমেন্ট স্যাস',
    category: 'web',
    imageUrl: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=600&h=450&q=80',
    deviceMockup: 'browser',
    description: 'Automated billing, digital invoice receipts, tenant requests, and smart electricity meter visualization.',
    descriptionBn: 'স্বয়ংক্রিয় নোটিশ, ই-রসিদ, বিদ্যুৎ সাব-মিটার বিলিং এবং বাড়ি ও ফ্ল্যাট ভাড়ার হিসাব রাখার ড্যাশবোর্ড স্যাস।',
    stats: [
      { label: 'Units Listed', value: '8,500+' },
      { label: 'Payments Paid', value: '৳4.2M+' }
    ]
  },
  {
    id: 'port-7',
    title: 'AgroSafe Enterprise Coldchain IoT',
    titleBn: 'এগ্রোসেফ কোল্ডচেইন আইওটি',
    category: 'custom',
    imageUrl: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&w=600&h=450&q=80',
    deviceMockup: 'browser',
    description: 'Micro-climate monitoring system for storage facilities tracking ambient moisture levels and predictive warning logs.',
    descriptionBn: 'স্টোরেজ রুমের তাপমাত্রা, আপেক্ষিক আর্দ্রতা পরিমাপ এবং খাবার পচন রোধে সতর্কবার্তা জেনারেট করার এডভান্সড কনসোল।',
    stats: [
      { label: 'Sensory Nodes', value: '340+' },
      { label: 'Spoilage Avoid', value: '34%' }
    ]
  },
  {
    id: 'port-8',
    title: 'Rifah EdTech Learning Client',
    titleBn: 'রিফাহ এডটেক লার্নিং ক্লায়েন্ট',
    category: 'uiux',
    imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&h=450&q=80',
    deviceMockup: 'phone',
    description: 'Beautiful adaptive learning platform focusing on high-contrast interactive layout systems and visual progress loops.',
    descriptionBn: 'উচ্চমানের রেসপন্সিভ ইন্টারফেস, ইন্টারেক্টিভ কোর্স কারিকুলাম ট্র্যাকিং এবং দৃষ্টিনন্দন ভিজ্যুয়াল থিম।',
    stats: [
      { label: 'User Love', value: '94%' },
      { label: 'Avg Study Time', value: '45m' }
    ]
  }
];

export const CLIENTS_DATA: ClientItem[] = [
  { id: 'c1', name: 'Apex Digital Corp', logoType: 'cloud', industry: 'Logistics Technology', industryBn: 'লজিস্টিকস টেকনোলজি', country: 'Singapore' },
  { id: 'c2', name: 'Prime Finance Ltd', logoType: 'shield', industry: 'Investment Software', industryBn: 'ইনভেস্টমেন্ট সফটওয়্যার', country: 'Bangladesh' },
  { id: 'c3', name: 'DuraMed Health Inc', logoType: 'network', industry: 'IoT Medical Devices', industryBn: 'আইওটি মেডিকেল ডিভাইস', country: 'United States' },
  { id: 'c4', name: 'NexaRetail Hub', logoType: 'globe', industry: 'Hyper-Local Commerce', industryBn: 'হাইপার-লোকাল কমার্স', country: 'Germany' }
];

export const CALCULATOR_OPTIONS = {
  platforms: [
    { id: 'ios_android', label: 'iOS + Android (Cross-Platform)', labelBn: 'আইওএস + অ্যান্ড্রয়েড', multiplier: 1.6 },
    { id: 'android', label: 'Android Native', labelBn: 'অ্যান্ড্রয়েড নেটিভ', multiplier: 1.0 },
    { id: 'ios', label: 'iOS Native', labelBn: 'আইওএস নেটিভ', multiplier: 1.1 },
    { id: 'web', label: 'Responsive Web Application', labelBn: 'রেসপন্সিভ ওয়েব অ্যাপ্লিকেশন', multiplier: 1.2 }
  ],
  features: [
    { id: 'auth', label: 'User Authentication / Social Login', labelBn: 'ইউজার লগইন / ভেরিফিকেশন', basePrice: 15000 },
    { id: 'payment', label: 'E-Commerce / Payment Gateway Support', labelBn: 'পেমেন্ট গেটওয়ে ইন্টিগ্রেশন', basePrice: 20000 },
    { id: 'realtime', label: 'Real-time Chat & WebSockets', labelBn: 'রিয়েল-টাইম চ্যাট ও নোটিফিকেশন', basePrice: 25000 },
    { id: 'admin', label: 'Custom Backoffice / Dynamic Admin Panel', labelBn: 'কাস্টম অ্যাডমিন ড্যাশবোর্ড', basePrice: 30000 },
    { id: 'ai', label: 'Gemini AI Assistant Integration', labelBn: 'জেমিনি এআই অ্যাসিস্ট্যান্ট ইন্টিগ্রেশন', basePrice: 45000 }
  ],
  complexity: [
    { id: 'standard', label: 'Standard Enterprise (Sleek Theme)', labelBn: 'স্ট্যান্ডার্ড এন্টারপ্রাইজ', factor: 1.0 },
    { id: 'premium', label: 'Ultra Premium (Immersive 3D Layout & Micro-Animations)', labelBn: 'আল্ট্রা প্রিমিয়াম (৩ডি ও অ্যানিমেশন)', factor: 1.3 },
    { id: 'complex', label: 'Highly Secure / Heavy Telecom & High Scale', labelBn: 'মেগা প্রটেকশন ও উচ্চ কর্মদক্ষতা', factor: 1.6 }
  ]
};
