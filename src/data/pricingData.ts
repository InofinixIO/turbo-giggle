import { useState, useEffect } from 'react';

export type PlanId = 'free' | 'starter' | 'growth' | 'pro' | 'enterprise';
export type CalcPlanId = 'free' | 'starter' | 'growth' | 'pro';
export type BillingInterval = 'monthly' | 'quarterly' | 'yearly';
export type Currency = 'USD' | 'INR';

export interface ApiPlanPricingTier {
  payable: number;
  effective_monthly: number;
  discount_percentage: number;
  billing_months?: number;
  formatted: string;
}

export interface ApiPlanDto {
  name: string;
  slug: PlanId;
  visible?: boolean;
  description: string;
  is_custom: boolean;
  limits: {
    users: number | string;
    contacts: number | string;
    domains: number | string;
    sender_emails?: number | string;
  };
  allowances: {
    emails_per_month: number | string;
    whatsapp_included: {
      type: string;
      amount?: number;
      count?: number;
      currency?: string;
      is_one_time?: boolean;
      validity_days?: number;
      destination?: string;
      description: string;
    };
  };
  pricing: {
    monthly: ApiPlanPricingTier | null;
    quarterly: ApiPlanPricingTier | null;
    yearly: ApiPlanPricingTier | null;
    is_custom?: boolean;
    contact_sales?: boolean;
  };
}

export interface ApiEmailPackDto {
  credits: number;
  price: number;
  currency: string;
  formatted_price: string;
  validity_months: number;
}

export interface ApiAddonDto {
  addon_key: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  billing_interval: string;
  unit: string;
  applicable_plan: string | null;
  formatted_price: string;
}

export interface ApiWhatsAppRateDto {
  feature_type: string;
  category: string;
  rate_per_message: number;
  currency: string;
  description: string;
}

export interface ApiRulesDto {
  free_service_messages_monthly: number;
  inbound_messages_free: boolean;
  email_pack_validity_months: number;
  free_whatsapp_bonus_validity_days: number;
}

export interface ApiPricingResponse {
  currency: string;
  currency_symbol: string;
  discounts: {
    quarterly_percentage: number;
    yearly_percentage: number;
  };
  plans: ApiPlanDto[];
  email_packs: ApiEmailPackDto[];
  addons: ApiAddonDto[];
  whatsapp_rate_card: ApiWhatsAppRateDto[];
  rules: ApiRulesDto;
}

