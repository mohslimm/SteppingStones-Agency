import { Zap, Star, Shield, Cpu } from 'lucide-react';

export const PRICING_DATA = {
  USD: {
    currency: 'USD',
    symbol: '$',
    formatPrice: (amount) => `$${amount.toLocaleString('en-US')}`,
    formatRange: (min, max) => `$${min.toLocaleString('en-US')} – $${max.toLocaleString('en-US')}`,
    architectures: [
      {
        id: 'landing',
        name: 'Landing / Web Ecosystem',
        tagline: 'High-converting single-page & branding architecture',
        tier: 'seed',
        basePrice: 3000,
        baseWeeks: 2,
        icon: Zap,
      },
      {
        id: 'fullstack',
        name: 'Full-Stack MERN Platform',
        tagline: 'Custom web application, DB architecture, REST API & RBAC',
        tier: 'growth',
        basePrice: 7500,
        baseWeeks: 5,
        icon: Star,
      },
      {
        id: 'enterprise_os',
        name: 'Enterprise OS / ERP Systems',
        tagline: 'Multi-tenant ERP, logistics, POS & desktop-grade sovereign suite',
        tier: 'enterprise',
        basePrice: 14000,
        baseWeeks: 8,
        icon: Shield,
      },
      {
        id: 'ai_engine',
        name: 'Autonomous AI & Voice Studio',
        tagline: 'Sub-second multimodal AI streaming, LLM agents & automation',
        tier: 'enterprise',
        basePrice: 16500,
        baseWeeks: 9,
        icon: Cpu,
      },
    ],
    addons: [
      { id: 'mobile', name: 'React Native Mobile App (iOS + Android)', cost: 3500, extraWeeks: 2 },
      { id: 'ai_pipeline', name: 'Custom AI / LLM & RAG Integration', cost: 2500, extraWeeks: 1 },
      { id: 'websockets', name: 'Real-Time WebSockets & Telemetry', cost: 1500, extraWeeks: 1 },
      { id: 'sla_retainer', name: '90-Day Production SLA & Retainer Support', cost: 2000, extraWeeks: 0 },
    ],
    plans: [
      {
        id: 'seed',
        name: 'Seed',
        tagline: 'Solid entry-points. Immediate impact.',
        price: '$2k – $5k',
        contactBudget: '$2k-$5k',
        badge: null,
        topology: 'TOPOLOGY // MONOLITH OCTAHEDRON',
        color: 'from-slate-700 to-slate-800',
        accentColor: 'border-white/10',
        features: [
          'Performance & security audit (Lighthouse 100%)',
          'High-impact landing or single-page ecosystem',
          'Core MERN or Next.js static architecture',
          'Mobile-responsive fluid layout',
          'Basic SEO & OpenGraph configuration',
          '2 revision cycles included',
          '2 weeks post-launch SLA support',
        ],
        cta: 'Start Seed Project',
        icon: Zap,
      },
      {
        id: 'growth',
        name: 'Growth',
        tagline: 'Full ecosystems. Built to scale.',
        price: '$5k – $15k',
        contactBudget: '$5k-$15k',
        badge: 'Most Popular',
        topology: 'TOPOLOGY // CRYSTALLINE HYPERCUBE',
        color: 'from-primary/20 via-cyan-950/40 to-black',
        accentColor: 'border-secondary/40',
        features: [
          'Full-Stack custom platform (React/Next.js + Node/Express)',
          'Custom MongoDB / PostgreSQL schema design & indexing',
          'Complete JWT / OAuth authentication & RBAC system',
          'Real-time WebSocket / SSE telemetry pipelines',
          'Turnstile anti-bot & OWASP security hardening',
          'Automated CI/CD deployment pipeline',
          '30-day post-launch SLA guarantee & revisions',
        ],
        cta: 'Scale With Growth',
        icon: Star,
      },
      {
        id: 'enterprise',
        name: 'Enterprise',
        tagline: 'Sovereign infrastructure. Dedicated SLA.',
        price: '$15k+',
        contactBudget: '$15k+',
        badge: 'Custom Scope',
        topology: 'TOPOLOGY // CELESTIAL GYROSCOPE',
        color: 'from-purple-900/30 via-slate-900 to-black',
        accentColor: 'border-purple-500/30',
        features: [
          'Enterprise OS / multi-tenant desktop-grade ERP architectures',
          'Autonomous AI agent streaming pipelines & fine-tuned LLMs',
          'Sub-second real-time multi-branch synchronization',
          'Custom microservices & sovereign container orchestration',
          '24/7 emergency incident response & dedicated architect',
          'Unlimited revisions during sprint cycles',
          '90-day dedicated retainer & SLA guarantees',
        ],
        cta: 'Request Enterprise Scope',
        icon: Shield,
      },
    ],
    standaloneAddons: [
      { name: 'Monthly Engineering Retainer', desc: 'Dedicated engineering hours for ongoing feature delivery & optimization', price: 'From $800/mo' },
      { name: 'Performance & Security Audit', desc: 'Standalone deep Lighthouse, OWASP security, and UX friction audit', price: '$500' },
      { name: 'AI Voice / Automation Module', desc: 'Custom scraping, scheduling, or real-time voice streaming engine', price: 'From $1,200' },
      { name: 'Emergency Incident Response', desc: 'Guaranteed 2-hour SLA response for critical production outages', price: '$300/incident' },
    ],
    budgets: [
      { 
        value: "$2k-$5k", 
        label: "Seed Tier",
        tagline: "Solid entry-points. Immediate impact.",
        subtitle: "High-impact single-page / MVP architectures, Lighthouse 100%, 2-3 week sprint"
      },
      { 
        value: "$5k-$15k", 
        label: "Growth Tier",
        tagline: "Full ecosystems. Built to scale.",
        subtitle: "Full-Stack platform, custom DB, REST APIs, RBAC & real-time telemetry, 4-6 weeks"
      },
      { 
        value: "$15k+", 
        label: "Enterprise Tier",
        tagline: "Sovereign infrastructure. Dedicated SLA.",
        subtitle: "Multi-tenant distributed OS, AI multimodal engines, 24/7 SLA & dedicated retainers"
      }
    ]
  },

  DZD: {
    currency: 'DZD',
    symbol: 'DZD',
    formatPrice: (amount) => `${amount.toLocaleString('fr-FR')} DZD`,
    formatRange: (min, max) => `${min.toLocaleString('fr-FR')} – ${max.toLocaleString('fr-FR')} DZD`,
    architectures: [
      {
        id: 'landing',
        name: 'Landing / Web Ecosystem',
        tagline: 'Site vitrine premium & identité de marque haute performance',
        tier: 'seed',
        basePrice: 250000,
        baseWeeks: 2,
        icon: Zap,
      },
      {
        id: 'fullstack',
        name: 'Full-Stack MERN Platform',
        tagline: 'Plateforme web sur-mesure, base de données, API & espace client',
        tier: 'growth',
        basePrice: 650000,
        baseWeeks: 5,
        icon: Star,
      },
      {
        id: 'enterprise_os',
        name: 'Enterprise OS / ERP Systems',
        tagline: 'ERP multi-magasins, logistique, facturation & gestion des stocks',
        tier: 'enterprise',
        basePrice: 1500000,
        baseWeeks: 8,
        icon: Shield,
      },
      {
        id: 'ai_engine',
        name: 'Autonomous AI & Voice Studio',
        tagline: 'Agents IA autonomes, streaming multimodal, RAG & automatisation',
        tier: 'enterprise',
        basePrice: 1800000,
        baseWeeks: 9,
        icon: Cpu,
      },
    ],
    addons: [
      { id: 'mobile', name: 'Application Mobile Native (iOS + Android)', cost: 300000, extraWeeks: 2 },
      { id: 'ai_pipeline', name: 'Intégration IA / LLM & RAG sur-mesure', cost: 250000, extraWeeks: 1 },
      { id: 'websockets', name: 'Synchronisation Temps Réel (WebSockets)', cost: 120000, extraWeeks: 1 },
      { id: 'sla_retainer', name: 'Support SLA Garanti & Maintenance 90 Jours', cost: 180000, extraWeeks: 0 },
    ],
    plans: [
      {
        id: 'seed',
        name: 'Seed',
        tagline: 'Impact immédiat. Performance garantie.',
        price: '200k – 400k DZD',
        contactBudget: '200k-400k DZD',
        badge: null,
        topology: 'TOPOLOGY // MONOLITH OCTAHEDRON',
        color: 'from-slate-700 to-slate-800',
        accentColor: 'border-white/10',
        features: [
          'Audit complet de performance et sécurité (Lighthouse 100%)',
          'Site vitrine haute conversion ou architecture single-page',
          'Stack MERN ou Next.js ultra-rapide',
          'Design fluide et responsive mobile',
          'Optimisation SEO locale & OpenGraph',
          '2 cycles de révision inclus',
          'Support et garantie 2 semaines post-déploiement',
        ],
        cta: 'Lancer Projet Seed',
        icon: Zap,
      },
      {
        id: 'growth',
        name: 'Growth',
        tagline: 'Écosystème complet. Conçu pour scaler.',
        price: '500k – 1.2M DZD',
        contactBudget: '500k-1.2M DZD',
        badge: 'Plus Populaire',
        topology: 'TOPOLOGY // CRYSTALLINE HYPERCUBE',
        color: 'from-primary/20 via-cyan-950/40 to-black',
        accentColor: 'border-secondary/40',
        features: [
          'Plateforme SaaS sur-mesure (React/Next.js + Node/Express)',
          'Modélisation base de données MongoDB / PostgreSQL optimisée',
          'Authentification sécurisée JWT & gestion des rôles (RBAC)',
          'Pipelines de données en temps réel (WebSockets / SSE)',
          'Protection anti-bot Turnstile & durcissement OWASP',
          'Déploiement automatisé CI/CD sur cloud souverain',
          'Garantie SLA 30 jours et révisions incluses',
        ],
        cta: 'Passer à l\'Échelle',
        icon: Star,
      },
      {
        id: 'enterprise',
        name: 'Enterprise',
        tagline: 'Infrastructure souveraine. SLA Dédié.',
        price: '1.2M+ DZD',
        contactBudget: '1.2M+ DZD',
        badge: 'Sur-Mesure',
        topology: 'TOPOLOGY // CELESTIAL GYROSCOPE',
        color: 'from-purple-900/30 via-slate-900 to-black',
        accentColor: 'border-purple-500/30',
        features: [
          'ERP multi-filiales et solutions de gestion complètes (POS / Stocks)',
          'Intégration d\'agents IA autonomes et modèles fine-tunés',
          'Synchronisation temps réel multi-succursales sub-seconde',
          'Architecture microservices et conteneurs Docker souverains',
          'Intervention d\'urgence 24/7 & ingénieur architecte dédié',
          'Révisions illimitées durant les sprints',
          'Contrat de maintenance et support SLA 90 jours garanti',
        ],
        cta: 'Demander un Devis Entreprise',
        icon: Shield,
      },
    ],
    standaloneAddons: [
      { name: 'Contrat de Maintenance Mensuel', desc: 'Heures d\'ingénierie dédiées pour l\'évolution et le support continu', price: 'Dès 60 000 DZD/mois' },
      { name: 'Audit Performance & Sécurité', desc: 'Audit approfondi de la vitesse, vulnérabilités et failles UX', price: '45 000 DZD' },
      { name: 'Module IA & Automatisation', desc: 'Agent IA sur-mesure, scraping automatisé ou streaming vocal', price: 'Dès 120 000 DZD' },
      { name: 'Support d\'Urgence Incident', desc: 'Intervention garantie sous 2h en cas d\'interruption de service', price: '25 000 DZD/incident' },
    ],
    budgets: [
      { 
        value: "200k-400k DZD", 
        label: "Tier Seed",
        tagline: "Entrée de gamme solide. Impact immédiat.",
        subtitle: "Architecture vitrine / MVP haute conversion, 2 à 3 semaines de sprint"
      },
      { 
        value: "500k-1.2M DZD", 
        label: "Tier Growth",
        tagline: "Écosystème complet. Conçu pour grandir.",
        subtitle: "Plateforme web complète, base de données, API & espace client, 4 à 6 semaines"
      },
      { 
        value: "1.2M+ DZD", 
        label: "Tier Enterprise",
        tagline: "Infrastructure d'entreprise. SLA garanti.",
        subtitle: "ERP multi-branches, agents IA autonomes, maintenance 24/7 & support dédié"
      }
    ]
  }
};

