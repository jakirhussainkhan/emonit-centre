/**
 * @typedef {Object} NavigationItem
 * @property {string} id
 * @property {string} label
 * @property {string} href
 * @property {'placeholder' | 'final'} status
 */

/** @type {NavigationItem[]} */
export const navigationData = [
  { id: 'nav-services', label: 'Services', href: '#services', status: 'placeholder' },
  { id: 'nav-team', label: 'Team', href: '#team', status: 'placeholder' },
  { id: 'nav-contact', label: 'Contact', href: '#contact', status: 'placeholder' },
]