export const INITIAL_INR_DATA: ApiPricingResponse = {
  currency: "INR",
  currency_symbol: "₹",
  discounts: { quarterly_percentage: 5, yearly_percentage: 10 },
  plans: [
    {
      name: "Free",
      slug: "free",
      visible: true,
      description: "Try for free. No credit card required",
      is_custom: false,
      limits: { users: 1, contacts: 500, domains: 1, sender_emails: 1 },
      allowances: {
        emails_per_month: 500,
        whatsapp_included: {
          type: "credit",
          amount: 50,
          currency: "INR",
          is_one_time: true,
          validity_days: 90,
          description: "Free WhatsApp ₹50 credit"
        }
      },
      pricing: {
        monthly: { payable: 0, effective_monthly: 0, discount_percentage: 0, formatted: "₹0/month" },
        quarterly: { payable: 0, effective_monthly: 0, discount_percentage: 5, billing_months: 3, formatted: "₹0/quarter (₹0/mo)" },
        yearly: { payable: 0, effective_monthly: 0, discount_percentage: 10, billing_months: 12, formatted: "₹0/year (₹0/mo)" }
      }
    },
    {
      name: "Starter",
      slug: "starter",
      visible: true,
      description: "Start your journey",
      is_custom: false,
      limits: { users: 1, contacts: 2500, domains: 1, sender_emails: 2 },
      allowances: {
        emails_per_month: 1000,
        whatsapp_included: {
          type: "credit",
          amount: 100,
          currency: "INR",
          is_one_time: false,
          description: "Free WhatsApp ₹100 credit"
        }
      },
      pricing: {
        monthly: { payable: 1499, effective_monthly: 1499, discount_percentage: 0, formatted: "₹1,499/month" },
        quarterly: { payable: 4272, effective_monthly: 1424, discount_percentage: 5, billing_months: 3, formatted: "₹4,272/quarter (₹1,424/mo)" },
        yearly: { payable: 16188, effective_monthly: 1349, discount_percentage: 10, billing_months: 12, formatted: "₹16,188/year (₹1,349/mo)" }
      }
    },
    {
      name: "Growth",
      slug: "growth",
      visible: true,
      description: "Boost your business",
      is_custom: false,
      limits: { users: 2, contacts: 10000, domains: 3, sender_emails: 5 },
      allowances: {
        emails_per_month: 15000,
        whatsapp_included: {
          type: "credit",
          amount: 500,
          currency: "INR",
          is_one_time: false,
          description: "Free WhatsApp ₹500 credit"
        }
      },
      pricing: {
        monthly: { payable: 3999, effective_monthly: 3999, discount_percentage: 0, formatted: "₹3,999/month" },
        quarterly: { payable: 11397, effective_monthly: 3799, discount_percentage: 5, billing_months: 3, formatted: "₹11,397/quarter (₹3,799/mo)" },
        yearly: { payable: 43188, effective_monthly: 3599, discount_percentage: 10, billing_months: 12, formatted: "₹43,188/year (₹3,599/mo)" }
      }
    },
    {
      name: "Pro",
      slug: "pro",
      visible: true,
      description: "Grow your business",
      is_custom: false,
      limits: { users: 4, contacts: 50000, domains: 10, sender_emails: 15 },
      allowances: {
        emails_per_month: 50000,
        whatsapp_included: {
          type: "credit",
          amount: 1000,
          currency: "INR",
          is_one_time: false,
          description: "Free WhatsApp ₹1,000 credit"
        }
      },
      pricing: {
        monthly: { payable: 7999, effective_monthly: 7999, discount_percentage: 0, formatted: "₹7,999/month" },
        quarterly: { payable: 22797, effective_monthly: 7599, discount_percentage: 5, billing_months: 3, formatted: "₹22,797/quarter (₹7,599/mo)" },
        yearly: { payable: 86388, effective_monthly: 7199, discount_percentage: 10, billing_months: 12, formatted: "₹86,388/year (₹7,199/mo)" }
      }
    },
    {
      name: "Enterprise",
      slug: "enterprise",
      visible: true,
      description: "High volume, custom terms",
      is_custom: true,
      limits: { users: "unlimited", contacts: "custom", domains: "unlimited", sender_emails: "unlimited" },
      allowances: {
        emails_per_month: "custom",
        whatsapp_included: {
          type: "custom",
          is_one_time: false,
          description: "Custom per contract"
        }
      },
      pricing: { is_custom: true, contact_sales: true, monthly: null, quarterly: null, yearly: null }
    }
  ],
  email_packs: [
    { credits: 10000, price: 1200.0, currency: "INR", formatted_price: "₹1,200", validity_months: 12 },
    { credits: 50000, price: 5000.0, currency: "INR", formatted_price: "₹5,000", validity_months: 12 },
    { credits: 100000, price: 8000.0, currency: "INR", formatted_price: "₹8,000", validity_months: 12 },
    { credits: 500000, price: 30000.0, currency: "INR", formatted_price: "₹30,000", validity_months: 12 }
  ],
  addons: [
    { addon_key: "EXTRA_USER", name: "Extra Team Member", description: "Add 1 additional team member to your workspace", price: 200, currency: "INR", billing_interval: "MONTHLY", unit: "per month", applicable_plan: null, formatted_price: "₹200" },
    { addon_key: "SENDING_EMAIL", name: "Additional Sending Emails", description: "Add 1 additional sender email address", price: 150, currency: "INR", billing_interval: "MONTHLY", unit: "per month", applicable_plan: null, formatted_price: "₹150" },
    { addon_key: "ADS_MANAGER_GROWTH", name: "Ads Manager on Growth plan", description: "Full access to Ads Manager on the Growth plan", price: 999, currency: "INR", billing_interval: "MONTHLY", unit: "per month", applicable_plan: "Growth", formatted_price: "₹999" },
    { addon_key: "DEDICATED_IP", name: "Dedicated Sending IP", description: "Exclusive IP address for custom email sending reputation", price: 4000, currency: "INR", billing_interval: "MONTHLY", unit: "per month", applicable_plan: null, formatted_price: "₹4,000" }
  ],
  whatsapp_rate_card: [
    { feature_type: "WHATSAPP_MARKETING", category: "marketing", rate_per_message: 0.98, currency: "INR", description: "WhatsApp Marketing conversation (1 credit per conversation)" },
    { feature_type: "WHATSAPP_UTILITY", category: "utility", rate_per_message: 0.25, currency: "INR", description: "WhatsApp Utility message (1 credit per message)" },
    { feature_type: "WHATSAPP_AUTHENTICATION", category: "authentication", rate_per_message: 0.15, currency: "INR", description: "WhatsApp Authentication OTP (1 credit per OTP)" },
    { feature_type: "WHATSAPP_SERVICE", category: "service", rate_per_message: 0.15, currency: "INR", description: "WhatsApp Service/Inbound conversation" }
  ],
  rules: {
    free_service_messages_monthly: 1000,
    inbound_messages_free: true,
    email_pack_validity_months: 12,
    free_whatsapp_bonus_validity_days: 90
  }
};