import { useState, useEffect, useMemo } from 'react';

/**
 * Silent Geo-Detection:
 * 1. Checks query param override (?market=dz or ?market=us)
 * 2. Checks explicit override flag in sessionStorage
 * 3. Checks persistent confirmed DZD in localStorage/sessionStorage
 * 4. Checks browser timezone (Africa/Algiers, Algeria)
 * 5. Checks browser locale (ar-DZ, fr-DZ)
 * 6. Defaults to USD for international traffic
 */
export const detectMarket = () => {
  if (typeof window === 'undefined') return 'USD';

  // 1. URL search override (for internal testing)
  const urlParams = new URLSearchParams(window.location.search);
  const paramMarket = urlParams.get('market')?.toUpperCase();
  if (paramMarket === 'DZ' || paramMarket === 'DZD') {
    sessionStorage.setItem('steppings_market', 'DZD');
    localStorage.setItem('steppings_market', 'DZD');
    sessionStorage.removeItem('steppings_market_override');
    return 'DZD';
  }
  if (paramMarket === 'US' || paramMarket === 'USD') {
    sessionStorage.setItem('steppings_market', 'USD');
    sessionStorage.setItem('steppings_market_override', 'USD');
    localStorage.removeItem('steppings_market');
    return 'USD';
  }

  // 2. Explicit manual override check
  if (sessionStorage.getItem('steppings_market_override') === 'USD') {
    return 'USD';
  }

  // 3. Persistent confirmed DZD
  if (localStorage.getItem('steppings_market') === 'DZD' || sessionStorage.getItem('steppings_market') === 'DZD') {
    return 'DZD';
  }

  // 4. Timezone detection (Africa/Algiers, Algeria)
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz && (tz.includes('Algiers') || tz.includes('Algeria'))) {
      sessionStorage.setItem('steppings_market', 'DZD');
      localStorage.setItem('steppings_market', 'DZD');
      return 'DZD';
    }
  } catch (e) {
    // ignore
  }

  // 5. Browser locale detection (e.g., ar-DZ, fr-DZ)
  try {
    const languages = navigator.languages || [navigator.language];
    for (const lang of languages) {
      if (lang && (lang.toLowerCase().includes('-dz') || lang.toLowerCase().endsWith('_dz'))) {
        sessionStorage.setItem('steppings_market', 'DZD');
        localStorage.setItem('steppings_market', 'DZD');
        return 'DZD';
      }
    }
  } catch (e) {
    // ignore
  }

  // Default: International USD
  return 'USD';
};

