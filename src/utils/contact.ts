import type { ProfileData, SocialId } from '../data/profile';

export function getSocialUrl(id: SocialId, value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  const cleaned = trimmed.replace(/^@/, '');

  switch (id) {
    case 'whatsapp': {
      if (/^wa\.me\//i.test(trimmed)) return `https://${trimmed}`;
      const digits = trimmed.replace(/[^\d]/g, '');
      return digits ? `https://wa.me/${digits}` : '';
    }
    case 'telegram':
      return /^(t\.me|telegram\.me)\//i.test(cleaned)
        ? `https://${cleaned}`
        : `https://t.me/${cleaned}`;
    case 'instagram':
      return /^(www\.)?instagram\.com\//i.test(cleaned)
        ? `https://${cleaned}`
        : `https://www.instagram.com/${cleaned}`;
    case 'tiktok':
      return /^(www\.)?tiktok\.com\//i.test(cleaned)
        ? `https://${cleaned}`
        : `https://www.tiktok.com/@${cleaned}`;
    default:
      return '';
  }
}

export function getTelUrl(phone: string): string {
  const cleaned = phone.replace(/[^\d+]/g, '');
  return cleaned ? `tel:${cleaned}` : '';
}

export function getMailtoUrl(email: string): string {
  const trimmed = email.trim();
  return trimmed ? `mailto:${trimmed}` : '';
}

function escapeVCard(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

export function buildVCard(profile: ProfileData): string {
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${escapeVCard(profile.contact.fullName)}`,
  ];

  if (profile.contact.phone) {
    lines.push(`TEL;TYPE=CELL:${profile.contact.phone}`);
  }
  if (profile.contact.email) {
    lines.push(`EMAIL;TYPE=INTERNET:${profile.contact.email}`);
  }
  for (const social of profile.socials) {
    const url = getSocialUrl(social.id, social.value);
    if (url) {
      lines.push(`URL;TYPE=${social.label.toUpperCase()}:${url}`);
    }
  }
  lines.push('END:VCARD');
  return lines.join('\r\n');
}

export function downloadVCard(profile: ProfileData): void {
  const vcard = buildVCard(profile);
  const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = objectUrl;
  anchor.download = 'Ephrem_Zeresenay.vcf';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => {
    URL.revokeObjectURL(objectUrl);
  }, 1000);
}

export async function copyToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
