// Professional stroke icon set (Lucide-style, 24 grid, 1.8 stroke)
const S = ({ size = 20, children, filled = false, sw = 1.8 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
)

export const HeartIcon = ({ size = 19, filled = false }) => (
  <S size={size} filled={filled}><path d="M19.5 12.6 12 20l-7.5-7.4A5 5 0 1 1 12 6.2a5 5 0 1 1 7.5 6.4z" /></S>
)
export const StarIcon = ({ size = 14 }) => (
  <S size={size} filled sw={0}><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" /></S>
)
export const XIcon = ({ size = 18 }) => (
  <S size={size}><path d="M18 6 6 18M6 6l12 12" /></S>
)
export const CheckIcon = ({ size = 30 }) => (
  <S size={size} sw={2.4}><path d="M20 6 9 17l-5-5" /></S>
)
export const ShieldIcon = ({ size = 19 }) => (
  <S size={size}><path d="M12 22s8-3.6 8-10V5.2L12 2 4 5.2V12c0 6.4 8 10 8 10z" /><path d="m9 11.5 2 2 4-4.5" /></S>
)
export const ZapIcon = ({ size = 19 }) => (
  <S size={size}><path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2z" /></S>
)
export const PillIcon = ({ size = 22 }) => (
  <S size={size}><path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7z" /><path d="m8.5 8.5 7 7" /></S>
)
export const UploadIcon = ({ size = 22 }) => (
  <S size={size}><path d="M14 2.5H6a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-9.5z" /><path d="M14 2.5v7.5h6" /><path d="M12 18v-6" /><path d="m9.5 14.5 2.5-2.5 2.5 2.5" /></S>
)
export const DoctorIcon = ({ size = 22 }) => (
  <S size={size}><path d="M11 2v2" /><path d="M5 2v2" /><path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" /><path d="M8 15a6 6 0 0 0 12 0v-3" /><circle cx="20" cy="10" r="2" /></S>
)
export const LabIcon = ({ size = 22 }) => (
  <S size={size}><path d="M10 2v6.3L4.5 19a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L14 8.3V2" /><path d="M8.5 2h7" /><path d="M7 15h10" /></S>
)
export const TruckIcon = ({ size = 19 }) => (
  <S size={size}><path d="M2 5h12v11H2z" /><path d="M14 9h4l3 3v4h-7z" /><circle cx="6.5" cy="18" r="1.8" /><circle cx="17" cy="18" r="1.8" /></S>
)
export const ClockIcon = ({ size = 14 }) => (
  <S size={size}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></S>
)

export const FacebookIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21.9v-7.2h2.42l.36-2.8H13.5V10.1c0-.81.23-1.36 1.39-1.36h1.49V6.24c-.26-.03-1.14-.11-2.17-.11-2.15 0-3.62 1.31-3.62 3.72v2.05H8.16v2.8h2.43v7.2a10 10 0 0 0 2.91 0z" /></svg>
)
export const YoutubeIcon = ({ size = 17 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22.12 7.2a2.5 2.5 0 0 0-1.76-1.77C18.8 5 12 5 12 5s-6.8 0-8.36.43A2.5 2.5 0 0 0 1.88 7.2 26.2 26.2 0 0 0 1.5 12a26.2 26.2 0 0 0 .38 4.8 2.5 2.5 0 0 0 1.76 1.77C5.2 19 12 19 12 19s6.8 0 8.36-.43a2.5 2.5 0 0 0 1.76-1.77A26.2 26.2 0 0 0 22.5 12a26.2 26.2 0 0 0-.38-4.8zM9.9 15.1V8.9l5.2 3.1-5.2 3.1z" /></svg>
)
export const InstagramIcon = ({ size = 16 }) => (
  <S size={size} sw={1.9}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="0.6" filled /></S>
)
export const LinkedinIcon = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.5c0-1.31-.02-3-1.83-3-1.83 0-2.1 1.43-2.1 2.9V21H9z" /></svg>
)
export const RocketIcon = ({ size = 11 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.2c2.6 1.9 4 5.2 4 8.6l2.9 3.4-3.6-.6c-.8 1.1-1.9 2.1-3.3 2.7-1.4-.6-2.5-1.6-3.3-2.7l-3.6.6L8 10.8c0-3.4 1.4-6.7 4-8.6zm0 5.1a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zM10.2 18.6c.6.4 1.2.6 1.8.6s1.2-.2 1.8-.6l-1.8 3.2-1.8-3.2z" /></svg>
)
export const BoxIcon = ({ size = 17 }) => (
  <S size={size}><path d="M21 8.2v7.6a2 2 0 0 1-1 1.7l-7 4a2 2 0 0 1-2 0l-7-4A2 2 0 0 1 3 15.8V8.2a2 2 0 0 1 1-1.7l7-4a2 2 0 0 1 2 0l7 4a2 2 0 0 1 1 1.7z" /><path d="m3.3 7.3 8.7 5 8.7-5" /><path d="M12 22V12.3" /></S>
)
export const Stars = ({ rating = 0, size = 12 }) => (
  <span className="stars" aria-label={'Rated ' + rating + ' out of 5'}>
    {[1, 2, 3, 4, 5].map((i) => (
      <span key={i} className={i <= Math.round(rating) ? 'star on' : 'star'}><StarIcon size={size} /></span>
    ))}
  </span>
)
export const TakaIcon = () => (
  <svg className="taka-icon" viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true"><text x="12" y="18" textAnchor="middle" fontSize="18.5" fontWeight="700" fill="currentColor">৳</text></svg>
)
export const AppleIcon = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.1zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.702" transform="scale(0.92) translate(1 0)" /></svg>
)
export const PlayIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"><path fill="#00D2FF" d="M4.5 2.8c-.3.3-.5.7-.5 1.2v16c0 .5.2.9.5 1.2l9.7-9.2-9.7-9.2z"/><path fill="#00F076" d="M4.5 2.8l9.7 9.2 3.2-3.7L6.2 2.7c-.7-.3-1.4-.2-1.7.1z"/><path fill="#FFCE00" d="M17.4 8.3 14.2 12l3.2 3.7 3.9-2.2c1.1-.6 1.1-1.6 0-2.2l-3.9-3z"/><path fill="#FF3A44" d="M4.5 21.2c.3.3 1 .4 1.7.1l11.2-5.6-3.2-3.7-9.7 9.2z"/></svg>
)


export const GridIcon = ({ size = 16 }) => (
  <S size={size}><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></S>
)
export const LeafIcon = ({ size = 16 }) => (
  <S size={size}><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z" /><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" /></S>
)
export const DropletIcon = ({ size = 16 }) => (
  <S size={size}><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" /></S>
)
export const BottleIcon = ({ size = 16 }) => (
  <S size={size}><path d="M10 2.5h4" /><path d="M10.5 2.5c0 1.5.7 2 1.5 2s1.5-.5 1.5-2" /><path d="M9 4.5h6V8l.8 2v10a2 2 0 0 1-2 2h-3.6a2 2 0 0 1-2-2V10L9 8z" /><path d="M8.4 14h7.2" /></S>
)
export const PulseIcon = ({ size = 16 }) => (
  <S size={size}><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></S>
)
export const AidIcon = ({ size = 16 }) => (
  <S size={size}><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M12 8v8" /><path d="M8 12h8" /></S>
)
