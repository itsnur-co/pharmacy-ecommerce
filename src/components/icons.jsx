// Bold flat icon set for MediStore (v8).
// Style: thick 2.5-weight strokes with round caps for UI icons, solid fills
// for stars, hearts, badges and category marks. One consistent 24px grid so
// every icon reads bold and clean at small sizes, like a professional set.
const S = ({ size = 20, children, filled = false, sw = 2.5 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={filled ? 0 : sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
)
const F = ({ size = 20, children }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{children}</svg>
)

export const HeartIcon = ({ size = 20, filled = false }) => filled ? (
  <F size={size}><path d="M12 20.7C6.4 17 3 13.6 3 9.9 3 7.2 5 5 7.6 5c1.7 0 3.4.9 4.4 2.4h.1C13 5.9 14.7 5 16.4 5 19 5 21 7.2 21 9.9c0 3.7-3.4 7.1-9 10.8z" /></F>
) : (
  <S size={size} sw={2.4}><path d="M19.5 12.6 12 20l-7.5-7.4A5 5 0 1 1 12 6.2a5 5 0 1 1 7.5 6.4z" /></S>
)
export const StarIcon = ({ size = 14 }) => (
  <F size={size}><path d="M12 2.6l2.8 5.9 6.5.9-4.7 4.5 1.2 6.4L12 17.2l-5.8 3.1 1.2-6.4L2.7 9.4l6.5-.9z" /></F>
)
export const XIcon = ({ size = 18 }) => (
  <S size={size} sw={2.8}><path d="M18 6 6 18M6 6l12 12" /></S>
)
export const CheckIcon = ({ size = 30 }) => (
  <S size={size} sw={3}><path d="M20 6 9 17l-5-5" /></S>
)
export const ShieldIcon = ({ size = 20 }) => (
  <S size={size} sw={2.4}><path d="M12 22s8-3.6 8-10V5.2L12 2 4 5.2V12c0 6.4 8 10 8 10z" /><path d="m9 11.5 2 2 4-4.5" /></S>
)
export const ZapIcon = ({ size = 19 }) => (
  <F size={size}><path d="M13.2 1.8 4.7 13.6c-.3.4 0 1 .5 1H11l-1.6 7.6c-.1.6.7.9 1.1.4l8.6-11.8c.3-.4 0-1-.5-1h-5.9l1.6-7.6c.1-.6-.7-1-1.1-.4z" /></F>
)
export const PillIcon = ({ size = 22 }) => (
  <S size={size} sw={2.4}><path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7z" /><path d="m8.5 8.5 7 7" /></S>
)
export const UploadIcon = ({ size = 22 }) => (
  <S size={size} sw={2.4}><path d="M14 2.5H6a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-9.5z" /><path d="M14 2.5v7.5h6" /><path d="M12 18v-6" /><path d="m9.5 14.5 2.5-2.5 2.5 2.5" /></S>
)
export const DoctorIcon = ({ size = 22 }) => (
  <S size={size} sw={2.3}><path d="M11 2v2" /><path d="M5 2v2" /><path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" /><path d="M8 15a6 6 0 0 0 12 0v-3" /><circle cx="20" cy="10" r="2" /></S>
)
export const LabIcon = ({ size = 22 }) => (
  <S size={size} sw={2.4}><path d="M10 2v6.3L4.5 19a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L14 8.3V2" /><path d="M8.5 2h7" /><path d="M7 15h10" /></S>
)
export const TruckIcon = ({ size = 20 }) => (
  <S size={size} sw={2.3}><path d="M2 5h12v11H2z" /><path d="M14 9h4l3 3v4h-7z" /><circle cx="6.5" cy="18" r="1.9" /><circle cx="17" cy="18" r="1.9" /></S>
)
export const ClockIcon = ({ size = 14 }) => (
  <S size={size} sw={2.4}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></S>
)
export const CartIcon = ({ size = 21 }) => (
  <S size={size} sw={2.3}><circle cx="9" cy="20.5" r="1.5" /><circle cx="18.5" cy="20.5" r="1.5" /><path d="M2.5 3.5h2l2.5 11.6a2 2 0 0 0 2 1.4h8.7a2 2 0 0 0 2-1.6L21.3 7H6" /></S>
)
export const UserIcon = ({ size = 21 }) => (
  <S size={size} sw={2.3}><path d="M19 21v-1.6a4.4 4.4 0 0 0-4.4-4.4H9.4A4.4 4.4 0 0 0 5 19.4V21" /><circle cx="12" cy="7.5" r="4" /></S>
)
export const SearchIcon = ({ size = 19 }) => (
  <S size={size} sw={2.6}><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></S>
)
export const RxIcon = ({ size = 16 }) => (
  <S size={size} sw={2.8}><path d="M12 5v14M5 12h14" /></S>
)
export const ChevronDownIcon = ({ size = 16 }) => (
  <S size={size} sw={2.8}><path d="m6 9 6 6 6-6" /></S>
)
export const ArrowRightIcon = ({ size = 18 }) => (
  <S size={size} sw={2.6}><path d="M4 12h16" /><path d="m14 6 6 6-6 6" /></S>
)
export const PhoneIcon = ({ size = 19 }) => (
  <S size={size} sw={2.3}><path d="M21 16.9v2.6a2 2 0 0 1-2.2 2 19.5 19.5 0 0 1-8.4-3.1 19 19 0 0 1-5.8-5.8A19.5 19.5 0 0 1 1.5 4.2 2 2 0 0 1 3.5 2h2.6a2 2 0 0 1 2 1.7c.13.9.34 1.8.63 2.6a2 2 0 0 1-.45 2.1L7.1 9.6a16 16 0 0 0 5.8 5.8l1.2-1.2a2 2 0 0 1 2.1-.45c.84.3 1.7.5 2.6.63a2 2 0 0 1 1.7 2.02z" /></S>
)
export const LockIcon = ({ size = 18 }) => (
  <S size={size} sw={2.4}><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></S>
)
export const MailIcon = ({ size = 19 }) => (
  <S size={size} sw={2.3}><rect x="2.5" y="5" width="19" height="14" rx="2" /><path d="m3 7 9 6.5L21 7" /></S>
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
export const BoxIcon = ({ size = 18 }) => (
  <S size={size} sw={2.4}><path d="M21 8.2v7.6a2 2 0 0 1-1 1.7l-7 4a2 2 0 0 1-2 0l-7-4A2 2 0 0 1 3 15.8V8.2a2 2 0 0 1 1-1.7l7-4a2 2 0 0 1 2 0l7 4a2 2 0 0 1 1 1.7z" /><path d="m3.3 7.3 8.7 5 8.7-5" /><path d="M12 22V12.3" /></S>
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
export const GridIcon = ({ size = 17 }) => (
  <F size={size}><rect x="3" y="3" width="8" height="8" rx="2" /><rect x="13" y="3" width="8" height="8" rx="2" /><rect x="3" y="13" width="8" height="8" rx="2" /><rect x="13" y="13" width="8" height="8" rx="2" /></F>
)
export const LeafIcon = ({ size = 17 }) => (
  <F size={size}><path d="M20.9 3.1c-4.9-.4-9.7.6-12.9 3.2C5.2 8.6 3.9 11.9 4 15.6c0 .5.1 1 .2 1.4L3 21l1.2.6L6 18.3c.7.2 1.5.3 2.4.3 3.7.1 7-1.2 9.3-4 2.6-3.2 3.6-8 3.2-11.5zM7.2 16.9c.6-3.3 2.7-6.3 6.9-9.2-2.9 3.7-5 6.9-6 9.6l-.9-.4z" /></F>
)
export const DropletIcon = ({ size = 17 }) => (
  <F size={size}><path d="M12 2.7s6.5 6.9 6.5 11.3a6.5 6.5 0 1 1-13 0C5.5 9.6 12 2.7 12 2.7z" /></F>
)
export const BottleIcon = ({ size = 17 }) => (
  <F size={size}><path d="M9.5 2h5a.8.8 0 0 1 .8.8V4a.8.8 0 0 1-.8.8h-5A.8.8 0 0 1 8.7 4V2.8A.8.8 0 0 1 9.5 2zM10 5.6h4V7l1.1 1.8c.2.4.4.9.4 1.4V20a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2v-9.8c0-.5.1-1 .4-1.4L10 7V5.6z" /></F>
)
export const PulseIcon = ({ size = 17 }) => (
  <S size={size} sw={2.9}><path d="M22 12h-4l-3 8.5L9 3.5 6 12H2" /></S>
)
export const AidIcon = ({ size = 17 }) => (
  <F size={size}><path d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm8.4 5.6a1.4 1.4 0 0 0-2.8 0v1.9H8.7a1.4 1.4 0 1 0 0 2.8h1.9v1.9a1.4 1.4 0 0 0 2.8 0v-1.9h1.9a1.4 1.4 0 1 0 0-2.8h-1.9V8.6z" fillRule="evenodd" /></F>
)