export const INITIAL_USD_DATA: ApiPricingResponse = {
  currency: "USD",
  currency_symbol: "$",
  discounts: { quarterly_percentage: 5, yearly_percentage: 10 },
  plans: [
    {
      name: "Free",
      slug: "free",
      description: "Try for free. No credit card required",
      is_custom: false,
      limits: { users: 1, contacts: 500, domains: "Shared only" },
      allowances: {
        emails_per_month: 500,
        whatsapp_included: {
          type: "credit",
          amount: 1.0,
          currency: "USD",
          is_one_time: true,
          validity_days: 90,
          description: "WhatsApp $1 credit"
        }
      },
      pricing: {
        monthly: { payable: 0, effective_monthly: 0, discount_percentage: 0, formatted: "$0/month" },
        quarterly: { payable: 0, effective_monthly: 0, discount_percentage: 5, billing_months: 3, formatted: "$0/quarter ($0/mo)" },
        yearly: { payable: 0, effective_monthly: 0, discount_percentage: 10, billing_months: 12, formatted: "$0/year ($0/mo)" }
      }
    },
    {
      name: "Starter",
      slug: "starter",
      description: "Start your journey",
      is_custom: false,
      limits: { users: 1, contacts: 2500, domains: 1 },
      allowances: {
        emails_per_month: 1000,
        whatsapp_included: {
          type: "credit",
          amount: 2.0,
          currency: "USD",
          is_one_time: false,
          description: "WhatsApp $2 credit"
        }
      },
      pricing: {
        monthly: { payable: 45, effective_monthly: 45, discount_percentage: 0, formatted: "$45/month" },
        quarterly: { payable: 129, effective_monthly: 43, discount_percentage: 5, billing_months: 3, formatted: "$129/quarter ($43/mo)" },
        yearly: { payable: 492, effective_monthly: 41, discount_percentage: 10, billing_months: 12, formatted: "$492/year ($41/mo)" }
      }
    },
    {
      name: "Growth",
      slug: "growth",
      description: "Boost your business",
      is_custom: false,
      limits: { users: 2, contacts: 10000, domains: 3 },
      allowances: {
        emails_per_month: 15000,
        whatsapp_included: {
          type: "credit",
          amount: 10.0,
          currency: "USD",
          is_one_time: false,
          description: "WhatsApp $10 credit"
        }
      },
      pricing: {
        monthly: { payable: 99, effective_monthly: 99, discount_percentage: 0, formatted: "$99/month" },
        quarterly: { payable: 282, effective_monthly: 94, discount_percentage: 5, billing_months: 3, formatted: "$282/quarter ($94/mo)" },
        yearly: { payable: 1068, effective_monthly: 89, discount_percentage: 10, billing_months: 12, formatted: "$1,068/year ($89/mo)" }
      }
    },
    {
      name: "Pro",
      slug: "pro",
      description: "Grow your business",
      is_custom: false,
      limits: { users: 4, contacts: 50000, domains: 10 },
      allowances: {
        emails_per_month: 50000,
        whatsapp_included: {
          type: "credit",
          amount: 20.0,
          currency: "USD",
          is_one_time: false,
          description: "WhatsApp $20 credit"
        }
      },
      pricing: {
        monthly: { payable: 299, effective_monthly: 299, discount_percentage: 0, formatted: "$299/month" },
        quarterly: { payable: 852, effective_monthly: 284, discount_percentage: 5, billing_months: 3, formatted: "$852/quarter ($284/mo)" },
        yearly: { payable: 3228, effective_monthly: 269, discount_percentage: 10, billing_months: 12, formatted: "$3,228/year ($269/mo)" }
      }
    },
    {
      name: "Enterprise",
      slug: "enterprise",
      description: "High volume, custom terms",
      is_custom: true,
      limits: { users: "unlimited", contacts: "custom", domains: "unlimited" },
      allowances: {
        emails_per_month: "custom",
        whatsapp_included: {
          type: "custom",
          is_one_time: false,
          description: "Custom per contract"
        }
      },
      pricing: { is_custom: true, contact_sales: true, monthly: null, quarterly: null, yearly: null }
    }
  ],
  email_packs: [
    { credits: 10000, price: 20.0, currency: "USD", formatted_price: "$20", validity_months: 12 },
    { credits: 50000, price: 80.0, currency: "USD", formatted_price: "$80", validity_months: 12 },
    { credits: 100000, price: 120.0, currency: "USD", formatted_price: "$120", validity_months: 12 },
    { credits: 500000, price: 450.0, currency: "USD", formatted_price: "$450", validity_months: 12 }
  ],
  addons: [
    { addon_key: "EXTRA_DOMAIN", name: "Custom Sending Domain", description: "Add 1 additional email sending domain with custom DNS & tracking", price: 5.0, currency: "USD", billing_interval: "MONTHLY", unit: "per month", applicable_plan: null, formatted_price: "$5" },
    { addon_key: "EXTRA_USER", name: "Extra Team Member", description: "Add 1 additional team member to your workspace", price: 8.0, currency: "USD", billing_interval: "MONTHLY", unit: "per month", applicable_plan: null, formatted_price: "$8" },
    { addon_key: "ADS_MANAGER_GROWTH", name: "Ads Manager on Growth plan", description: "Full access to Ads Manager on the Growth plan", price: 25.0, currency: "USD", billing_interval: "MONTHLY", unit: "per month", applicable_plan: "Growth", formatted_price: "$25" },
    { addon_key: "DEDICATED_IP", name: "Dedicated Sending IP", description: "Exclusive IP address for custom email sending reputation", price: 60.0, currency: "USD", billing_interval: "MONTHLY", unit: "per month", applicable_plan: null, formatted_price: "$60" },
    { addon_key: "EMAIL_VERIFICATION", name: "Email Verification", description: "Verify email addresses before sending", price: 0.0, currency: "USD", billing_interval: "MONTHLY", unit: "per check", applicable_plan: null, formatted_price: "$0.00" }
  ],
  whatsapp_rate_card: [
    { feature_type: "WHATSAPP_MARKETING", category: "marketing", rate_per_message: 0.01, currency: "USD", description: "WhatsApp Marketing conversation" },
    { feature_type: "WHATSAPP_UTILITY", category: "utility", rate_per_message: 0.0047, currency: "USD", description: "WhatsApp Utility message" },
    { feature_type: "WHATSAPP_AUTHENTICATION", category: "authentication", rate_per_message: 0.0047, currency: "USD", description: "WhatsApp Authentication OTP" },
    { feature_type: "WHATSAPP_SERVICE", category: "service", rate_per_message: 0.0047, currency: "USD", description: "WhatsApp Service  replies (after 1,000 free a month)" }
  ],
  rules: {
    free_service_messages_monthly: 1000,
    inbound_messages_free: true,
    email_pack_validity_months: 12,
    free_whatsapp_bonus_validity_days: 90
  }
};

