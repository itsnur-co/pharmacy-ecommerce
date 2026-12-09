// Icon system: Lucide (lucide.dev) path data on one 24px grid, drawn at a
// bolder 2.3-2.8 stroke weight so icons stay strong at small sizes.
// Brand/store glyphs (Facebook, YouTube, LinkedIn, Apple, Play) and the taka
// sign stay custom: Lucide does not ship brand icons.
const S = ({ size = 20, children, sw = 2.5 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
)
const F = ({ size = 20, children }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{children}</svg>
)

export const HeartIcon = ({ size = 20, filled = false }) => filled ? (
  <F size={size}><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" /></F>
) : (
  <S size={size} sw={2.4}><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" /></S>
)
export const StarIcon = ({ size = 14 }) => (
  <F size={size}><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" /></F>
)
export const XIcon = ({ size = 18 }) => (
  <S size={size} sw={2.8}><path d="M18 6 6 18" /> <path d="m6 6 12 12" /></S>
)
export const CheckIcon = ({ size = 30 }) => (
  <S size={size} sw={3}><path d="M20 6 9 17l-5-5" /></S>
)
export const ZapIcon = ({ size = 19 }) => (
  <F size={size}><path d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z" /></F>
)
export const ShieldIcon = ({ size = 20 }) => (
  <S size={size} sw={2.4}><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /> <path d="m9 12 2 2 4-4" /></S>
)
export const PillIcon = ({ size = 22 }) => (
  <S size={size} sw={2.4}><path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7" /> <path d="m8.5 8.5 7 7" /></S>
)
export const UploadIcon = ({ size = 22 }) => (
  <S size={size} sw={2.4}><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /> <path d="M14 2v5a1 1 0 0 0 1 1h5" /> <path d="M12 12v6" /> <path d="m15 15-3-3-3 3" /></S>
)
export const DoctorIcon = ({ size = 22 }) => (
  <S size={size} sw={2.3}><path d="M11 2v2" /> <path d="M5 2v2" /> <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" /> <path d="M8 15a6 6 0 0 0 12 0v-3" /> <circle cx="20" cy="10" r="2" /></S>
)
export const LabIcon = ({ size = 22 }) => (
  <S size={size} sw={2.4}><path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2" /> <path d="M6.453 15h11.094" /> <path d="M8.5 2h7" /></S>
)
export const TruckIcon = ({ size = 20 }) => (
  <S size={size} sw={2.3}><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" /> <path d="M15 18H9" /> <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" /> <circle cx="17" cy="18" r="2" /> <circle cx="7" cy="18" r="2" /></S>
)
export const ClockIcon = ({ size = 14 }) => (
  <S size={size} sw={2.4}><circle cx="12" cy="12" r="10" /> <path d="M12 6v6l4 2" /></S>
)
export const CartIcon = ({ size = 21 }) => (
  <S size={size} sw={2.3}><path d="m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18" /> <path d="M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25" /> <circle cx="18" cy="20" r="2" /> <circle cx="8" cy="20" r="2" /></S>
)
export const UserIcon = ({ size = 21 }) => (
  <S size={size} sw={2.3}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /> <circle cx="12" cy="7" r="4" /></S>
)
export const SearchIcon = ({ size = 19 }) => (
  <S size={size} sw={2.6}><path d="m21 21-4.34-4.34" /> <circle cx="11" cy="11" r="8" /></S>
)
export const RxIcon = ({ size = 16 }) => (
  <S size={size} sw={2.5}><rect width="8" height="4" x="8" y="2" rx="1" ry="1" /> <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /> <path d="M9 14h6" /> <path d="M12 17v-6" /></S>
)
export const ChevronDownIcon = ({ size = 16 }) => (
  <S size={size} sw={2.8}><path d="m6 9 6 6 6-6" /></S>
)
export const ChevronLeftIcon = ({ size = 18 }) => (
  <S size={size} sw={2.8}><path d="m15 18-6-6 6-6" /></S>
)
export const ChevronRightIcon = ({ size = 18 }) => (
  <S size={size} sw={2.8}><path d="m9 18 6-6-6-6" /></S>
)
export const ArrowRightIcon = ({ size = 18 }) => (
  <S size={size} sw={2.6}><path d="M5 12h14" /> <path d="m12 5 7 7-7 7" /></S>
)
export const PhoneIcon = ({ size = 19 }) => (
  <S size={size} sw={2.3}><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" /></S>
)
export const LockIcon = ({ size = 18 }) => (
  <S size={size} sw={2.4}><rect width="18" height="11" x="3" y="11" rx="2" ry="2" /> <path d="M7 11V7a5 5 0 0 1 10 0v4" /></S>
)
export const MailIcon = ({ size = 19 }) => (
  <S size={size} sw={2.3}><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" /> <rect x="2" y="4" width="20" height="16" rx="2" /></S>
)
export const BoxIcon = ({ size = 18 }) => (
  <S size={size} sw={2.4}><path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" /> <path d="M12 22V12" /> <polyline points="3.29 7 12 12 20.71 7" /> <path d="m7.5 4.27 9 5.15" /></S>
)
export const GridIcon = ({ size = 17 }) => (
  <S size={size} sw={2.5}><rect width="7" height="7" x="3" y="3" rx="1" /> <rect width="7" height="7" x="14" y="3" rx="1" /> <rect width="7" height="7" x="14" y="14" rx="1" /> <rect width="7" height="7" x="3" y="14" rx="1" /></S>
)
export const LeafIcon = ({ size = 17 }) => (
  <S size={size} sw={2.5}><path d="M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20" /> <path d="M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13" /></S>
)
export const DropletIcon = ({ size = 17 }) => (
  <S size={size} sw={2.5}><path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05" /> <path d="M12.56 6.6A11 11 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97" /></S>
)
export const BottleIcon = ({ size = 17 }) => (
  <S size={size} sw={2.5}><path d="M8 2h8" /> <path d="M9 2v2.789a4 4 0 0 1-.672 2.219l-.656.984A4 4 0 0 0 7 10.212V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-9.789a4 4 0 0 0-.672-2.219l-.656-.984A4 4 0 0 1 15 4.788V2" /> <path d="M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0" /></S>
)
export const PulseIcon = ({ size = 17 }) => (
  <S size={size} sw={2.5}><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" /> <path d="M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" /></S>
)
export const AidIcon = ({ size = 17 }) => (
  <S size={size} sw={2.5}><path d="M12 11v4" /> <path d="M14 13h-4" /> <path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" /> <path d="M18 6v14" /> <path d="M6 6v14" /> <rect width="20" height="14" x="2" y="6" rx="2" /></S>
)
export const SmileIcon = ({ size = 17 }) => (
  <S size={size} sw={2.5}><circle cx="12" cy="12" r="10" /> <path d="M8 14s1.5 2 4 2 4-2 4-2" /> <path d="M9 9h.01" /> <path d="M15 9h.01" /></S>
)
export const SparklesIcon = ({ size = 17 }) => (
  <S size={size} sw={2.5}><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" /> <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z" /></S>
)
export const BandageIcon = ({ size = 17 }) => (
  <S size={size} sw={2.5}><rect x="2.5" y="8.5" width="19" height="7" rx="3.5" transform="rotate(-45 12 12)" /> <path d="M10.2 10.2h.01" /> <path d="M13.8 13.8h.01" /> <path d="M13.8 10.2h.01" /> <path d="M10.2 13.8h.01" /></S>
)
export const HomeIcon = ({ size = 17 }) => (
  <S size={size} sw={2.5}><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /> <path d="M9 22V12h6v10" /></S>
)

export const FacebookIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21.9v-7.2h2.42l.36-2.8H13.5V10.1c0-.81.23-1.36 1.39-1.36h1.49V6.24c-.26-.03-1.14-.11-2.17-.11-2.15 0-3.62 1.31-3.62 3.72v2.05H8.16v2.8h2.43v7.2a10 10 0 0 0 2.91 0z" /></svg>
)
export const YoutubeIcon = ({ size = 17 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22.12 7.2a2.5 2.5 0 0 0-1.76-1.77C18.8 5 12 5 12 5s-6.8 0-8.36.43A2.5 2.5 0 0 0 1.88 7.2 26.2 26.2 0 0 0 1.5 12a26.2 26.2 0 0 0 .38 4.8 2.5 2.5 0 0 0 1.76 1.77C5.2 19 12 19 12 19s6.8 0 8.36-.43a2.5 2.5 0 0 0 1.76-1.77A26.2 26.2 0 0 0 22.5 12a26.2 26.2 0 0 0-.38-4.8zM9.9 15.1V8.9l5.2 3.1-5.2 3.1z" /></svg>
)
export const InstagramIcon = ({ size = 17 }) => (
  <S size={size} sw={2.4}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="0.8" filled /></S>
)
export const LinkedinIcon = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.5c0-1.31-.02-3-1.83-3-1.83 0-2.1 1.43-2.1 2.9V21H9z" /></svg>
)
export const RocketIcon = ({ size = 11 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.2c2.6 1.9 4 5.2 4 8.6l2.9 3.4-3.6-.6c-.8 1.1-1.9 2.1-3.3 2.7-1.4-.6-2.5-1.6-3.3-2.7l-3.6.6L8 10.8c0-3.4 1.4-6.7 4-8.6zm0 5.1a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zM10.2 18.6c.6.4 1.2.6 1.8.6s1.2-.2 1.8-.6l-1.8 3.2-1.8-3.2z" /></svg>
)
export const Stars = ({ rating = 0, size = 13 }) => (
  <span className="stars" aria-label={'Rated ' + rating + ' out of 5'}>
    {[1, 2, 3, 4, 5].map((i) => (
      <span key={i} className={i <= Math.round(rating) ? 'star on' : 'star'}><StarIcon size={size} /></span>
    ))}
  </span>
)
export const TakaIcon = () => (
  <svg className="taka-icon" viewBox="6 0 611 749" width="0.82em" height="1em" aria-hidden="true"><path transform="translate(0 749) scale(1 -1)" fill="currentColor" d="M147 749Q213 749 247 716Q267 697 278.0 663.0Q289 629 289 567V502H617V392H289V164Q289 136 297.0 122.5Q305 109 333 109Q363 109 392.0 122.0Q421 135 439.5 156.0Q458 177 458 201Q458 210 450.0 218.0Q442 226 419 226Q401 226 387 223L371 325Q407 334 458 334Q517 334 553.0 307.0Q589 280 589 223Q589 169 564.0 127.0Q539 85 498.0 57.0Q457 29 408.5 14.5Q360 0 314 0Q272 0 243.5 10.0Q215 20 198 36Q187 47 177.5 61.0Q168 75 162.5 100.0Q157 125 157 167V392H73V502H157V562Q157 600 147.0 619.0Q137 638 101 638Q74 638 44 626L6 722Q45 736 76.0 742.5Q107 749 147 749Z" /></svg>
)
export const AppleIcon = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.1zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.702" transform="scale(0.92) translate(1 0)" /></svg>
)
export const PlayIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"><path fill="#00D2FF" d="M4.5 2.8c-.3.3-.5.7-.5 1.2v16c0 .5.2.9.5 1.2l9.7-9.2-9.7-9.2z"/><path fill="#00F076" d="M4.5 2.8l9.7 9.2 3.2-3.7L6.2 2.7c-.7-.3-1.4-.2-1.7.1z"/><path fill="#FFCE00" d="M17.4 8.3 14.2 12l3.2 3.7 3.9-2.2c1.1-.6 1.1-1.6 0-2.2l-3.9-3z"/><path fill="#FF3A44" d="M4.5 21.2c.3.3 1 .4 1.7.1l11.2-5.6-3.2-3.7-9.7 9.2z"/></svg>
)

export const ReturnIcon = ({ size = 18 }) => (
  <S size={size} sw={2.4}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /> <path d="M3 3v5h5" /></S>
)
export const CardIcon = ({ size = 18 }) => (
  <S size={size} sw={2.4}><rect width="20" height="14" x="2" y="5" rx="2" /> <line x1="2" x2="22" y1="10" y2="10" /> <path d="M6 14h2" /></S>
)
