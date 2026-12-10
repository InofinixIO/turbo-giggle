import React, { createContext, useContext, useState, useEffect } from 'react';
import { getResource } from '../data/resourcesData';

interface RouterContextType {
  currentPath: string;
  navigate: (path: string, options?: { scroll?: boolean }) => void;
}

const RouterContext = createContext<RouterContextType>({
  currentPath: '/',
  navigate: () => {},
});

export const useRouter = () => useContext(RouterContext);

interface RouterProviderProps {
  children: React.ReactNode;
}

// Route to Page Title & Description Registry for SEO & GEO
const routeMetadata: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Cocoonmail — Customer Engagement & Commerce Operating Platform',
    description: 'Acquire customers, engage them across Email and WhatsApp, automate conversations with AI, showcase products, and accept payments in one connected platform.'
  },
  '/platform': {
    title: 'Platform Architecture — Cocoonmail',
    description: 'Explore the complete Cocoonmail operating architecture connecting Email, WhatsApp Business API, AI Agents, Catalogs, Payments, and Analytics.'
  },
  '/platform/email': {
    title: 'Email Marketing & Drag-and-Drop Builder — Cocoonmail',
    description: 'Build responsive email campaigns, design custom blocks, personalize dynamic variables, and achieve 99.8% inbox placement with Cocoonmail.'
  },
  '/platform/transactional-email': {
    title: 'Transactional Email API & SMTP Service — Cocoonmail',
    description: 'Sub-45ms delivery latency for order receipts, password resets, and critical alerts with dedicated IPs and real-time webhook tracking.'
  },
  '/platform/whatsapp': {
    title: 'WhatsApp Business API Platform — Cocoonmail',
    description: 'Official Meta Cloud API partner. Broadcast campaigns with 98% open rates, manage shared team inboxes, and sell products in WhatsApp.'
  },
  '/platform/ai-agents': {
    title: 'Autonomous WhatsApp AI Agents — Cocoonmail',
    description: 'AI agents grounded in your real product catalogs and policy documents that answer questions, recommend products, and close sales 24/7.'
  },
  '/platform/automation': {
    title: 'Visual Customer Journey Automation — Cocoonmail',
    description: 'Drag-and-drop workflow canvas for abandoned cart recovery, post-purchase follow-ups, delay timers, and AI sentiment condition splits.'
  },
  '/platform/segmentation': {
    title: 'Dynamic Behavioral Segmentation — Cocoonmail',
    description: 'Filter contacts in real time using email clicks, WhatsApp engagement, order totals, and custom attributes. Say goodbye to stale static lists.'
  },
  '/platform/templates': {
    title: 'Interactive Template Builder & Sandbox — Cocoonmail',
    description: 'Design pre-approved WhatsApp interactive quick replies, CTA buttons, media headers, and dynamic email personalization templates.'
  },
  '/platform/ads': {
    title: 'Meta Ads to WhatsApp Integration — Cocoonmail',
    description: 'Turn Facebook & Instagram click-to-WhatsApp ads and WhatsApp Status Ads directly into high-converting customer conversations.'
  },
  '/platform/catalog': {
    title: 'Conversational Product Catalog — Cocoonmail',
    description: 'Showcase synced e-commerce product feeds, variants, and live inventory directly inside customer chat threads.'
  },
  '/platform/payments': {
    title: 'In-Conversation Payments (UPI, Stripe, Razorpay) — Cocoonmail',
    description: 'Frictionless payment links inside chat streams supporting UPI, cards, and net banking with instant transaction confirmation.'
  },
  '/platform/analytics': {
    title: 'Closed-Loop Revenue Analytics — Cocoonmail',
    description: 'Attribute every message, open, click, and conversation directly to top-line business revenue and ROI.'
  },
  '/solutions': {
    title: 'Industry Solutions & Playbooks — Cocoonmail',
    description: 'Pre-configured omni-channel customer engagement workflows tailored for E-commerce, SaaS, Agencies, Healthcare, and Education.'
  },
  '/solutions/ecommerce': {
    title: 'E-commerce & D2C Customer Engagement — Cocoonmail',
    description: 'Boost mobile conversion rates with WhatsApp cart recovery, catalog drops, and in-chat checkout links.'
  },
  '/solutions/saas': {
    title: 'B2B SaaS & Startup Engagement — Cocoonmail',
    description: 'Automate trial onboarding sequences, feature adoption nudges, and mission-critical transactional API emails.'
  },
  '/solutions/agencies': {
    title: 'Marketing Agencies Multi-Client Platform — Cocoonmail',
    description: 'Manage multiple brand workspaces, isolated client billing, green badge verification, and white-label reporting.'
  },
  '/solutions/healthcare': {
    title: 'Healthcare & Clinic Notifications — Cocoonmail',
    description: 'Automated WhatsApp appointment confirmations, 2-way reschedule options, and secure PDF diagnostic report delivery.'
  },
  '/solutions/education': {
    title: 'Education & EdTech Admissions Platform — Cocoonmail',
    description: 'Qualify prospective student leads via Meta Ads, route to WhatsApp course counselors, and send webinar alerts.'
  },
  '/solutions/real-estate': {
    title: 'Real Estate Virtual Tours & Booking — Cocoonmail',
    description: 'Deliver interactive property brochures, virtual site walkthroughs, and schedule on-site viewings over WhatsApp.'
  },
  '/developers': {
    title: 'Developer Platform & Infrastructure — Cocoonmail',
    description: 'High-throughput REST APIs, HMAC webhooks, official SDKs, and sub-second message delivery engines.'
  },
  '/developers/api': {
    title: 'REST API Reference & Documentation — Cocoonmail',
    description: 'Typed endpoints for contacts, campaigns, email dispatch, WhatsApp templates, and catalog synchronization.'
  },
  '/developers/webhooks': {
    title: 'Real-Time Webhook Event Stream — Cocoonmail',
    description: 'Sub-second event callbacks for message delivery, read receipts, link clicks, payments, and conversational triggers.'
  },
  '/developers/integrations': {
    title: 'Ecosystem Connectors & Integrations — Cocoonmail',
    description: 'Connect Shopify, WooCommerce, Salesforce, HubSpot, Stripe, Razorpay, and Meta with one click.'
  },
  '/pricing': {
    title: 'Pricing & Plans — Cocoonmail',
    description: 'Transparent monthly plans for Starter, Growth, and Pro with currency switcher (USD/INR), included allowances, and interactive bill estimator.'
  },
  '/pricing-1': {
    title: 'Transparent Pricing & Monthly Bill Estimator — Cocoonmail',
    description: 'Predictable platform pricing for Email & WhatsApp marketing with included monthly allowances, sending domains, and prepaid usage credits.'
  },
  '/resources': {
    title: 'Resources — Guides, Videos & Case Studies — Cocoonmail',
    description: 'Explore Cocoonmail guides, video walkthroughs, and customer case studies for Email deliverability, WhatsApp Business API, and conversational commerce.'
  },
  '/resources/guides': {
    title: 'Growth Guides & Best Practices — Cocoonmail',
    description: 'Step-by-step playbooks on WhatsApp commerce, domain authentication, and cross-channel lifecycle automation.'
  },
  '/resources/videos': {
    title: 'Video Tutorials & Product Walkthroughs — Cocoonmail',
    description: 'Watch focused Cocoonmail product tutorials on WhatsApp campaigns, automation flows, and Meta catalog sync.'
  },
  '/resources/templates': {
    title: 'Template Gallery for Email & WhatsApp — Cocoonmail',
    description: 'Pre-designed high-converting templates for festive sales, abandoned cart recovery, and welcome sequences.'
  },
  '/resources/case-studies': {
    title: 'Customer Case Studies & Verified Impact — Cocoonmail',
    description: 'Read how growing brands achieved 3.2x ROAS and 98% open rates using Cocoonmail.'
  },
  '/company/about': {
    title: 'About Cocoonmail — Our Mission & Story',
    description: 'Learn why we built the unified customer engagement and commerce operating system for modern global businesses.'
  },
  '/company/contact': {
    title: 'Contact Cocoonmail — Sales & Enterprise Engineering',
    description: 'Get in touch with our solutions architects to design a custom omni-channel communication rollout.'
  }
};

