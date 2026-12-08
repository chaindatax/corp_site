export type Item = { title: string; content: string }

export type Pillar = {
    /** Anchor id, identical in every language. */
    id: 'ai' | 'product' | 'architecture' | 'cto'
    title: string
    subtitle: string
    intro: string
    cta: string
    /** Optional header image from /public. Without it, the header uses a plain dark background. */
    image?: string
    items: Item[]
}

export type ContactLabels = {
    title: string
    namePlaceholder: string
    messagePlaceholder: string
    defaultMessage: string
    defaultSubject: string
    /** Appended to the subject with the sender's name, e.g. "Contact request from Jane". */
    subjectFrom: string
    submit: string
    close: string
}

export type Content = {
    meta: {
        title: string
        description: string
        ogLocale: string
    }
    nav: {
        links: { label: string; href: string }[]
        contact: string
        languageSwitch: string
        openMenu: string
        closeMenu: string
    }
    hero: {
        heading: string
        message: string
        cta: string
    }
    pillars: Pillar[]
    about: {
        title: string
        /** One entry per paragraph. */
        text: string[]
        highlights: Item[]
        /** Accessible name of the icon-only LinkedIn link. */
        linkedinLabel: string
        linkedinUrl: string
    }
    contact: ContactLabels
    footer: {
        tagline: string
        legal: string[]
    }
}
