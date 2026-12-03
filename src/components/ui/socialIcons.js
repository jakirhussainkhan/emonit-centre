import { createElement as h } from 'react'

export const socialIcons = {
  linkedin: () =>
    h(
      'svg',
      {
        viewBox: '0 0 24 24',
        fill: 'currentColor',
        className: 'h-4 w-4',
        'aria-hidden': 'true',
      },
      h('path', {
        d: 'M6.9 8.5H3.7V21h3.2V8.5ZM5.3 3a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM21 13.9c0-3.3-1.8-4.9-4.2-4.9-1.9 0-2.8 1.1-3.3 1.8V8.5H10.3V21h3.2v-6.7c0-1.6.7-2.6 2.1-2.6 1.3 0 2 .9 2 2.6V21H21v-7.1Z',
      }),
    ),
  mail: () =>
    h(
      'svg',
      {
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.7,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        className: 'h-4 w-4',
        'aria-hidden': 'true',
      },
      h('rect', { x: '3', y: '5', width: '18', height: '14', rx: '2' }),
      h('path', { d: 'm4 7 8 6 8-6' }),
    ),
}