export const RouterProvider: React.FC<RouterProviderProps> = ({ children }) => {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname || '/';
    }
    return '/';
  });

  const navigate = (path: string, options?: { scroll?: boolean }) => {
    if (typeof window !== 'undefined') {
      if (window.location.pathname !== path) {
        window.history.pushState({}, '', path);
      }
      setCurrentPath(path);
      if (options?.scroll !== false) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Sync document title and meta description dynamically
  useEffect(() => {
    const resolveMetadata = (path: string): { title: string; description: string; canonical?: string } => {
      if (routeMetadata[path]) {
        return routeMetadata[path];
      }

      const cleanPath = path.split('?')[0].split('#')[0];
      const parts = cleanPath.split('/').filter(Boolean);
      if (
        parts[0] === 'resources' &&
        (parts[1] === 'guides' || parts[1] === 'videos' || parts[1] === 'case-studies') &&
        parts[2] &&
        parts.length === 3
      ) {
        const resourceType =
          parts[1] === 'guides'
            ? 'guide'
            : parts[1] === 'videos'
              ? 'video'
              : 'case-study';
        const item = getResource(resourceType, parts[2]);
        if (item) {
          return {
            title: `${item.title} | Cocoonmail`,
            description: item.summary,
            canonical: `https://www.cocoonmail.com/resources/${parts[1]}/${item.slug}`
          };
        }
      }

      return {
        title: 'Cocoonmail — Customer Engagement & Commerce Operating Platform',
        description: 'Acquire customers, engage them across Email and WhatsApp, automate conversations with AI, showcase products, and accept payments in one connected platform.'
      };
    };

    const meta = resolveMetadata(currentPath);

    document.title = meta.title;

    let descEl = document.querySelector('meta[name="description"]');
    if (!descEl) {
      descEl = document.createElement('meta');
      descEl.setAttribute('name', 'description');
      document.head.appendChild(descEl);
    }
    descEl.setAttribute('content', meta.description);

    // Canonical link tag
    let canonicalEl = document.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', meta.canonical || `${window.location.origin}${currentPath}`);
  }, [currentPath]);

  return (
    <RouterContext.Provider value={{ currentPath, navigate }}>
      {children}
    </RouterContext.Provider>
  );
};
