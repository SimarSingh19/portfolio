export default function SocialIcon({ name }) {
  const commonProps = { viewBox: "0 0 24 24", "aria-hidden": "true" };

  switch (name) {
    case "instagram":
      return (
        <svg {...commonProps}>
          <rect x="3.5" y="3.5" width="17" height="17" rx="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="3.8" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="17.3" cy="6.7" r="1" fill="currentColor" />
        </svg>
      );
    case "linkedin":
      return (
        <svg {...commonProps}>
          <rect x="3.5" y="3.5" width="17" height="17" rx="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8 10.2v5.2M8 8.3v.1M11.2 15.4v-3.2c0-1.1.8-2 1.9-2s1.9.9 1.9 2v3.2M11.2 10.2v5.2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "naukri":
      return (
        <svg {...commonProps}>
          <path d="M5 18V6h3.2l7.6 7.5V6H19v12h-3.2L8.2 10.5V18H5Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );
    case "indeed":
      return (
        <svg {...commonProps}>
          <path d="M7 7.2h10M7 10.5h10M7 13.8h6.5M7 17h4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M17.5 13.8v3.4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "email":
    default:
      return (
        <svg {...commonProps}>
          <rect x="3.5" y="5" width="17" height="14" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M4.4 7l7.6 6 7.6-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}
