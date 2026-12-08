import type {Content} from './types'

const fr = {
    meta: {
        title: 'ChainDataX | Vincent Jugé, CTO as a Service, IA & architecture logicielle',
        description: "J'accompagne startups et PME pour concevoir, construire et piloter leurs produits logiciels : IA appliquée, product design, architecture et CTO à temps partagé.",
        ogLocale: 'fr_FR',
    },
    nav: {
        links: [
            {label: 'CTO', href: '#cto'},
            {label: 'IA', href: '#ai'},
            {label: 'Architecture', href: '#architecture'},
            {label: 'Produit', href: '#product'},
            {label: 'À propos', href: '#about'},
        ],
        contact: 'Contact',
        languageSwitch: 'Changer de langue',
        openMenu: 'Ouvrir le menu',
        closeMenu: 'Fermer le menu',
    },
    hero: {
        heading: 'Votre partenaire technologique',
        message: "Je conçois, construis et pilote des produits logiciels, avec l'IA au cœur.",
        cta: 'Me contacter',
    },
    pillars: [
        {
            id: 'cto',
            title: 'CTO as a Service',
            subtitle: '& engineering management',
            intro: "Je prends le rôle de CTO à temps partagé : aligner la technique sur les objectifs business, structurer l'équipe et les process, et sécuriser les décisions clés.",
            cta: 'Réserver un CTO',
            image: '/cto_header.png',
            items: [
                {title: 'Stratégie & roadmap technique', content: 'Traduire la vision business en feuille de route technique et en arbitrages clairs.'},
                {title: 'Engineering management', content: "Structurer l'équipe, les rôles et les rituels ; accompagner les leads ; installer une culture de livraison."},
                {title: 'Recrutement', content: "Définir les profils, mener les entretiens techniques, construire l'équipe dont vous avez besoin."},
                {title: 'Process & delivery', content: 'Mettre en place des pratiques de développement, de qualité et de déploiement adaptées à votre stade.'},
                {title: 'Due diligence technique', content: 'Évaluer produit, architecture, équipe et process pour une levée de fonds ou une acquisition.'},
            ],
        },
        {
            id: 'ai',
            title: 'IA appliquée',
            subtitle: "de l'idée à la production",
            intro: "J'aide les équipes à passer de l'expérimentation à des usages d'IA qui créent de la valeur : intégration de LLM, agents, automatisation, et transformation de la façon dont on conçoit le logiciel.",
            cta: 'Parlons de votre projet IA',
            image: '/ml_header.png',
            items: [
                {title: 'Stratégie IA', content: "Identifier les cas d'usage à fort impact, évaluer faisabilité et risques, construire une feuille de route réaliste."},
                {title: 'Intégration de LLM', content: 'Brancher les modèles de langage sur vos produits et vos données, de façon fiable, sécurisée et maîtrisée en coûts.'},
                {title: 'Agents & automatisation', content: 'Concevoir des agents qui exécutent de vrais processus métier, avec les bons garde-fous et une supervision humaine.'},
                {title: 'RAG & données', content: 'Exploiter vos documents et votre connaissance interne grâce à la recherche augmentée et à des pipelines de données solides.'},
                {title: 'AI-native engineering', content: "Faire entrer l'IA dans le cycle de développement (spécifications, code, revue, tests) pour livrer plus vite sans perdre en qualité."},
            ],
        },
        {
            id: 'architecture',
            title: 'Architecture',
            subtitle: 'des systèmes qui tiennent dans la durée',
            intro: "Je conçois des architectures simples, évolutives et maîtrisées en coûts, et je documente les décisions pour que l'équipe puisse s'en emparer.",
            cta: 'Faire relire mon architecture',
            items: [
                {title: 'Architecture de solution', content: 'Concevoir la cible technique : découpage, intégrations, données, sécurité.'},
                {title: 'Cloud & data', content: 'Choisir et structurer les briques cloud et data adaptées à votre taille et à vos contraintes.'},
                {title: "Revue d'architecture", content: "Auditer l'existant, identifier les risques et la dette, proposer un plan d'amélioration priorisé."},
                {title: 'Décisions documentées', content: "Formaliser les choix structurants (ADR, cartographies) pour aligner l'équipe et les parties prenantes."},
            ],
        },
        {
            id: 'product',
            title: 'Product design & build',
            subtitle: "de l'idée au produit",
            intro: 'Je transforme une idée en produit utilisé : comprendre le besoin, prototyper vite, construire un MVP solide, puis le faire grandir.',
            cta: 'Construisons votre produit',
            items: [
                {title: 'Discovery', content: "Clarifier le problème, les utilisateurs et la proposition de valeur avant d'écrire la première ligne de code."},
                {title: 'Prototypage', content: 'Des maquettes et prototypes interactifs pour tester les idées rapidement auprès des vrais utilisateurs.'},
                {title: 'MVP', content: 'Livrer une première version utile en quelques semaines, sur des fondations qui tiendront la suite.'},
                {title: 'Développement produit', content: 'Faire évoluer le produit par itérations courtes, pilotées par les retours et les métriques.'},
            ],
        },
    ],
    about: {
        title: 'À propos',
        text: [
            'Je suis Vincent Jugé, fondateur de ChainDataX.',
            "Ancien CTO, j'aide les entreprises à concevoir, construire et livrer des produits d'IA, du besoin jusqu'à la production.",
            "J'interviens quel que soit le secteur, avec une solide expérience des environnements exigeants comme la banque. Je sais aussi constituer l'équipe qui porte le produit.",
        ],
        highlights: [
            {title: 'Responsabilité de bout en bout', content: "Je conduis des produits d'IA du besoin à la production : cadrage, architecture, arbitrages « build vs buy », puis une livraison pilotée par les spécifications et accélérée par l'IA."},
            {title: 'IA générative et agents : construits, pas seulement conseillés', content: "J'ai conçu et bâti des plateformes d'IA générative et d'agents : RAG, text-to-SQL, MCP."},
            {title: 'Une confiance éprouvée en environnement régulé', content: 'Une longue expérience des environnements régulés, notamment la banque, où sécurité, conformité et traçabilité font partie de ma manière de livrer.'},
        ],
        linkedinLabel: 'Mon profil LinkedIn',
        linkedinUrl: 'https://www.linkedin.com/in/vincentjuge/',
    },
    contact: {
        title: 'Me contacter',
        namePlaceholder: 'Votre nom',
        messagePlaceholder: 'Votre message',
        defaultMessage: "Bonjour, j'aimerais échanger avec vous.",
        defaultSubject: 'Demande de contact',
        subjectFrom: 'de',
        submit: 'Envoyer par email',
        close: 'Fermer',
    },
    footer: {
        tagline: "J'aide les entreprises à concevoir, construire et piloter leurs produits logiciels, avec l'IA au cœur.",
        legal: ['SIRET 919 485 052 000 14', 'TVA FR14919485052', 'Rouen, France', 'contact@chaindatax.com'],
    },
} satisfies Content

export default fr
