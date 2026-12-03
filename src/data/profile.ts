// Single source of truth for identity + links used across sections.
export const profile = {
  name: 'Mesay Kebbede',
  title: 'AI/ML Engineer II & Tech Researcher',
  tagline: 'Backend · Full-Stack Web & Mobile · Shipped to Web, App Store & Google Play',
  email: 'mesaykebbede@gmail.com',
  phone: '+251 911 709 546',
  phoneHref: 'tel:+251911709546',
  linkedin: 'https://www.linkedin.com/in/mesay-kebbede-93a48623b/',
  upwork: 'https://www.upwork.com/freelancers/~01eda1aeba270d233c?mp_source=share',
} as const;

export type Platform = 'web' | 'ios' | 'Backend' | 'android' | 'telegram';
