import { createElement } from 'react'
import { ICONS } from '../icons.js'

export default function Icon({ name }) {
  const svg = ICONS[name]
  return svg ? <span className="icon" aria-hidden="true">{createElement(svg, { strokeWidth: 1.7 })}</span> : null
}