/**
 * Reactive Market Hook:
 * - Initializes synchronously with detectMarket() (0ms instant render)
 * - Automatically performs a background non-blocking Geo-IP verification
 *   so Algerian visitors on generic Windows timezones (e.g. Africa/Lagos)
 *   are seamlessly and silently updated to DZD without any visible switchers.
 */
export const useMarket = () => {
  const [market, setMarket] = useState(() => detectMarket());

  useEffect(() => {
    // If explicit USD override via URL query param or dev session, respect it
    const urlParams = new URLSearchParams(window.location.search);
    const param = urlParams.get('market')?.toUpperCase();
    if (param === 'US' || param === 'USD' || sessionStorage.getItem('steppings_market_override') === 'USD') {
      return;
    }

    if (param === 'DZ' || param === 'DZD') {
      setMarket('DZD');
      return;
    }

    // If already locked to DZD, no network call needed
    if (market === 'DZD') return;

    // Fast, silent client-side Geo-IP verification
    const verifyCountry = async () => {
      try {
        const res = await fetch('https://api.country.is');
        if (res.ok) {
          const data = await res.json();
          if (data && data.country === 'DZ') {
            sessionStorage.setItem('steppings_market', 'DZD');
            localStorage.setItem('steppings_market', 'DZD');
            setMarket('DZD');
            return;
          }
        }
      } catch (err1) {
        // Fallback endpoint
        try {
          const res2 = await fetch('https://ipapi.co/country/');
          if (res2.ok) {
            const code = (await res2.text()).trim().toUpperCase();
            if (code === 'DZ') {
              sessionStorage.setItem('steppings_market', 'DZD');
              localStorage.setItem('steppings_market', 'DZD');
              setMarket('DZD');
            }
          }
        } catch (err2) {
          // Silent fallback
        }
      }
    };

    verifyCountry();
  }, [market]);

  const marketData = useMemo(() => PRICING_DATA[market] || PRICING_DATA.USD, [market]);

  return { market, marketData, setMarket };
};

