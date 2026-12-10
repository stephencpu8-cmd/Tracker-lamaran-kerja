import React from 'react';
import { ApplicationStatus } from '../../types/application';

interface IconProps {
  className?: string;
  size?: number;
}

export const JalurSquircleLogo: React.FC<{ size?: number; className?: string }> = ({
  size = 40,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 44 44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="jalurSqGrad" x1="6" y1="2" x2="38" y2="42" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#3249FF" />
        <stop offset="100%" stopColor="#1B2CC8" />
      </linearGradient>
      <linearGradient id="jalurSpec" x1="22" y1="0" x2="22" y2="20" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
      </linearGradient>
    </defs>
    {/* Apple-style continuous squircle */}
    <path
      d="M22 1.5C34.8 1.5 42.5 9.2 42.5 22C42.5 34.8 34.8 42.5 22 42.5C9.2 42.5 1.5 34.8 1.5 22C1.5 9.2 9.2 1.5 22 1.5Z"
      fill="url(#jalurSqGrad)"
    />
    {/* Subtle top specular edge */}
    <path
      d="M22 2C34.3 2 42 9.7 42 22C42 10.7 34.3 3.2 22 3.2C9.7 3.2 2 10.7 2 22C2 9.7 9.7 2 22 2Z"
      fill="url(#jalurSpec)"
    />
    {/* Boarding pass inner frame with side notch */}
    <path
      d="M12.5 15.2C12.5 13.7088 13.7088 12.5 15.2 12.5H28.8C30.2912 12.5 31.5 13.7088 31.5 15.2V19.1C30.1193 19.1 29 20.2193 29 21.6C29 22.9807 30.1193 24.1 31.5 24.1V28.8C31.5 30.2912 30.2912 31.5 28.8 31.5H15.2C13.7088 31.5 12.5 30.2912 12.5 28.8V24.1C13.8807 24.1 15 22.9807 15 21.6C15 20.2193 13.8807 19.1 12.5 19.1V15.2Z"
      fill="#FFFFFF"
      fillOpacity="0.14"
      stroke="#FFFFFF"
      strokeOpacity="0.28"
      strokeWidth="1.2"
    />
    {/* Signature Sinyal yellow route check */}
    <path
      d="M16.8 22.2L20.3 25.7L27.6 18.2"
      stroke="#FFCF33"
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const IosShareTrayIcon: React.FC<IconProps> = ({ size = 18, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M5 13.5V17.5C5 19.1569 6.34315 20.5 8 20.5H16C17.6569 20.5 19 19.1569 19 17.5V13.5"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12 14.5V4M12 4L8.25 7.75M12 4L15.75 7.75"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const IosSearchLoupeIcon: React.FC<IconProps> = ({ size = 18, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="10.8" cy="10.8" r="6.3" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1.9" />
    <path d="M15.6 15.6L19.8 19.8" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
  </svg>
);

export const IosCalendarBadgeIcon: React.FC<IconProps> = ({ size = 18, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <rect x="3.5" y="4.8" width="17" height="15.7" rx="4" fill="currentColor" fillOpacity="0.09" stroke="currentColor" strokeWidth="1.8" />
    <path d="M3.5 9.5H20.5" stroke="currentColor" strokeWidth="1.8" />
    <path d="M8 3.2V6.2M16 3.2V6.2" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    <circle cx="8.5" cy="14" r="1.1" fill="currentColor" />
    <circle cx="12" cy="14" r="1.1" fill="currentColor" />
    <circle cx="15.5" cy="14" r="1.1" fill="currentColor" />
  </svg>
);

export const IosLinkCapsuleIcon: React.FC<IconProps> = ({ size = 18, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M10.2 13.8L13.8 10.2"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
    />
    <path
      d="M14.2 15.5L16.3 13.4C18.1 11.6 18.1 8.7 16.3 6.9C14.5 5.1 11.6 5.1 9.8 6.9L7.7 9"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
    />
    <path
      d="M9.8 8.5L7.7 10.6C5.9 12.4 5.9 15.3 7.7 17.1C9.5 18.9 12.4 18.9 14.2 17.1L16.3 15"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
    />
  </svg>
);

export const IosChevronBackIcon: React.FC<IconProps> = ({ size = 18, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M14.8 5.5L8.3 12L14.8 18.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IosChevronRightIcon: React.FC<IconProps> = ({ size = 16, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M9.5 6L15.5 12L9.5 18" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IosChevronDownIcon: React.FC<IconProps> = ({ size = 16, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M6.5 9.5L12 15L17.5 9.5" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IosPlusIcon: React.FC<IconProps> = ({ size = 18, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" />
  </svg>
);

export const IosCheckIcon: React.FC<IconProps> = ({ size = 18, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M5.5 12.5L9.8 16.8L18.5 7.5" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IosMoveArrowsIcon: React.FC<IconProps> = ({ size = 16, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <rect x="3" y="4" width="18" height="16" rx="4.5" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1.75" />
    <path d="M8 9.5H16M16 9.5L13.5 7M16 9.5L13.5 12" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M16 14.5H8M8 14.5L10.5 12M8 14.5L10.5 17" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IosFlagUrgentIcon: React.FC<IconProps> = ({ size = 18, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M6 20V4.5" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
    <path
      d="M6 5.2H16.6C17.4 5.2 17.8 6.1 17.3 6.7L15.1 9.5L17.3 12.3C17.8 12.9 17.4 13.8 16.6 13.8H6V5.2Z"
      fill="currentColor"
      fillOpacity="0.2"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinejoin="round"
    />
  </svg>
);

export const IosPasskeyIcon: React.FC<IconProps> = ({ size = 22, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M4.5 8.5V6.5C4.5 5.39543 5.39543 4.5 6.5 4.5H8.5M15.5 4.5H17.5C18.6046 4.5 19.5 5.39543 19.5 6.5V8.5M19.5 15.5V17.5C19.5 18.6046 18.6046 19.5 17.5 19.5H15.5M8.5 19.5H6.5C5.39543 19.5 4.5 18.6046 4.5 17.5V15.5"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
    />
    <circle cx="9.2" cy="10.2" r="1" fill="currentColor" />
    <circle cx="14.8" cy="10.2" r="1" fill="currentColor" />
    <path d="M9.4 14.5C10.1 15.4 11 15.8 12 15.8C13 15.8 13.9 15.4 14.6 14.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const IosCloudSyncIcon: React.FC<IconProps> = ({ size = 20, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M7.5 18.5H17C19.2091 18.5 21 16.7091 21 14.5C21 12.4878 19.5145 10.8226 17.5812 10.5426C17.0785 7.6746 14.5761 5.5 11.55 5.5C8.15345 5.5 5.4 8.25345 5.4 11.65C5.4 11.8384 5.40846 12.0249 5.42502 12.2089C3.9977 12.6915 3 14.0398 3 15.6C3 17.2016 4.29837 18.5 5.9 18.5H7.5Z"
      fill="currentColor"
      fillOpacity="0.14"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path d="M9.8 13.5L11.5 15.2L15.2 11.4" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IosTicketPassIcon: React.FC<IconProps> = ({ size = 20, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M4 8.5C4 7.11929 5.11929 6 6.5 6H17.5C18.8807 6 20 7.11929 20 8.5V10.2C18.8954 10.2 18 11.0954 18 12.2C18 13.3046 18.8954 14.2 20 14.2V15.5C20 16.8807 18.8807 18 17.5 18H6.5C5.11929 18 4 16.8807 4 15.5V14.2C5.10457 14.2 6 13.3046 6 12.2C6 11.0954 5.10457 10.2 4 10.2V8.5Z"
      fill="currentColor"
      fillOpacity="0.12"
      stroke="currentColor"
      strokeWidth="1.8"
    />
    <path d="M9.5 12H14.5" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" />
  </svg>
);

export const IosExternalArrowIcon: React.FC<IconProps> = ({ size = 16, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M7 17L17 7M17 7H9.5M17 7V14.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IosSignOutIcon: React.FC<IconProps> = ({ size = 16, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M10 17L15 12L10 7" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M15 12H4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    <path d="M14 4H17.5C18.8807 4 20 5.11929 20 6.5V17.5C20 18.8807 18.8807 20 17.5 20H14" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
  </svg>
);

export const StageSymbol: React.FC<{ status: ApplicationStatus; size?: number; className?: string }> = ({
  status,
  size = 16,
  className = '',
}) => {
  switch (status) {
    case 'Terkirim':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M20.5 4.5L3.5 11.2L10.2 13.8L12.8 20.5L20.5 4.5Z"
            fill="currentColor"
            fillOpacity="0.16"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path d="M10.2 13.8L20.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'Screening':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="7.8" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.85" />
          <circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="1.85" />
          <path d="M12 4.2V6.5M12 17.5V19.8M4.2 12H6.5M17.5 12H19.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'Wawancara':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3.5" y="6.5" width="12.5" height="11" rx="3" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.85" />
          <path
            d="M16 10.2L20.3 7.7C20.9 7.35 21.5 7.78 21.5 8.48V15.52C21.5 16.22 20.9 16.65 20.3 16.3L16 13.8"
            stroke="currentColor"
            strokeWidth="1.85"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'Penawaran':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M6.5 4.5H14.5L18.5 8.5V18.5C18.5 19.3284 17.8284 20 17 20H6.5C5.67157 20 5 19.3284 5 18.5V6C5 5.17157 5.67157 4.5 6.5 4.5Z"
            fill="currentColor"
            fillOpacity="0.14"
            stroke="currentColor"
            strokeWidth="1.85"
            strokeLinejoin="round"
          />
          <path d="M8.5 12.2H15M8.5 15.5H12.5" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" />
        </svg>
      );
    case 'Diterima':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="8.2" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.85" />
          <path d="M8.5 12.3L11 14.8L15.8 9.6" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'Ditolak':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="8.2" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.85" />
          <path d="M9.2 9.2L14.8 14.8M14.8 9.2L9.2 14.8" stroke="currentColor" strokeWidth="1.95" strokeLinecap="round" />
        </svg>
      );
  }
};

export const GoogleColorMark: React.FC<{ size?: number }> = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
    />
    <path
      fill="#34A853"
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
    />
    <path
      fill="#FBBC05"
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
    />
    <path
      fill="#EA4335"
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
    />
  </svg>
);

const MONOGRAM_TONES = [
  { bg: 'bg-[#E6F4EE]', text: 'text-[#166D4A]' },
  { bg: 'bg-[#EAEDFF]', text: 'text-[#2338E8]' },
  { bg: 'bg-[#F3ECFC]', text: 'text-[#6E35B8]' },
  { bg: 'bg-[#FFF3DB]', text: 'text-[#9A6500]' },
  { bg: 'bg-[#FCEAE8]', text: 'text-[#B53724]' },
];

export const CompanyMonogram: React.FC<{ company: string; size?: 'sm' | 'md' }> = ({
  company,
  size = 'md',
}) => {
  const clean = company.trim() || 'J';
  const charCode = clean.charCodeAt(0) + (clean.charCodeAt(1) || 0);
  const tone = MONOGRAM_TONES[charCode % MONOGRAM_TONES.length];
  const letter = clean[0].toUpperCase();
  const boxSize = size === 'sm' ? 'w-9 h-9 text-sm rounded-[11px]' : 'w-11 h-11 text-base rounded-[14px]';

  return (
    <div
      className={`${boxSize} ${tone.bg} ${tone.text} font-heading font-extrabold flex items-center justify-center shrink-0 select-none border border-black/5`}
      aria-hidden="true"
    >
      {letter}
    </div>
  );
};
