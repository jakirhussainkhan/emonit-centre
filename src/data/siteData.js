/**
 * @typedef {Object} SiteData
 * @property {string} id
 * @property {string} name
 * @property {string} shortName
 * @property {string} tagline
 * @property {string} description
 * @property {string} email
 * @property {string} phone
 * @property {string} address
 * @property {{ linkedin: string, twitter: string, github: string }} social
 * @property {'placeholder' | 'final'} status
 */

/** @type {SiteData} */
export const siteData = {
  id: 'site',
  name: 'Emonit Centre',
  shortName: 'Emonit',
  tagline: 'Placeholder tagline — replace before launch',
  description: 'Placeholder description — replace before launch.',
  email: 'placeholder@emonitcentre.com',
  phone: '+880 000 000 0000',
  address: 'Placeholder address, Dhaka, Bangladesh',
  social: { linkedin: '', twitter: '', github: '' },
  status: 'placeholder',
}
