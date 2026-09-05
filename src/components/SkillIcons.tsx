import React from 'react';

interface IconProps {
  className?: string;
  size?: number;
}

export const HtmlIcon: React.FC<IconProps> = ({ className = '', size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M4.136 3.003L5.618 19.6L12 21.368L18.382 19.6L19.864 3.003H4.136Z" fill="#E34F26" />
    <path d="M12 4.675V19.845L16.891 18.491L18.064 5.348L12 4.675Z" fill="#EF652A" />
    <path d="M7.788 7.37H16.212L15.943 10.37H10.973L11.198 12.87H15.719L15.225 18.414L12 19.309L8.775 18.414L8.55 15.89H10.523L10.658 16.945L12 17.309L13.342 16.945L13.521 14.89H8.46L7.788 7.37Z" fill="white" />
  </svg>
);

export const CssIcon: React.FC<IconProps> = ({ className = '', size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M4.136 3.003L5.618 19.6L12 21.368L18.382 19.6L19.864 3.003H4.136Z" fill="#1572B6" />
    <path d="M12 4.675V19.845L16.891 18.491L18.064 5.348L12 4.675Z" fill="#33A9DC" />
    <path d="M7.788 7.37H16.212L15.943 10.37H10.973L11.198 12.87H15.719L15.225 18.414L12 19.309L8.775 18.414L8.55 15.89H10.523L10.658 16.945L12 17.309L13.342 16.945L13.521 14.89H8.46L7.788 7.37Z" fill="white" />
  </svg>
);

export const JsIcon: React.FC<IconProps> = ({ className = '', size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <rect width="24" height="24" rx="4" fill="#F7DF1E" />
    <path d="M7.5 18.5V14.5H9.5V18.5C9.5 20 8.5 20.5 7 20.5C5.8 20.5 5 19.8 4.6 18.8L6.4 17.8C6.6 18.3 6.9 18.7 7.5 18.7C8 18.7 8.3 18.5 8.3 18V18.5H7.5ZM14.2 20.5C12.4 20.5 11.2 19.6 10.7 18.4L12.5 17.4C12.8 18.1 13.4 18.6 14.2 18.6C14.9 18.6 15.4 18.2 15.4 17.7C15.4 17.1 14.9 16.8 13.9 16.4L13.3 16.1C11.7 15.4 10.9 14.5 10.9 13.1C10.9 11.4 12.3 10.2 14.1 10.2C15.5 10.2 16.5 10.8 17.2 11.9L15.6 13C15.2 12.4 14.7 12.1 14.1 12.1C13.5 12.1 13.1 12.5 13.1 12.9C13.1 13.4 13.5 13.7 14.3 14L14.9 14.3C16.8 15.1 17.6 16 17.6 17.4C17.6 19.3 16.1 20.5 14.2 20.5Z" fill="#000000" />
  </svg>
);

export const ReactIcon: React.FC<IconProps> = ({ className = '', size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(0 12 12)" />
    <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(60 12 12)" />
    <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(120 12 12)" />
    <circle cx="12" cy="12" r="1.8" fill="#61DAFB" />
  </svg>
);

export const NodeIcon: React.FC<IconProps> = ({ className = '', size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z" stroke="#5FA04E" strokeWidth="1.8" fill="#5FA04E" fillOpacity="0.15" />
    <path d="M8.5 15.5V11C8.5 9.8 9.5 9 10.8 9H13.2C14.5 9 15.5 9.8 15.5 11V15.5M12 9V15.5" stroke="#5FA04E" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

export const PythonIcon: React.FC<IconProps> = ({ className = '', size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M11.9 2C8.5 2 8.7 3.5 8.7 3.5L8.7 5.1H12.1V5.6H5.4C5.4 5.6 2 5.2 2 9.4C2 13.6 5 13.4 5 13.4H6.7V11.8C6.7 9.8 8.4 9.8 8.4 9.8H11.8C13.5 9.8 13.5 8.2 13.5 8.2V3.6C13.5 3.6 13.7 2 11.9 2ZM10.5 3.1C11 3.1 11.3 3.5 11.3 3.9C11.3 4.4 11 4.7 10.5 4.7C10.1 4.7 9.7 4.4 9.7 3.9C9.7 3.5 10.1 3.1 10.5 3.1Z" fill="#387EB8" />
    <path d="M12.1 22C15.5 22 15.3 20.5 15.3 20.5L15.3 18.9H11.9V18.4H18.6C18.6 18.4 22 18.8 22 14.6C22 10.4 19 10.6 19 10.6H17.3V12.2C17.3 14.2 15.6 14.2 15.6 14.2H12.2C10.5 14.2 10.5 15.8 10.5 15.8V20.4C10.5 20.4 10.3 22 12.1 22ZM13.5 20.9C13 20.9 12.7 20.5 12.7 20.1C12.7 19.6 13 19.3 13.5 19.3C13.9 19.3 14.3 19.6 14.3 20.1C14.3 20.5 13.9 20.9 13.5 20.9Z" fill="#FFE052" />
  </svg>
);

export const CppIcon: React.FC<IconProps> = ({ className = '', size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z" fill="#00599C" />
    <path d="M11 9.5C9.6 9.5 8.5 10.6 8.5 12C8.5 13.4 9.6 14.5 11 14.5C11.8 14.5 12.4 14.2 12.8 13.6L14 14.5C13.3 15.4 12.2 16 11 16C8.8 16 7 14.2 7 12C7 9.8 8.8 8 11 8C12.2 8 13.3 8.6 14 9.5L12.8 10.4C12.4 9.8 11.8 9.5 11 9.5Z" fill="white" />
    <path d="M15.5 11.2V12.8M14.7 12H16.3M18.5 11.2V12.8M17.7 12H19.3" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

export const JavaIcon: React.FC<IconProps> = ({ className = '', size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M7 16C7 16 9.5 16.8 14 16.8C18.5 16.8 20 16 20 16C20 16 18.5 17.5 14 17.5C9.5 17.5 7 16 7 16Z" fill="#5382A1" />
    <path d="M5.5 18.5C5.5 18.5 8.5 19.8 14 19.8C19.5 19.8 21.5 18.5 21.5 18.5C21.5 18.5 19.5 20.5 14 20.5C8.5 20.5 5.5 18.5 5.5 18.5Z" fill="#5382A1" />
    <path d="M10 13C10 13 11 12 12.5 12C14.5 12 16 13.5 16 13.5C16 13.5 14.5 14.2 12.5 14.2C10.5 14.2 10 13 10 13Z" fill="#E76F00" />
    <path d="M12.5 4C11.5 6 13 7.5 12.5 9.5C12 11 10.5 11.5 10.5 11.5C10.5 11.5 11.5 11 12 9.5C12.5 8 11.5 6.5 12.5 4Z" fill="#E76F00" />
    <path d="M15 6C14 7.5 15.5 9 14.5 11C14.5 11 15 10.5 15.5 9.5C16 8 15.5 7 15 6Z" fill="#E76F00" />
  </svg>
);

export const MongoIcon: React.FC<IconProps> = ({ className = '', size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M12 2C12 2 7 6.5 7 12.5C7 16.5 9.5 19.5 11.5 21.5L12 22L12.5 21.5C14.5 19.5 17 16.5 17 12.5C17 6.5 12 2 12 2Z" fill="#47A248" />
    <path d="M12 3V21C11.5 20.5 9.5 18 9.5 14.5C9.5 10.5 11.5 6 12 3Z" fill="#499D4A" />
    <path d="M12 21.5C11.8 21.8 11.6 22 11.6 22C11.8 22.4 12.2 22.4 12.4 22C12.4 22 12.2 21.8 12 21.5Z" fill="#3FA037" />
  </svg>
);

export const MysqlIcon: React.FC<IconProps> = ({ className = '', size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M18.8 8.8C18.4 7.2 16.9 6.2 15.2 6.5C13.5 6.8 12.3 8.3 12.4 10C12.4 10.5 12.6 11 12.9 11.5C11.8 10.4 10.2 9.8 8.6 10C6.2 10.4 4.5 12.6 4.7 15.1C4.8 16.8 5.7 18.2 7.2 19C5.4 18.3 4.2 16.6 4.1 14.8C3.9 12.3 5.7 9.8 8.2 9.4C10 9.1 11.8 9.8 13 11C13.5 9.2 14.8 7.8 16.6 7.4C18.4 7 20.2 8 20.8 9.8L18.8 8.8Z" fill="#00758F" />
    <path d="M14.5 14C14.5 14 13.5 16 12 16C10.5 16 9.8 14.8 9.8 14.8C9.8 14.8 10.5 16.8 12 16.8C13.5 16.8 14.5 14 14.5 14Z" fill="#F29111" />
  </svg>
);

export const GitGithubIcon: React.FC<IconProps> = ({ className = '', size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 36 24" fill="none" className={className}>
    {/* Git branch logo on left */}
    <g transform="translate(0, 2)">
      <path d="M10 2L18 10L10 18L2 10L10 2Z" fill="#F05032" />
      <circle cx="7" cy="13" r="1.5" fill="white" />
      <circle cx="13" cy="7" r="1.5" fill="white" />
      <circle cx="13" cy="13" r="1.5" fill="white" />
      <path d="M7 13H11.5C12.3 13 13 12.3 13 11.5V7" stroke="white" strokeWidth="1.2" />
    </g>
    {/* GitHub Octocat on right */}
    <g transform="translate(18, 2)">
      <path d="M8 2C4.1 2 1 5.1 1 9C1 12.1 3 14.8 5.9 15.8C6.3 15.8 6.4 15.6 6.4 15.4V14.1C4.4 14.5 4 13.1 4 13.1C3.7 12.3 3.2 12.1 3.2 12.1C2.6 11.6 3.2 11.6 3.2 11.6C3.9 11.6 4.3 12.3 4.3 12.3C4.9 13.3 5.9 13 6.3 12.8C6.4 12.3 6.6 12 6.8 11.8C5.2 11.6 3.5 11 3.5 8.2C3.5 7.4 3.8 6.7 4.3 6.2C4.2 6 4 5.2 4.4 4.2C4.4 4.2 5 4 6.4 5C7 4.8 7.6 4.7 8.2 4.7C8.8 4.7 9.4 4.8 10 5C11.4 4 12 4.2 12 4.2C12.4 5.2 12.2 6 12.1 6.2C12.6 6.7 12.9 7.4 12.9 8.2C12.9 11 11.2 11.6 9.6 11.8C9.9 12.1 10.1 12.6 10.1 13.3V15.4C10.1 15.6 10.2 15.9 10.6 15.8C13.5 14.8 15.5 12.1 15.5 9C15.5 5.1 12.1 2 8 2Z" fill="white" />
    </g>
  </svg>
);

export const FigmaIcon: React.FC<IconProps> = ({ className = '', size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M8 12C5.79 12 4 10.21 4 8C4 5.79 5.79 4 8 4H12V12H8Z" fill="#F24E1E" />
    <path d="M12 4H16C18.21 4 20 5.79 20 8C20 10.21 18.21 12 16 12H12V4Z" fill="#FF7262" />
    <path d="M12 12H16C18.21 12 20 13.79 20 16C20 18.21 18.21 20 16 20C13.79 20 12 18.21 12 16V12Z" fill="#1ABCFE" />
    <path d="M8 20C5.79 20 4 18.21 4 16C4 13.79 5.79 12 8 12H12V16C12 18.21 10.21 20 8 20Z" fill="#0ACF83" />
    <circle cx="16" cy="12" r="4" fill="#A259FF" />
  </svg>
);

export const FreelanceIcon: React.FC<IconProps> = ({ className = '', size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <rect x="3" y="6.5" width="18" height="14" rx="3" stroke="#38BDF8" strokeWidth="1.8" fill="#0369A1" fillOpacity="0.2" />
    <path d="M8 6.5V5C8 3.89543 8.89543 3 10 3H14C15.1046 3 16 3.89543 16 5V6.5" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M3 12.5C7.5 15 16.5 15 21 12.5" stroke="#38BDF8" strokeWidth="1.4" strokeLinecap="round" />
    <circle cx="12" cy="13" r="1.5" fill="#38BDF8" />
  </svg>
);

