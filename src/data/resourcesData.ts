export type ResourceType = 'guide' | 'video' | 'case-study';

export type ResourceBlock =
  | { kind: 'h2'; id: string; text: string }
  | { kind: 'p'; text: string }
  | { kind: 'ul'; items: string[] }
  | { kind: 'callout'; title: string; text: string; cta?: { label: string; href: string } };

export interface ResourceItem {
  slug: string;
  type: ResourceType;
  category: string;
  title: string;
  summary: string;
  publishedAt: string;
  updatedAt?: string;
  readTime?: string;
  duration?: string;
  level?: 'Beginner' | 'Intermediate' | 'Advanced';
  youtubeId?: string;
  chapters?: { time: string; title: string }[];
  transcript?: string[];
  body?: ResourceBlock[];
  href?: string;
  isSample?: boolean;
}

export const resources: ResourceItem[] = [
  {
    slug: 'email-deliverability-basics-spf-dkim-dmarc',
    type: 'guide',
    category: 'Deliverability and Tech',
    title: 'Email deliverability basics: SPF, DKIM and DMARC',
    summary: 'Learn how SPF, DKIM, and DMARC work together to authenticate your sending domain and protect inbox placement.',
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-09',
    readTime: '6 min read',
    isSample: true,
    body: [
      {
        kind: 'h2',
        id: 'why-authentication-matters',
        text: 'Why email authentication matters'
      },
      {
        kind: 'p',
        text: 'Mailbox providers evaluate every incoming message using domain reputation and cryptographic authentication signals before deciding whether to place it in the primary inbox, route it to spam, or reject it outright.'
      },
      {
        kind: 'p',
        text: 'Configuring SPF, DKIM, and DMARC gives receiving servers verifiable proof that Cocoonmail is authorized to send on behalf of your domain and that message contents have not been altered in transit.'
      },
      {
        kind: 'h2',
        id: 'configuring-spf',
        text: '1. Publish an SPF record'
      },
      {
        kind: 'p',
        text: 'Sender Policy Framework (SPF) is a DNS TXT record that lists every mail server and relay permitted to send email using your domain in the envelope return-path.'
      },
      {
        kind: 'ul',
        items: [
          'Keep a single TXT record starting with v=spf1 on your sending subdomain or root domain.',
          'Include only active sending providers to stay well under the 10 DNS lookup limit.',
          'End the policy with ~all during initial rollout before tightening enforcement.'
        ]
      },
      {
        kind: 'h2',
        id: 'enabling-dkim',
        text: '2. Sign messages with DKIM'
      },
      {
        kind: 'p',
        text: 'DomainKeys Identified Mail (DKIM) attaches a cryptographic signature header to each outgoing email so receivers can verify the message against public keys published in your DNS.'
      },
      {
        kind: 'ul',
        items: [
          'Use 2048-bit RSA keys whenever your DNS host supports long TXT values.',
          'Publish separate selector CNAME or TXT records for marketing and transactional streams.',
          'Verify alignment between the DKIM d= domain and your visible From header domain.'
        ]
      },
      {
        kind: 'h2',
        id: 'enforcing-dmarc',
        text: '3. Roll out DMARC safely'
      },
      {
        kind: 'p',
        text: 'DMARC ties SPF and DKIM together through alignment and tells receiving mail servers how to handle messages that fail authentication, while sending aggregate reports back to your monitoring address.'
      },
      {
        kind: 'ul',
        items: [
          'Start with p=none and an active rua= reporting mailbox to audit all legitimate senders.',
          'Move to p=quarantine once every transactional and marketing stream passes alignment.',
          'Promote to p=reject after confirming zero unexpected failures in aggregate reports.'
        ]
      },
      {
        kind: 'callout',
        title: 'Verify your sending domain inside Cocoonmail',
        text: 'Add your custom domain in workspace settings to generate guided SPF, DKIM, and DMARC DNS records with automated verification checks.',
        cta: {
          label: 'Start Free',
          href: '#start-free'
        }
      }
    ]
  },
  {
    slug: 'setting-up-whatsapp-catalog-messaging',
    type: 'guide',
    category: 'Strategy and Commerce',
    title: 'Setting up WhatsApp catalog messaging',
    summary: 'Structure your synced product feed, configure multi-product message templates, and connect in-chat checkout links.',
    publishedAt: '2026-12-06',
    updatedAt: '2026-12-08',
    readTime: '7 min read',
    isSample: true,
    body: [
      {
        kind: 'h2',
        id: 'connect-your-catalog',
        text: 'Connect your product catalog'
      },
      {
        kind: 'p',
        text: 'Sync your store inventory with Meta Commerce Manager and link it to your WhatsApp Business API number so customers can browse live SKUs, variants, and pricing directly inside a chat thread.'
      },
      {
        kind: 'h2',
        id: 'design-catalog-messages',
        text: 'Design single and multi-product messages'
      },
      {
        kind: 'ul',
        items: [
          'Use single-product messages for high-intent restock alerts and abandoned cart nudges.',
          'Group curated collections into multi-product list sections for seasonal launches.',
          'Pair catalog replies with native payment links so buyers finish checkout without leaving WhatsApp.'
        ]
      },
      {
        kind: 'callout',
        title: 'Launch conversational commerce on WhatsApp',
        text: 'Connect your catalog and start sending interactive product messages from one unified workspace.',
        cta: {
          label: 'Start Free',
          href: '#start-free'
        }
      }
    ]
  },
  {
    slug: 'cross-channel-sequences-that-convert',
    type: 'guide',
    category: 'Lifecycle Automation',
    title: 'Cross-channel sequences that convert',
    summary: 'Coordinate Email and WhatsApp touchpoints with behavior-based delays and fallback triggers in the visual flow builder.',
    publishedAt: '2026-12-04',
    updatedAt: '2026-12-05',
    readTime: '8 min read',
    isSample: true,
    body: [
      {
        kind: 'h2',
        id: 'pair-email-and-whatsapp',
        text: 'Match each message to the right channel'
      },
      {
        kind: 'p',
        text: 'Use Email for rich product storytelling, receipts, and multi-item comparisons, and reserve WhatsApp for time-sensitive nudges, quick replies, and conversational assistance.'
      },
      {
        kind: 'h2',
        id: 'branch-on-engagement',
        text: 'Branch workflows on real-time engagement'
      },
      {
        kind: 'ul',
        items: [
          'Wait for email open or click events before triggering a follow-up WhatsApp message.',
          'Exit recovery flows automatically as soon as an order or payment webhook arrives.',
          'Respect quiet hours and frequency caps across both channels.'
        ]
      },
      {
        kind: 'callout',
        title: 'Build your first cross-channel workflow',
        text: 'Combine Email, WhatsApp, delay steps, and condition splits on one visual canvas.',
        cta: {
          label: 'Start Free',
          href: '#start-free'
        }
      }
    ]
  },
  {
    slug: 'send-first-whatsapp-campaign',
    type: 'video',
    category: 'WhatsApp',
    title: 'Send your first WhatsApp campaign in 10 minutes',
    summary: 'Walk through selecting an approved Meta template, targeting a contact segment, and reviewing delivery metrics.',
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-08',
    duration: '9:42',
    level: 'Beginner',
    youtubeId: '',
    isSample: true,
    chapters: [
      { time: '00:00', title: 'Workspace and WhatsApp sender overview' },
      { time: '02:15', title: 'Selecting an approved message template' },
      { time: '05:10', title: 'Choosing an opted-in audience segment' },
      { time: '07:45', title: 'Scheduling and monitoring delivery receipts' }
    ],
    transcript: [
      'In this walkthrough, you will learn how to prepare and launch a WhatsApp broadcast campaign in Cocoonmail from start to finish, including choosing an approved template, mapping personalization variables, filtering opted-in contacts, and reviewing sent, delivered, and read statuses in real time.'
    ]
  },
  {
    slug: 'build-welcome-sequence-flow-builder',
    type: 'video',
    category: 'Automation',
    title: 'Build a welcome sequence with the flow builder',
    summary: 'Create a multi-step onboarding journey triggered by signup events with time delays and channel branching.',
    publishedAt: '2026-12-05',
    updatedAt: '2026-12-06',
    duration: '11:18',
    level: 'Beginner',
    youtubeId: '',
    isSample: true,
    chapters: [
      { time: '00:00', title: 'Setting the contact signup trigger' },
      { time: '03:05', title: 'Sending the welcome email step' },
      { time: '06:20', title: 'Adding delay and engagement split nodes' },
      { time: '09:10', title: 'Testing and activating the workflow' }
    ],
    transcript: [
      'This tutorial demonstrates how to assemble a welcome sequence on the visual automation canvas by connecting a signup trigger, an initial Email touchpoint, a timed wait node, and an engagement branch that follows up on WhatsApp when a subscriber has not opened yet.'
    ]
  },
  {
    slug: 'sync-product-catalog-with-meta',
    type: 'video',
    category: 'Commerce',
    title: 'Sync your product catalog with Meta',
    summary: 'Connect your product feed to Meta Commerce Manager and surface live items inside WhatsApp conversations.',
    publishedAt: '2026-12-03',
    updatedAt: '2026-12-04',
    duration: '8:25',
    level: 'Intermediate',
    youtubeId: '',
    isSample: true,
    chapters: [
      { time: '00:00', title: 'Catalog requirements in Meta Commerce Manager' },
      { time: '02:40', title: 'Connecting the product feed to Cocoonmail' },
      { time: '05:30', title: 'Mapping SKUs, variants, and stock status' },
      { time: '07:10', title: 'Previewing a product card in WhatsApp' }
    ],
    transcript: [
      'Follow along as we connect a store product feed to Meta Commerce Manager, verify SKU and inventory synchronization inside Cocoonmail, and test sending interactive catalog cards directly in a customer WhatsApp thread.'
    ]
  },
  {
    slug: 'd2c-brand-reorders-whatsapp',
    type: 'case-study',
    category: 'Commerce',
    title: 'How a D2C brand moved reorders to WhatsApp',
    summary: 'See how a recurring commerce workflow pairs post-purchase reminders with in-chat catalog reorder links.',
    publishedAt: '2026-12-02',
    readTime: '5 min read',
    isSample: true,
    body: [
      {
        kind: 'h2',
        id: 'overview',
        text: 'Workflow overview'
      },
      {
        kind: 'p',
        text: 'This sample workflow outlines how recurring consumer brands connect order completion events to timed WhatsApp replenishment reminders with pre-filled catalog items.'
      },
      {
        kind: 'h2',
        id: 'key-steps',
        text: 'Implementation steps'
      },
      {
        kind: 'ul',
        items: [
          'Trigger a replenishment timer from the order-delivered webhook event.',
          'Send a verified WhatsApp template featuring the exact previously purchased SKU.',
          'Route customer questions to an automated catalog assistant or shared inbox agent.'
        ]
      },
      {
        kind: 'callout',
        title: 'Build your WhatsApp reorder flow',
        text: 'Connect your store catalog and automate post-purchase replenishment journeys inside Cocoonmail.',
        cta: {
          label: 'Start Free',
          href: '#start-free'
        }
      }
    ]
  },
  {
    slug: 'cleaning-legacy-list-before-migrating',
    type: 'case-study',
    category: 'Email',
    title: 'Cleaning a legacy list before migrating to Cocoonmail',
    summary: 'Review a structured pre-migration list hygiene and domain warm-up checklist for switching email providers smoothly.',
    publishedAt: '2026-12-01',
    readTime: '6 min read',
    isSample: true,
    body: [
      {
        kind: 'h2',
        id: 'pre-migration-hygiene',
        text: 'Pre-migration list hygiene'
      },
      {
        kind: 'p',
        text: 'Before importing historical subscribers to a new sending domain, separating active openers from unengaged addresses protects sender reputation from day one.'
      },
      {
        kind: 'h2',
        id: 'warmup-sequence',
        text: 'Phased domain warm-up'
      },
      {
        kind: 'ul',
        items: [
          'Verify SPF, DKIM, and DMARC alignment prior to the first campaign batch.',
          'Start sending with recently engaged subscribers before expanding volume.',
          'Monitor bounce and complaint webhooks after each sending cohort.'
        ]
      },
      {
        kind: 'callout',
        title: 'Migrate your email program cleanly',
        text: 'Set up authenticated sending domains and automated engagement segments in minutes.',
        cta: {
          label: 'Start Free',
          href: '#start-free'
        }
      }
    ]
  },
  {
    slug: 'sales-and-support-shared-inbox',
    type: 'case-study',
    category: 'Customer Engagement',
    title: 'Running sales and support from one shared inbox',
    summary: 'Explore how teams route WhatsApp and Email replies together with assignment rules and AI-assisted context.',
    publishedAt: '2026-11-29',
    readTime: '5 min read',
    isSample: true,
    body: [
      {
        kind: 'h2',
        id: 'unified-routing',
        text: 'Unified inbox routing'
      },
      {
        kind: 'p',
        text: 'Bringing WhatsApp inquiries and email replies into one shared conversation timeline prevents duplicate follow-ups and keeps order context visible to every agent.'
      },
      {
        kind: 'h2',
        id: 'team-handoff',
        text: 'Automated triage and handoff'
      },
      {
        kind: 'ul',
        items: [
          'Tag incoming conversations by intent such as pre-sales sizing or order status.',
          'Assign billing or catalog questions directly to specialized team members.',
          'Keep full campaign history alongside live two-way replies.'
        ]
      },
      {
        kind: 'callout',
        title: 'Unify your customer conversations',
        text: 'Manage Email and WhatsApp replies from one collaborative workspace.',
        cta: {
          label: 'Start Free',
          href: '#start-free'
        }
      }
    ]
  }
];

export function getResourcePath(item: ResourceItem): string {
  const segment =
    item.type === 'guide'
      ? 'guides'
      : item.type === 'video'
        ? 'videos'
        : 'case-studies';
  return `/resources/${segment}/${item.slug}`;
}

export function getResources(type?: ResourceType): ResourceItem[] {
  const list = type ? resources.filter((item) => item.type === type) : resources;
  return [...list].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getResource(type: ResourceType, slug: string): ResourceItem | undefined {
  return resources.find((item) => item.type === type && item.slug === slug);
}
