export type SocialId = 'whatsapp' | 'telegram' | 'tiktok' | 'instagram';

export interface SocialItem {
  id: SocialId;
  label: string;
  handle: string;
  value: string;
}

export interface ProfileData {
  fullName: string;
  verified: boolean;
  footerTagline: string;
  footerName: string;
  contact: {
    fullName: string;
    phone: string;
    email: string;
  };
  socials: SocialItem[];
}

export const PROFILE: ProfileData = {
  fullName: 'Ephrem Zeresenay',
  verified: true,
  footerTagline: 'ONE TAP. YOUR ENTIRE DIGITAL WORLD.',
  footerName: 'EPHREM ZERESENAY',
  contact: {
    fullName: 'Ephrem Zeresenay',
    phone: '+251911222263',
    email: 'ezeresenay@gmail.com',
  },
  socials: [
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      handle: '+251911222263',
      value: '+251911222263',
    },
    {
      id: 'telegram',
      label: 'Telegram',
      handle: '@zephrem',
      value: '@zephrem',
    },
    {
      id: 'tiktok',
      label: 'TikTok',
      handle: '@ephremzeresenay',
      value: '@ephremzeresenay',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@ephremzeresenay',
      value: '@ephremzeresenay',
    },
  ],
};
