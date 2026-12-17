import type { ReactNode, SVGProps } from 'react'
import type { IconName } from '../../content/types'

type IconProps = {
  name: IconName
  size?: number
  className?: string
} & Omit<SVGProps<SVGSVGElement>, 'name' | 'children'>

const strokeProps = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const

const paths: Record<IconName, ReactNode> = {
  tooth: (
    <path
      {...strokeProps}
      d="M8.2 3.2C6 3.2 4.4 4.9 4.4 7.3c0 1.6.6 3 1.1 4.5.5 1.6.6 3.2 1 4.7.3 1.2.7 2.1 1.5 2.1.9 0 1.2-1.2 1.5-2.7.2-1.2.5-2.3 1.5-2.3s1.3 1.1 1.5 2.3c.3 1.5.6 2.7 1.5 2.7.8 0 1.2-.9 1.5-2.1.4-1.5.5-3.1 1-4.7.5-1.5 1.1-2.9 1.1-4.5 0-2.4-1.6-4.1-3.8-4.1-1.3 0-2.2.6-3.1 1-.8.4-1.6.4-2.4 0-.9-.4-1.8-1-3.1-1Z"
    />
  ),
  toothSolid: (
    <path
      fill="currentColor"
      d="M8.2 2.6c-2.7 0-4.6 2-4.6 4.9 0 1.8.6 3.3 1.2 4.9.5 1.5.6 3.2 1 4.8.3 1.4.8 2.4 1.9 2.4 1.2 0 1.6-1.3 1.9-3 .2-1.3.4-2.4 1.2-2.4s1 1.1 1.2 2.4c.3 1.7.7 3 1.9 3 1.1 0 1.6-1 1.9-2.4.4-1.6.5-3.3 1-4.8.6-1.6 1.2-3.1 1.2-4.9 0-2.9-1.9-4.9-4.6-4.9-1.5 0-2.5.7-3.5 1.2-.9.4-1.7.4-2.6 0-1-.5-2-1.2-3.5-1.2Z"
    />
  ),
  calendar: (
    <>
      <rect {...strokeProps} x="3" y="5" width="18" height="16" rx="3" />
      <path {...strokeProps} d="M8 3v4M16 3v4M3 10h18" />
    </>
  ),
  phone: (
    <path
      {...strokeProps}
      d="M6.6 3.5c.6 0 1.1.4 1.3 1l.8 2.1c.2.5 0 1.1-.4 1.4l-1.1.9a12 12 0 0 0 5.9 5.9l.9-1.1c.3-.4.9-.6 1.4-.4l2.1.8c.6.2 1 .7 1 1.3v2.2c0 1.2-1 2.1-2.2 2-8.2-.6-14.7-7.1-15.3-15.3C1.9 4.5 2.8 3.5 4 3.5h2.6Z"
    />
  ),
  arrow: <path {...strokeProps} d="M4 12h15M13 6l6 6-6 6" />,
  arrowUp: <path {...strokeProps} d="M12 20V4M5 11l7-7 7 7" />,
  star: (
    <path
      {...strokeProps}
      d="m12 3.5 2.6 5.4 5.9.8-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.2 5.9-.8L12 3.5Z"
    />
  ),
  starSolid: (
    <path
      fill="currentColor"
      d="m12 2.6 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9L12 2.6Z"
    />
  ),
  users: (
    <>
      <circle {...strokeProps} cx="9" cy="8" r="3.5" />
      <path {...strokeProps} d="M2.5 20a6.5 6.5 0 0 1 13 0M16 5.2a3.5 3.5 0 0 1 0 6.6M17.5 14.2A6.5 6.5 0 0 1 21.5 20" />
    </>
  ),
  shield: (
    <>
      <path {...strokeProps} d="M12 3l7 2.8v5.4c0 4.3-2.9 7.6-7 9.3-4.1-1.7-7-5-7-9.3V5.8L12 3Z" />
      <path {...strokeProps} d="m9 12 2 2 4-4" />
    </>
  ),
  sparkles: (
    <>
      <path {...strokeProps} d="M11 4l1.6 4.4L17 10l-4.4 1.6L11 16l-1.6-4.4L5 10l4.4-1.6L11 4Z" />
      <path {...strokeProps} d="M18 14l.8 2.2L21 17l-2.2.8L18 20l-.8-2.2L15 17l2.2-.8L18 14Z" />
    </>
  ),
  check: <path {...strokeProps} d="m4.5 12.5 4.5 4.5 10-10" />,
  quote: (
    <path
      fill="currentColor"
      d="M7.6 6.2c-2 0-3.6 1.6-3.6 3.6v5.7h5.8V9.8H6.6c0-1.2.7-1.9 1.9-2.1l-.9-1.5Zm9 0c-2 0-3.6 1.6-3.6 3.6v5.7h5.8V9.8h-3.2c0-1.2.7-1.9 1.9-2.1l-.9-1.5Z"
    />
  ),
  plus: <path {...strokeProps} d="M12 5v14M5 12h14" />,
  minus: <path {...strokeProps} d="M5 12h14" />,
  menu: <path {...strokeProps} d="M4 7h16M4 12h16M4 17h16" />,
  close: <path {...strokeProps} d="M6 6l12 12M18 6 6 18" />,
  globe: (
    <>
      <circle {...strokeProps} cx="12" cy="12" r="9" />
      <path {...strokeProps} d="M3 12h18M12 3c2.5 2.4 3.8 5.5 3.8 9S14.5 18.6 12 21c-2.5-2.4-3.8-5.5-3.8-9S9.5 5.4 12 3Z" />
    </>
  ),
  pin: (
    <>
      <path {...strokeProps} d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z" />
      <circle {...strokeProps} cx="12" cy="10" r="2.6" />
    </>
  ),
  mail: (
    <>
      <rect {...strokeProps} x="3" y="5" width="18" height="14" rx="3" />
      <path {...strokeProps} d="m4 7 8 6 8-6" />
    </>
  ),
  clock: (
    <>
      <circle {...strokeProps} cx="12" cy="12" r="9" />
      <path {...strokeProps} d="M12 7v5.2l3.4 2" />
    </>
  ),
  car: (
    <>
      <path {...strokeProps} d="M4 16v-3.2L6.2 7h11.6L20 12.8V16" />
      <path {...strokeProps} d="M3 16h18M6 16v2M18 16v2M7 12h10" />
      <circle {...strokeProps} cx="7.5" cy="17.5" r="1.5" />
      <circle {...strokeProps} cx="16.5" cy="17.5" r="1.5" />
    </>
  ),
  facebook: (
    <path
      fill="currentColor"
      d="M14.5 21v-7h2.4l.5-3h-2.9V9.2c0-.9.3-1.4 1.5-1.4H18V5.1c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H9.2v3H11.6v7h2.9Z"
    />
  ),
  instagram: (
    <>
      <rect {...strokeProps} x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle {...strokeProps} cx="12" cy="12" r="4" />
      <circle fill="currentColor" cx="17.2" cy="6.9" r="1.1" />
    </>
  ),
  youtube: (
    <>
      <rect {...strokeProps} x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path {...strokeProps} d="m10.5 9.5 5 2.5-5 2.5v-5Z" />
    </>
  ),
  x: (
    <path
      fill="currentColor"
      d="M4.5 3.5h3.2l4.2 5.6 4.6-5.6h2.9l-6.2 7.5 6.6 9h-3.2l-4.6-6.1-5 6.1H4.1l6.6-8.1L4.5 3.5Zm2.6 1.8 9.6 13h1.6L8.7 5.3H7.1Z"
    />
  ),
  chevronLeft: <path {...strokeProps} d="m14.5 5-7 7 7 7" />,
  chevronRight: <path {...strokeProps} d="m9.5 5 7 7-7 7" />,
  play: <path fill="currentColor" d="M8.5 5.5v13l10-6.5-10-6.5Z" />,
  smile: (
    <>
      <circle {...strokeProps} cx="12" cy="12" r="9" />
      <path {...strokeProps} d="M8.3 14.2a4.6 4.6 0 0 0 7.4 0M9 9.5h.01M15 9.5h.01" />
    </>
  ),
  heart: (
    <path
      {...strokeProps}
      d="M12 20.3S3.8 15.6 3.8 9.7A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 8.2 2.7c0 5.9-8.2 10.6-8.2 10.6Z"
    />
  ),
  scan: (
    <path {...strokeProps} d="M4 8.5V6a2 2 0 0 1 2-2h2.5M15.5 4H18a2 2 0 0 1 2 2v2.5M20 15.5V18a2 2 0 0 1-2 2h-2.5M8.5 20H6a2 2 0 0 1-2-2v-2.5" />
  ),
  chat: (
    <>
      <path {...strokeProps} d="M20 11.5a7 7 0 0 1-7 7h-3l-4.5 3v-4.6A7 7 0 0 1 11 4.5h2a7 7 0 0 1 7 7Z" />
      <path {...strokeProps} d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" />
    </>
  ),
  award: (
    <>
      <circle {...strokeProps} cx="12" cy="9" r="5" />
      <path {...strokeProps} d="m9 13.4-1 7.1 4-2.2 4 2.2-1-7.1" />
    </>
  ),
  home: <path {...strokeProps} d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1v-9.5Z" />,
}

export function Icon({ name, size = 20, className, ...rest }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      data-icon={name}
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {paths[name]}
    </svg>
  )
}
