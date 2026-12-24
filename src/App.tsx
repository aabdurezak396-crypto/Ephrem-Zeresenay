import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CircleCheck, Mail, Phone, UserPlus } from 'lucide-react';
import { SocialIcon, VerifiedBadge } from './components/Icons';
import { PROFILE, type SocialItem } from './data/profile';
import {
  copyToClipboard,
  downloadVCard,
  getMailtoUrl,
  getSocialLaunchTarget,
  getSocialUrl,
  getTelUrl,
  isAndroidDevice,
} from './utils/contact';

function useInteractiveGlow(touchResetMs = 750) {
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [touchPulse, setTouchPulse] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  return {
    isActive: hovered || pressed || touchPulse,
    handlers: {
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => {
        setHovered(false);
        setPressed(false);
      },
      onPointerDown: (e: React.PointerEvent<HTMLElement>) => {
        setPressed(true);
        if (e.pointerType !== 'mouse') {
          if (timerRef.current !== null) {
            window.clearTimeout(timerRef.current);
          }
          setTouchPulse(true);
        }
      },
      onPointerUp: (e: React.PointerEvent<HTMLElement>) => {
        setPressed(false);
        if (e.pointerType !== 'mouse') {
          if (timerRef.current !== null) {
            window.clearTimeout(timerRef.current);
          }
          timerRef.current = window.setTimeout(() => {
            setTouchPulse(false);
          }, touchResetMs);
        }
      },
      onPointerCancel: () => {
        setPressed(false);
        setTouchPulse(false);
      },
      onFocus: () => setHovered(true),
      onBlur: () => setHovered(false),
    },
  };
}

