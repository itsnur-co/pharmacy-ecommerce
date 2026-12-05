import { TakaIcon } from './icons'

// Price with the taka sign as a proper icon (scales with font size)
export default function Price({ value }) {
  return (
    <span className="price-wrap"><TakaIcon />{Number(value || 0).toLocaleString('en-IN')}</span>
  )
}
