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
 * @property {Object} hero
 * @property {{ label: string, isLive: boolean }} hero.badge
 * @property {{ prefix: string, emphasis: string, suffix: string }} hero.headline
 * @property {string} hero.subhead
 * @property {string} hero.primaryCta
 * @property {string} hero.secondaryCta
 * @property {string} hero.microCopy
 * @property {Object} sections
 * @property {Object} sections.services
 * @property {string} sections.services.eyebrow
 * @property {string} sections.services.titlePre
 * @property {string} sections.services.emphasis
 * @property {string} sections.services.titlePost
 * @property {string} sections.services.description
 * @property {Object} sections.team
 * @property {string} sections.team.eyebrow
 * @property {string} sections.team.titlePre
 * @property {string} sections.team.emphasis
 * @property {string} sections.team.titlePost
 * @property {string} sections.team.description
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
  hero: {
    badge: {
      label: 'Placeholder status — replace before launch',
      isLive: true,
    },
    headline: {
      prefix: 'Placeholder headline prefix ',
      emphasis: 'placeholder emphasis',
      suffix: '.',
    },
    subhead: 'Placeholder subhead — replace before launch.',
    primaryCta: 'Get in touch',
    secondaryCta: 'Meet the team',
    microCopy: 'Placeholder micro-copy',
  },
  sections: {
    services: {
      eyebrow: '02 — Services',
      titlePre: 'Capabilities built for ',
      emphasis: 'ambition',
      titlePost: '.',
      description:
        'Four disciplines, one senior team. We plug in where it matters and ship work that keeps performing long after launch.',
    },
    team: {
      eyebrow: '03 — Our Team',
      titlePre: 'The people behind the ',
      emphasis: 'pixels',
      titlePost: '.',
      description:
        'Small by design. Every project is led by the same senior people who do the work — no handoffs to the B-team.',
    },
  },
  status: 'placeholder',
}