export default function App() {
  const [toast, setToast] = useState<string | null>(null);
  const [isAndroid] = useState(() => isAndroidDevice());
  const toastTimerRef = useRef<number | null>(null);
  const nameGlow = useInteractiveGlow();
  const badgeGlow = useInteractiveGlow();

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (message: string) => {
    setToast(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2600);
  };

  const telUrl = getTelUrl(PROFILE.contact.phone);
  const mailtoUrl = getMailtoUrl(PROFILE.contact.email);

  const handleSaveContact = () => {
    downloadVCard(PROFILE);
    showToast('Contact card saved (.vcf)');
  };

  const handleEmailClick = async () => {
    const copied = await copyToClipboard(PROFILE.contact.email);
    if (copied) {
      showToast(`Email copied: ${PROFILE.contact.email}`);
    }
  };

  const handleSocialClick = (e: React.MouseEvent<HTMLAnchorElement>, item: SocialItem) => {
    if (!getSocialUrl(item.id, item.value)) {
      e.preventDefault();
      showToast(`${item.label} link is not configured yet`);
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-[#070D19] text-white flex flex-col items-center justify-center overflow-hidden">
      {/* Ambient Radial Glows & Geometric Background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute -top-32 left-1/2 -translate-x-1/2 w-[780px] h-[560px] rounded-full opacity-90"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(37, 137, 255, 0.24) 0%, rgba(29, 78, 216, 0.12) 38%, rgba(7, 13, 25, 0) 72%)',
          }}
        />
        <div
          className="absolute top-[18%] -left-40 w-[520px] h-[520px] rounded-full opacity-75"
          style={{
            background:
              'radial-gradient(circle, rgba(14, 165, 233, 0.14) 0%, rgba(30, 64, 175, 0.06) 45%, rgba(7, 13, 25, 0) 72%)',
          }}
        />
        <div
          className="absolute -bottom-44 -right-32 w-[620px] h-[620px] rounded-full opacity-80"
          style={{
            background:
              'radial-gradient(circle, rgba(37, 99, 235, 0.18) 0%, rgba(14, 165, 233, 0.06) 48%, rgba(7, 13, 25, 0) 74%)',
          }}
        />

        <svg
          className="absolute inset-0 w-full h-full opacity-70"
          viewBox="0 0 1440 1024"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="ringStroke1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.22" />
              <stop offset="50%" stopColor="#2589FF" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0.18" />
            </linearGradient>
            <linearGradient id="diamondGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#1E40AF" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <circle cx="720" cy="210" r="240" stroke="url(#ringStroke1)" strokeWidth="1" />
          <circle
            cx="720"
            cy="210"
            r="365"
            stroke="url(#ringStroke1)"
            strokeWidth="0.75"
            strokeDasharray="6 10"
          />
          <rect
            x="235"
            y="185"
            width="160"
            height="160"
            rx="34"
            transform="rotate(28 315 265)"
            fill="url(#diamondGrad)"
            stroke="#38BDF8"
            strokeOpacity="0.14"
            strokeWidth="1"
          />
          <rect
            x="1055"
            y="380"
            width="190"
            height="190"
            rx="40"
            transform="rotate(-22 1150 475)"
            fill="url(#diamondGrad)"
            stroke="#2589FF"
            strokeOpacity="0.14"
            strokeWidth="1"
          />
        </svg>
      </div>

      {/* Main Centered Digital Card Column */}
      <main className="relative z-10 w-full max-w-[430px] px-4 py-10 sm:py-14 flex flex-col items-center">
        {/* Identity Header */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="text-center flex flex-col items-center"
        >
          <div className="inline-flex items-center justify-center gap-2">
            <motion.h1
              {...nameGlow.handlers}
              tabIndex={0}
              animate={{
                scale: nameGlow.isActive ? 1.03 : 1,
                textShadow: nameGlow.isActive
                  ? '0 0 22px rgba(57,143,255,0.65), 0 0 8px rgba(255,255,255,0.35)'
                  : '0 0 0px rgba(57,143,255,0)',
              }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              className="text-[25px] sm:text-[30px] font-extrabold tracking-[0.04em] text-white uppercase leading-tight whitespace-nowrap cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#398FFF] rounded-lg px-1 touch-manipulation"
            >
              {PROFILE.fullName}
            </motion.h1>

            {PROFILE.verified && (
              <motion.span
                {...badgeGlow.handlers}
                tabIndex={0}
                role="img"
                aria-label="Verified badge"
                animate={
                  badgeGlow.isActive || nameGlow.isActive
                    ? {
                        scale: badgeGlow.isActive ? [1.14, 1.22, 1.14] : 1.08,
                        filter:
                          'drop-shadow(0 0 16px rgba(57,143,255,0.95)) drop-shadow(0 0 6px rgba(255,255,255,0.45))',
                      }
                    : {
                        scale: 1,
                        filter: 'drop-shadow(0 0 10px rgba(37,137,255,0.6))',
                      }
                }
                transition={
                  badgeGlow.isActive
                    ? { duration: 1.4, repeat: Infinity, ease: 'easeInOut' }
                    : { duration: 0.26, ease: [0.16, 1, 0.3, 1] }
                }
                className="relative inline-flex items-center justify-center shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#398FFF] rounded-full touch-manipulation"
              >
                <VerifiedBadge className="w-[22px] h-[22px] sm:w-6 sm:h-6" />
              </motion.span>
            )}
          </div>
        </motion.section>

        {/* Primary Contact Actions */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="w-full mt-7 space-y-3"
          aria-label="Primary Contact Actions"
        >
          <div className="grid grid-cols-2 gap-3 w-full">
            <a
              href={telUrl}
              className="glass-card-btn group h-[58px] px-4 rounded-2xl flex items-center justify-center gap-3 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              <span className="glass-icon-box w-9 h-9 rounded-xl flex items-center justify-center text-[#7CC4FF] shrink-0">
                <Phone className="w-[18px] h-[18px]" strokeWidth={2.1} />
              </span>
              <span className="text-[15px] font-semibold tracking-[0.01em] whitespace-nowrap">
                Call
              </span>
            </a>

            <a
              href={mailtoUrl}
              onClick={handleEmailClick}
              title={PROFILE.contact.email}
              className="glass-card-btn group h-[58px] px-4 rounded-2xl flex items-center justify-center gap-3 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              <span className="glass-icon-box w-9 h-9 rounded-xl flex items-center justify-center text-[#7CC4FF] shrink-0">
                <Mail className="w-[18px] h-[18px]" strokeWidth={2.1} />
              </span>
              <span className="text-[15px] font-semibold tracking-[0.01em] whitespace-nowrap">
                Email
              </span>
            </a>
          </div>

          <button
            type="button"
            onClick={handleSaveContact}
            className="glass-primary-btn group w-full h-[58px] px-5 rounded-2xl flex items-center justify-center gap-3 text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          >
            <span className="glass-icon-box w-9 h-9 rounded-xl flex items-center justify-center text-white shrink-0">
              <UserPlus className="w-[18px] h-[18px]" strokeWidth={2.2} />
            </span>
            <span className="text-[15px] font-bold tracking-[0.02em] whitespace-nowrap">
              Save Contact
            </span>
          </button>
        </motion.section>

        {/* Social Media Links */}
        <motion.nav
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="w-full mt-5 space-y-3"
          aria-label="Social Media Links"
        >
          {PROFILE.socials.map((item) => {
            const { href, openInNewTab } = getSocialLaunchTarget(
              item.id,
              item.value,
              isAndroid,
            );
            return (
              <a
                key={item.id}
                href={href || `#${item.id}`}
                target={href && openInNewTab ? '_blank' : undefined}
                rel={href && openInNewTab ? 'noopener noreferrer' : undefined}
                onClick={(e) => handleSocialClick(e, item)}
                className="glass-card-btn group w-full h-[62px] px-3.5 rounded-2xl flex items-center justify-between gap-3 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="glass-icon-box w-10 h-10 rounded-xl flex items-center justify-center text-[#7CC4FF] group-hover:text-white shrink-0">
                    <SocialIcon id={item.id} className="w-[20px] h-[20px]" />
                  </span>
                  <span className="text-[15px] font-semibold tracking-[0.01em] text-white truncate">
                    {item.label}
                  </span>
                </div>
                <span className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 group-hover:text-[#7CC4FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 shrink-0">
                  <ArrowUpRight className="w-[18px] h-[18px]" strokeWidth={2} />
                </span>
              </a>
            );
          })}
        </motion.nav>

        {/* Footer */}
        <footer className="mt-12 sm:mt-14 pb-2 flex flex-col items-center text-center">
          <p className="text-[11px] sm:text-[11.5px] font-semibold tracking-[0.2em] text-white uppercase leading-relaxed">
            {PROFILE.footerTagline}
          </p>
          <p className="mt-2 text-[10px] sm:text-[10.5px] font-medium tracking-[0.24em] text-[#AAB7C9] uppercase leading-relaxed">
            {PROFILE.footerName}
          </p>
        </footer>
      </main>

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-[#0E1E3B]/95 border border-[#38BDF8]/40 shadow-[0_12px_30px_rgba(0,0,0,0.6),0_0_20px_rgba(37,137,255,0.3)] backdrop-blur-md flex items-center gap-2 text-xs font-semibold text-white whitespace-nowrap"
        >
          <CircleCheck className="w-4 h-4 text-[#38BDF8] shrink-0" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
