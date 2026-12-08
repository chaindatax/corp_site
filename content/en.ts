import type {Content} from './types'

const en = {
    meta: {
        title: 'ChainDataX | Vincent Jugé, Fractional CTO, AI & Software Architecture',
        description: 'I help startups and SMEs design, build and run their software products: applied AI, product design, architecture and fractional CTO services.',
        ogLocale: 'en_US',
    },
    nav: {
        links: [
            {label: 'CTO', href: '#cto'},
            {label: 'AI', href: '#ai'},
            {label: 'Architecture', href: '#architecture'},
            {label: 'Product', href: '#product'},
            {label: 'About', href: '#about'},
        ],
        contact: 'Contact',
        languageSwitch: 'Switch language',
        openMenu: 'Open menu',
        closeMenu: 'Close menu',
    },
    hero: {
        heading: 'Your technology partner',
        message: 'I design, build and lead software products, with AI at the core.',
        cta: 'Get in touch',
    },
    pillars: [
        {
            id: 'cto',
            title: 'Fractional CTO',
            subtitle: '& engineering management',
            intro: 'I step in as your part-time CTO: align technology with business goals, structure the team and processes, and de-risk key decisions.',
            cta: 'Book a fractional CTO',
            image: '/cto_header.png',
            items: [
                {title: 'Tech strategy & roadmap', content: 'Turn the business vision into a technical roadmap and clear trade-offs.'},
                {title: 'Engineering management', content: 'Structure the team, roles and rituals; coach leads; build a delivery culture.'},
                {title: 'Hiring', content: 'Define profiles, run technical interviews, and build the team you need.'},
                {title: 'Process & delivery', content: 'Set up development, quality and deployment practices that fit your stage.'},
                {title: 'Technical due diligence', content: 'Assess product, architecture, team and processes for a fundraise or acquisition.'},
            ],
        },
        {
            id: 'ai',
            title: 'Applied AI',
            subtitle: 'from idea to production',
            intro: 'I help teams move from experimentation to AI that delivers value: LLM integration, agents, automation, and a new way of building software.',
            cta: "Let's talk about your AI project",
            image: '/ml_header.png',
            items: [
                {title: 'AI strategy', content: 'Identify high-impact use cases, assess feasibility and risk, and build a realistic roadmap.'},
                {title: 'LLM integration', content: 'Connect language models to your products and data in a reliable, secure and cost-effective way.'},
                {title: 'Agents & automation', content: 'Design agents that run real business processes, with the right guardrails and human oversight.'},
                {title: 'RAG & data', content: 'Put your documents and internal knowledge to work with retrieval-augmented generation and solid data pipelines.'},
                {title: 'AI-native engineering', content: 'Bring AI into the development lifecycle (specs, code, review, testing) to ship faster without losing quality.'},
            ],
        },
        {
            id: 'architecture',
            title: 'Architecture',
            subtitle: 'systems built to last',
            intro: 'I design architectures that are simple, scalable and cost-aware, and I document decisions so the team can own them.',
            cta: 'Get my architecture reviewed',
            items: [
                {title: 'Solution architecture', content: 'Design the target system: boundaries, integrations, data, security.'},
                {title: 'Cloud & data', content: 'Choose and structure the cloud and data building blocks that fit your size and constraints.'},
                {title: 'Architecture review', content: 'Audit what exists, surface risks and technical debt, and propose a prioritised improvement plan.'},
                {title: 'Documented decisions', content: 'Record key choices (ADRs, system maps) to align the team and stakeholders.'},
            ],
        },
        {
            id: 'product',
            title: 'Product design & build',
            subtitle: 'from idea to product',
            intro: 'I turn ideas into products people use: understand the need, prototype fast, build a solid MVP, then grow it.',
            cta: "Let's build your product",
            items: [
                {title: 'Discovery', content: 'Clarify the problem, users and value proposition before writing the first line of code.'},
                {title: 'Prototyping', content: 'Mock-ups and interactive prototypes to test ideas quickly with real users.'},
                {title: 'MVP', content: 'Ship a useful first version in weeks, on foundations that will hold.'},
                {title: 'Product development', content: 'Evolve the product in short iterations, driven by feedback and metrics.'},
            ],
        },
    ],
    about: {
        title: 'About me',
        text: [
            "I'm Vincent Jugé, founder of ChainDataX.",
            'A former CTO, I help companies design, build and ship AI products, from business need to production.',
            'I work across industries, with strong experience in demanding environments such as banking. I can also build the team around the product.',
        ],
        highlights: [
            {title: 'End-to-end ownership', content: 'I take AI products from business need to production: framing, architecture, build-vs-buy decisions, then spec-driven, AI-accelerated delivery.'},
            {title: 'GenAI and agents: built, not just advised', content: 'I have designed and built GenAI and agent platforms: RAG, text-to-SQL, MCP.'},
            {title: 'Trusted in regulated environments', content: 'Deep experience in regulated environments, banking in particular, where security, compliance and traceability are part of how I ship.'},
        ],
        linkedinLabel: 'My LinkedIn profile',
        linkedinUrl: 'https://www.linkedin.com/in/vincentjuge/',
    },
    contact: {
        title: 'Get in touch',
        namePlaceholder: 'Your name',
        messagePlaceholder: 'Your message',
        defaultMessage: 'Hi, I would like to get in touch.',
        defaultSubject: 'Contact request',
        subjectFrom: 'from',
        submit: 'Send by email',
        close: 'Close',
    },
    footer: {
        tagline: 'I help companies design, build and run their software products, with AI at the core.',
        legal: ['Company ID 919 485 052 000 14', 'VAT FR14919485052', 'Rouen, France', 'contact@chaindatax.com'],
    },
} satisfies Content

export default en