export function detectDefaultCurrency(): Currency {
  try {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const currParam = params.get('currency')?.toUpperCase();
      if (currParam === 'USD' || currParam === 'INR') {
        return currParam as Currency;
      }
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      if (tz.toLowerCase().includes('kolkata') || tz.toLowerCase().includes('calcutta') || tz.toLowerCase().includes('india')) {
        return 'INR';
      }
      const lang = (navigator.languages && navigator.languages[0]) || navigator.language || '';
      if (lang.toLowerCase().includes('in')) {
        return 'INR';
      }
    }
  } catch {
    // fallback
  }
  return 'USD';
}

export function getPlanFeatures(plan: ApiPlanDto, currency: Currency): string[] {
  const num = (n: number) => n.toLocaleString(currency === 'USD' ? 'en-US' : 'en-IN');
  const formatLimitValue = (value: number | string | undefined, fallback = '—'): string => {
    if (value === undefined || value === null || value === '') return fallback;
    if (typeof value === 'number') return num(value);
    const str = String(value);
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  const features: string[] = [];
  const emailsCount = typeof plan.allowances.emails_per_month === 'number'
    ? `Free ${num(plan.allowances.emails_per_month)} emails included`
    : 'Custom email quota';
  features.push(emailsCount);

  if (plan.allowances.whatsapp_included.description) {
    features.push(plan.allowances.whatsapp_included.description);
  }

  if (typeof plan.limits.contacts === 'number') {
    features.push(`${num(plan.limits.contacts)} contacts`);
  } else {
    features.push('Custom contact limits');
  }

  if (typeof plan.limits.users === 'number') {
    features.push(`${plan.limits.users} Team Member${plan.limits.users > 1 ? 's' : ''}`);
  } else {
    features.push(`${formatLimitValue(plan.limits.users, 'Unlimited')} Team Members`);
  }

  if (typeof plan.limits.sender_emails === 'number') {
    features.push(`${num(plan.limits.sender_emails)} ${plan.limits.sender_emails === 1 ? 'Mailbox' : 'Mailboxes'}`);
  } else if (plan.limits.sender_emails) {
    features.push(`${formatLimitValue(plan.limits.sender_emails)} Mailboxes`);
  }

  if (plan.slug === 'free') {
    features.push('Email & WhatsApp campaigns', 'Shared WhatsApp inbox', '1 signup form');
  } else if (plan.slug === 'starter') {
    features.push('Everything in Free', 'Basic segments & reports', '1 drip sequence', '1 chatbot');
  } else if (plan.slug === 'growth') {
    features.push('Custom tracking domain', 'Everything in Starter', '5 cross-channel workflows', '10 drip sequences, 5 chatbots', 'Commerce: products, inventory, orders', 'API access');
  } else if (plan.slug === 'pro') {
    features.push('Custom tracking domain', 'Everything in Growth', 'Ads Manager & lead forms', 'Unlimited workflows & chatbots', 'Priority support');
  } else if (plan.slug === 'enterprise') {
    features.push('Custom tracking domain', 'Negotiated WhatsApp rates', 'Dedicated account manager', 'Custom onboarding & SLA');
  }

  return features;
}

export const PRICING_API_URL = 'https://api.sit.onedigilta.in/api/pricing';

const pricingApiCache = new Map<Currency, ApiPricingResponse>();

function extractPricingPayload(rawData: unknown): ApiPricingResponse | null {
  if (!rawData || typeof rawData !== 'object') return null;
  const candidate = rawData as Record<string, unknown>;
  if (Array.isArray(candidate.plans) && candidate.plans.length > 0) {
    return rawData as ApiPricingResponse;
  }
  if (
    candidate.data &&
    typeof candidate.data === 'object' &&
    Array.isArray((candidate.data as Record<string, unknown>).plans) &&
    ((candidate.data as Record<string, unknown>).plans as unknown[]).length > 0
  ) {
    return candidate.data as ApiPricingResponse;
  }
  return null;
}

export function usePricingData(currency: Currency): {
  data: ApiPricingResponse | null;
  isLoading: boolean;
  isUsingFallback: boolean;
} {
  const [data, setData] = useState<ApiPricingResponse | null>(
    () => pricingApiCache.get(currency) ?? null
  );
  const [isLoading, setIsLoading] = useState<boolean>(
    () => !pricingApiCache.has(currency)
  );
  const [isUsingFallback, setIsUsingFallback] = useState<boolean>(false);

  useEffect(() => {
    const cached = pricingApiCache.get(currency);
    if (cached) {
      setData(cached);
      setIsLoading(false);
      setIsUsingFallback(false);
      return;
    }

    let isCancelled = false;
    let didTimeout = false;
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => {
      didTimeout = true;
      controller.abort();
    }, 8000);

    const fetchPricing = async () => {
      setData(null);
      setIsLoading(true);
      setIsUsingFallback(false);

      const fallback = currency === 'USD' ? INITIAL_USD_DATA : INITIAL_INR_DATA;

      try {
        const response = await fetch(`${PRICING_API_URL}?currency=${currency}`, {
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error(`Pricing API returned HTTP ${response.status}`);
        }

        const rawJson: unknown = await response.json();
        const parsed = extractPricingPayload(rawJson);

        if (!parsed) {
          throw new Error('Pricing API returned an invalid or empty payload');
        }

        const normalized: ApiPricingResponse = {
          ...fallback,
          ...parsed,
          discounts: parsed.discounts ?? fallback.discounts,
          email_packs: Array.isArray(parsed.email_packs) && parsed.email_packs.length > 0
            ? parsed.email_packs
            : fallback.email_packs,
          addons: Array.isArray(parsed.addons) ? parsed.addons : fallback.addons,
          whatsapp_rate_card: Array.isArray(parsed.whatsapp_rate_card) && parsed.whatsapp_rate_card.length > 0
            ? parsed.whatsapp_rate_card
            : fallback.whatsapp_rate_card,
          rules: parsed.rules ?? fallback.rules
        };

        if (!isCancelled) {
          pricingApiCache.set(currency, normalized);
          setData(normalized);
          setIsUsingFallback(false);
        }
      } catch (err) {
        if (isCancelled && !didTimeout) {
          return;
        }
        console.warn('Pricing API fetch failed, using fallback data:', err);
        if (!isCancelled) {
          setData(fallback);
          setIsUsingFallback(true);
        }
      } finally {
        window.clearTimeout(timeoutId);
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    };

    fetchPricing();

    return () => {
      isCancelled = true;
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, [currency]);

  return { data, isLoading, isUsingFallback };
}
