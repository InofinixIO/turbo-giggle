import React, { useState } from 'react';
import {
  Check,
  ArrowRight,
  Calculator
} from 'lucide-react';
import { ModalType } from '../../types';
import { useRouter } from '../../router/RouterContext';
import {
  ApiPlanDto,
  Currency,
  detectDefaultCurrency,
  getPlanFeatures,
  usePricingData
} from '../../data/pricingData';

interface PricingSectionProps {
  onOpenModal: (type: ModalType) => void;
}

const HOME_PLAN_SLUGS = ['starter', 'growth', 'pro'] as const;
type HomePlanSlug = (typeof HOME_PLAN_SLUGS)[number];

export const PricingSection: React.FC<PricingSectionProps> = ({ onOpenModal }) => {
  const { navigate } = useRouter();
  const [currency, setCurrency] = useState<Currency>(detectDefaultCurrency);
  const [selectedPlan, setSelectedPlan] = useState<HomePlanSlug>('growth');
  const [contactsSlider, setContactsSlider] = useState(10000);
  const [activeTab, setActiveTab] = useState<'plans' | 'calculator'>('plans');

  const { data: pricingData, isLoading } = usePricingData(currency);
  const resolvedCurrency = pricingData?.currency === 'USD' || pricingData?.currency === 'INR'
    ? (pricingData.currency as Currency)
    : currency;
  const locale = resolvedCurrency === 'USD' ? 'en-US' : 'en-IN';
  const currencySymbol = pricingData?.currency_symbol || (resolvedCurrency === 'USD' ? '$' : '₹');

  const plans = HOME_PLAN_SLUGS
    .map((slug) => pricingData?.plans.find((p) => p.slug === slug))
    .filter((p): p is ApiPlanDto => Boolean(p));

  const starterPlan = plans.find((p) => p.slug === 'starter');
  const growthPlan = plans.find((p) => p.slug === 'growth');
  const proPlan = plans.find((p) => p.slug === 'pro');

  const formatNum = (val: number | string | undefined): string => {
    if (val === undefined || val === null || val === '') return '—';
    if (typeof val === 'number') return val.toLocaleString(locale);
    const str = String(val);
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  // Comparison capabilities aligned with PricingPage.tsx
  const capabilities = [
    {
      name: 'Contacts Included',
      starter: formatNum(starterPlan?.limits.contacts),
      growth: formatNum(growthPlan?.limits.contacts),
      pro: formatNum(proPlan?.limits.contacts)
    },
    {
      name: 'Emails Included / mo',
      starter: formatNum(starterPlan?.allowances.emails_per_month),
      growth: formatNum(growthPlan?.allowances.emails_per_month),
      pro: formatNum(proPlan?.allowances.emails_per_month)
    },
    {
      name: 'Team Members',
      starter: formatNum(starterPlan?.limits.users),
      growth: formatNum(growthPlan?.limits.users),
      pro: formatNum(proPlan?.limits.users)
    },
    {
      name: 'Custom Sending Domains',
      starter: formatNum(starterPlan?.limits.domains),
      growth: formatNum(growthPlan?.limits.domains),
      pro: formatNum(proPlan?.limits.domains)
    },
    { name: 'Custom Tracking Domain', starter: false, growth: true, pro: true },
    { name: 'Email & WhatsApp Campaigns', starter: true, growth: true, pro: true },
    { name: 'Shared WhatsApp Inbox', starter: true, growth: true, pro: true },
    { name: 'Drip Sequences', starter: '1', growth: '10', pro: 'Unlimited' },
    { name: 'ChatBot & Flows (beta)', starter: '1', growth: '5', pro: 'Unlimited' },
    { name: 'Cross-Channel Workflows', starter: false, growth: '5', pro: 'Unlimited' },
    { name: 'Segments & Audience Reports', starter: 'Basic', growth: true, pro: true },
    { name: 'Commerce (Products, Inventory, Store Sync)', starter: false, growth: true, pro: true },
    { name: 'Ads Manager & Lead Forms', starter: false, growth: 'Add-on', pro: true },
    { name: 'Developer API & API Reports', starter: false, growth: true, pro: true },
    { name: 'Support', starter: 'Email', growth: 'Chat', pro: 'Priority' }
  ];

  // Estimated ROI Calculation
  const estimatedEmailReach = contactsSlider * 4;
  const estimatedWaReach = Math.floor(contactsSlider * 0.4);
  const estimatedRevenueLiftUSD = Math.round(contactsSlider * 0.85);
  const estimatedRevenueLiftINR = Math.round(contactsSlider * 72);

  return (
    <section id="pricing-section" className="py-20 md:py-32 bg-white border-b border-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold mb-4">
            <Calculator className="w-3.5 h-3.5" />
            <span>Transparent Global Pricing</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight text-balance mb-4">
            More power. One platform.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed text-balance">
            Pay a simple platform fee for the features you need. Email credits and WhatsApp messages are prepaid, so you only pay for what you send.
          </p>

          {/* Currency & Mode Switcher */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200">
              <button
                onClick={() => setActiveTab('plans')}
                className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-all ${activeTab === 'plans' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
              >
                Plan Tiers
              </button>
              <button
                onClick={() => setActiveTab('calculator')}
                className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-all ${activeTab === 'calculator' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
              >
                Interactive ROI Calculator
              </button>
            </div>

            <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200">
              <button
                onClick={() => setCurrency('USD')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${currency === 'USD' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600'
                  }`}
              >
                USD ($)
              </button>
              <button
                onClick={() => setCurrency('INR')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${currency === 'INR' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-600'
                  }`}
              >
                INR (₹)
              </button>
            </div>
          </div>
        </div>

        {/* VIEW 1: PRICING CARDS */}
        {activeTab === 'plans' && (
          <div className="space-y-16 animate-in fade-in duration-300">
            {isLoading || !pricingData ? (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch" aria-busy="true" aria-label="Loading pricing plans">
                {[0, 1, 2].map((idx) => (
                  <div
                    key={idx}
                    className={`p-8 rounded-3xl border animate-pulse flex flex-col justify-between min-h-[580px] ${idx === 1 ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'}`}
                  >
                    <div>
                      <div className={`h-6 w-28 rounded-lg mb-3 ${idx === 1 ? 'bg-slate-700' : 'bg-slate-200'}`} />
                      <div className={`h-4 w-44 rounded mb-6 ${idx === 1 ? 'bg-slate-800' : 'bg-slate-100'}`} />
                      <div className={`h-10 w-36 rounded-lg mb-6 ${idx === 1 ? 'bg-slate-700' : 'bg-slate-200'}`} />
                      <div className={`h-24 w-full rounded-xl mb-6 ${idx === 1 ? 'bg-white/10' : 'bg-slate-100'}`} />
                      <div className="space-y-3">
                        {[0, 1, 2, 3, 4, 5].map((line) => (
                          <div key={line} className={`h-3.5 rounded ${idx === 1 ? 'bg-slate-800' : 'bg-slate-100'}`} />
                        ))}
                      </div>
                    </div>
                    <div className={`h-12 w-full rounded-xl mt-8 ${idx === 1 ? 'bg-slate-700' : 'bg-slate-200'}`} />
                  </div>
                ))}
              </div>
            ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
              {plans.map((plan) => {
                const slug = plan.slug as HomePlanSlug;
                const isPopular = slug === 'growth';
                const isSelected = selectedPlan === slug;
                const monthlyAmount = plan.pricing.monthly?.effective_monthly ?? 0;
                const price = `${currencySymbol}${monthlyAmount.toLocaleString(locale)}`;
                const description = plan.description;
                const features = getPlanFeatures(plan, resolvedCurrency);
                const domainsText = plan.limits.domains !== undefined && plan.limits.domains !== null
                  ? typeof plan.limits.domains === 'number'
                    ? `${plan.limits.domains} ${plan.limits.domains === 1 ? 'domain' : 'domains'}`
                    : formatNum(plan.limits.domains)
                  : null;

                return (
                  <div
                    key={plan.slug}
                    onClick={() => setSelectedPlan(slug)}
                    className={`relative p-8 rounded-3xl border transition-all flex flex-col justify-between cursor-pointer ${isPopular
                      ? `bg-slate-900 text-white shadow-2xl z-10 ${isSelected ? 'border-blue-500 ring-2 ring-blue-500/60' : 'border-slate-700 hover:border-blue-500/60'}`
                      : `bg-white text-slate-900 shadow-lg ${isSelected ? 'border-blue-500 ring-2 ring-blue-500/40 shadow-xl' : 'border-slate-200 hover:border-slate-300'}`
                      }`}
                  >
                    {isPopular && (
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-[11px] font-bold shadow-md">
                        MOST POPULAR CHOICE
                      </div>
                    )}

                    <div>
                      <div className="flex justify-between items-baseline mb-2">
                        <h3 className="text-xl font-bold">{plan.name}</h3>
                        <span className="text-xs font-semibold text-slate-400">Monthly</span>
                      </div>
                      <p className={`text-xs mb-6 leading-relaxed ${isPopular ? 'text-slate-300' : 'text-slate-500'}`}>
                        {description}
                      </p>

                      <div className="mb-6">
                        <span className="text-4xl font-extrabold tracking-tight">{price}</span>
                        <span className={`text-xs ml-1 ${isPopular ? 'text-slate-400' : 'text-slate-500'}`}>
                          / month{resolvedCurrency === 'INR' ? ' + GST' : ''}
                        </span>
                      </div>

                      <div className={`p-3 rounded-xl mb-6 text-xs space-y-1.5 ${isPopular ? 'bg-white/10' : 'bg-slate-50 border border-slate-100'}`}>
                        <div className="flex justify-between">
                          <span>Contacts:</span>
                          <span className="font-bold">{formatNum(plan.limits.contacts)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Included Emails:</span>
                          <span className="font-bold">{formatNum(plan.allowances.emails_per_month)} / mo</span>
                        </div>
                        <div className="flex justify-between">
                          <span>{domainsText ? 'Team & Domains:' : 'Team Members:'}</span>
                          <span className="font-bold">
                            {formatNum(plan.limits.users)} {Number(plan.limits.users) === 1 ? 'member' : 'members'}
                            {domainsText ? ` · ${domainsText}` : ''}
                          </span>
                        </div>
                        {plan.allowances.whatsapp_included.description && (
                          <div className={`text-[11px] font-semibold pt-0.5 ${isPopular ? 'text-emerald-400' : 'text-emerald-600'}`}>
                            {plan.allowances.whatsapp_included.description}
                          </div>
                        )}
                      </div>

                      <div className="space-y-3 mb-8">
                        <div className={`text-[11px] font-bold uppercase tracking-wider ${isPopular ? 'text-blue-300' : 'text-slate-400'}`}>
                          Included Features
                        </div>
                        {features.map((feat, idx) => (
                          <div key={idx} className="flex items-start gap-2.5 text-xs">
                            <Check className={`w-4 h-4 shrink-0 mt-0.5 ${isPopular ? 'text-blue-400' : 'text-emerald-600'}`} />
                            <span className={isPopular ? 'text-slate-200' : 'text-slate-700'}>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (isSelected) {
                          onOpenModal('start-free');
                        } else {
                          setSelectedPlan(slug);
                        }
                      }}
                      className={`w-full py-3.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${isSelected
                        ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-500/25'
                        : isPopular
                          ? 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
                          : 'bg-slate-50 hover:bg-blue-50 text-slate-800 hover:text-blue-700 border border-slate-200 hover:border-blue-300'
                        }`}
                    >
                      <span>{isSelected ? `Proceed with ${plan.name}` : `Select ${plan.name}`}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
            )}

            <div className="text-center">
              <button
                type="button"
                onClick={() => navigate(`/pricing?currency=${currency}`)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 cursor-pointer"
              >
                <span>Compare Free, Enterprise, quarterly/yearly discounts &amp; full bill calculator</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Capability Comparison Matrix */}
            <div className="bg-slate-50 rounded-3xl border border-slate-200 p-6 md:p-10 shadow-lg">
              <h3 className="text-xl font-bold text-slate-900 mb-6 text-center">
                Platform Capability Matrix
              </h3>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-400 uppercase text-[10px] tracking-wider">
                      <th className="py-3 px-4">Core Capability</th>
                      <th className="py-3 px-4 text-center">Starter</th>
                      <th className="py-3 px-4 text-center font-bold text-blue-600">Growth</th>
                      <th className="py-3 px-4 text-center">Pro</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {capabilities.map((cap, idx) => (
                      <tr key={idx} className="hover:bg-white/60">
                        <td className="py-3.5 px-4 font-semibold text-slate-800">{cap.name}</td>

                        <td className="py-3.5 px-4 text-center text-slate-600">
                          {typeof cap.starter === 'boolean' ? (
                            cap.starter ? <Check className="w-4 h-4 text-emerald-600 mx-auto" /> : '—'
                          ) : cap.starter}
                        </td>

                        <td className="py-3.5 px-4 text-center font-semibold text-blue-600 bg-blue-50/30">
                          {typeof cap.growth === 'boolean' ? (
                            cap.growth ? <Check className="w-4 h-4 text-emerald-600 mx-auto" /> : '—'
                          ) : cap.growth}
                        </td>

                        <td className="py-3.5 px-4 text-center text-slate-600">
                          {typeof cap.pro === 'boolean' ? (
                            cap.pro ? <Check className="w-4 h-4 text-emerald-600 mx-auto" /> : '—'
                          ) : cap.pro}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: INTERACTIVE ROI CALCULATOR */}
        {activeTab === 'calculator' && (
          <div className="bg-slate-50 rounded-3xl border border-slate-200 p-6 md:p-12 shadow-xl max-w-4xl mx-auto animate-in fade-in duration-300">
            <div className="text-center max-w-lg mx-auto mb-8">
              <h3 className="text-2xl font-bold text-slate-900">
                Estimate Your Revenue Lift &amp; Savings
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Slide to your approximate active customer database size to calculate estimated cross-channel reach and revenue impact.
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <div className="flex justify-between items-center text-sm font-bold text-slate-900 mb-2">
                  <span>Monthly Active Contacts:</span>
                  <span className="text-blue-600 font-mono text-lg">{contactsSlider.toLocaleString(locale)} contacts</span>
                </div>
                <input
                  type="range"
                  min="2000"
                  max="150000"
                  step="1000"
                  value={contactsSlider}
                  onChange={(e) => setContactsSlider(Number(e.target.value))}
                  className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex justify-between text-[11px] text-slate-400 mt-1 font-mono">
                  <span>{(2000).toLocaleString(locale)}</span>
                  <span>{(50000).toLocaleString(locale)}</span>
                  <span>{(100000).toLocaleString(locale)}</span>
                  <span>{(150000).toLocaleString(locale)}+</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm text-center">
                  <div className="text-xs text-slate-500 font-medium">Estimated Monthly Email Reach</div>
                  <div className="text-2xl font-black text-blue-600 mt-1">{estimatedEmailReach.toLocaleString(locale)}</div>
                  <div className="text-[10px] text-slate-400 mt-1">99.8% Inbox Guarantee</div>
                </div>

                <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm text-center">
                  <div className="text-xs text-slate-500 font-medium">Monthly WhatsApp Conversions</div>
                  <div className="text-2xl font-black text-emerald-600 mt-1">{estimatedWaReach.toLocaleString(locale)}</div>
                  <div className="text-[10px] text-slate-400 mt-1">98% Open Rate</div>
                </div>

                <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm text-center">
                  <div className="text-xs text-slate-500 font-medium">Projected Monthly Revenue Lift</div>
                  <div className="text-2xl font-black text-indigo-600 mt-1">
                    {currency === 'USD' ? `$${estimatedRevenueLiftUSD.toLocaleString('en-US')}` : `₹${estimatedRevenueLiftINR.toLocaleString('en-IN')}`}
                  </div>
                  <div className="text-[10px] text-slate-400 mt-1">Based on 14.8% average conversion</div>
                </div>
              </div>

              <div className="pt-4 text-center">
                <button
                  onClick={() => onOpenModal('start-free')}
                  className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl text-xs font-bold shadow-lg shadow-blue-500/25"
                >
                  Start Capturing Revenue with Cocoonmail
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
