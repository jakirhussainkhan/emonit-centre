import { createElement as h } from 'react'

const svgProps = {
  viewBox: '0 0 24 24',
  className: 'h-5 w-5',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: '1.6',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
}

export const serviceIcons = {
  layers: () =>
    h(
      'svg',
      svgProps,
      h('path', { d: 'm12 2.5 9 4.5-9 4.5L3 7l9-4.5Z' }),
      h('path', { d: 'm3 12.5 9 4.5 9-4.5' }),
      h('path', { d: 'm3 17.5 9 4.5 9-4.5' }),
    ),
  monitor: () =>
    h(
      'svg',
      svgProps,
      h('rect', { x: '2.5', y: '3.5', width: '19', height: '13', rx: '2' }),
      h('path', { d: 'M8.5 20.5h7M12 16.5v4' }),
    ),
  code: () =>
    h(
      'svg',
      svgProps,
      h('path', { d: 'm16 18 6-6-6-6' }),
      h('path', { d: 'm8 6-6 6 6 6' }),
    ),
  chart: () =>
    h(
      'svg',
      svgProps,
      h('path', { d: 'M3 3v18h18' }),
      h('path', { d: 'm7 15 4-4 3 3 5-6' }),
    ),
}
