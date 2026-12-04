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
 * @property {Object} sections.contact
 * @property {string} sections.contact.eyebrow
 * @property {string} sections.contact.titlePre
 * @property {string} sections.contact.emphasis
 * @property {string} sections.contact.titlePost
 * @property {string} sections.contact.description
 * @property {Object} sections.contact.form
 * @property {string} sections.contact.form.title
 * @property {string} sections.contact.form.subtitle
 * @property {string} sections.contact.form.slaBadge
 * @property {string} sections.contact.form.submitLabel
 * @property {string} sections.contact.form.successMessage
 * @property {string} sections.contact.form.privacyNote
 * @property {string} sections.contact.form.subject
 * @property {Array<{ value: string, label: string }>} sections.contact.form.budgetOptions
 * @property {Object} sections.closingCta
 * @property {string} sections.closingCta.eyebrow
 * @property {string} sections.closingCta.titlePre
 * @property {string} sections.closingCta.emphasis
 * @property {string} sections.closingCta.titlePost
 * @property {string} sections.closingCta.buttonLabel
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
    contact: {
      eyebrow: '04 — Contact',
      titlePre: "Let's build something worth ",
      emphasis: 'shipping',
      titlePost: '.',
      description:
        "Tell us what you're working on — a new brand, a rebuild, or a product that needs a second set of senior eyes. We reply to every serious enquiry within one business day.",
      form: {
        title: 'Start a project',
        subtitle: 'A few details are enough to get going.',
        slaBadge: 'Replies in 24h',
        submitLabel: 'Send message',
        successMessage:
          "Thanks! Your message is on its way — we'll reply within one business day.",
        privacyNote:
          'By sending this you agree to be contacted about your enquiry. No newsletters, no spam.',
        subject: 'New enquiry from emonitcentre.com',
        budgetOptions: [
          { value: '', label: 'Select a range' },
          { value: '5-15', label: '$5k – $15k' },
          { value: '15-50', label: '$15k – $50k' },
          { value: '50+', label: '$50k +' },
          { value: 'tbd', label: 'Not sure yet' },
        ],
      },
    },
    closingCta: {
      eyebrow: 'One more thing',
      titlePre: 'Great work starts with a ',
      emphasis: 'conversation',
      titlePost: '.',
      buttonLabel: 'hello@emonitcentre.com',
    },
  },
  status: 'placeholder',
}
