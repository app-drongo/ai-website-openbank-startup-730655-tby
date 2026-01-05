'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Star, Zap, Shield } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_PRICING = {
  title: 'Enterprise-Grade Open Banking Solutions',
  subtitle:
    'Choose the perfect plan to accelerate your financial innovation with our secure, compliant API infrastructure',
  billingToggle: {
    monthly: 'Monthly',
    annual: 'Annual',
  },
  plans: [
    {
      name: 'Starter',
      description: 'Perfect for startups and small fintechs getting started with open banking',
      monthlyPrice: 99,
      annualPrice: 990,
      currency: '$',
      period: 'month',
      features: [
        'Up to 10,000 API calls/month',
        'Basic account aggregation',
        'Standard support',
        'Developer documentation',
        'Sandbox environment',
      ],
      ctaText: 'Start Free Trial',
      ctaHref: '/signup?plan=starter',
      popular: false,
    },
    {
      name: 'Professional',
      description: 'Ideal for growing companies requiring advanced features and higher limits',
      monthlyPrice: 299,
      annualPrice: 2990,
      currency: '$',
      period: 'month',
      features: [
        'Up to 100,000 API calls/month',
        'Advanced payment initiation',
        'Priority support',
        'Custom webhooks',
        'Multi-region deployment',
        'Advanced analytics',
      ],
      ctaText: 'Get Started',
      ctaHref: '/signup?plan=professional',
      popular: true,
    },
    {
      name: 'Enterprise',
      description: 'For large institutions needing maximum scale, security, and customization',
      monthlyPrice: 999,
      annualPrice: 9990,
      currency: '$',
      period: 'month',
      features: [
        'Unlimited API calls',
        'White-label solutions',
        'Dedicated support team',
        'Custom integrations',
        'SLA guarantees',
        'Advanced compliance tools',
      ],
      ctaText: 'Contact Sales',
      ctaHref: '/contact?plan=enterprise',
      popular: false,
    },
  ],
  annualDiscount: 'Save 17%',
} as const;

type PricingProps = Partial<typeof DEFAULT_PRICING>;

export default function Pricing(props: PricingProps) {
  const config = { ...DEFAULT_PRICING, ...props };
  const navigate = useSmartNavigation();
  const [isAnnual, setIsAnnual] = useState(false);

  const handlePlanSelect = (href: string) => {
    navigate(href);
  };

  const formatPrice = (monthly: number, annual: number) => {
    if (isAnnual) {
      return Math.floor(annual / 12);
    }
    return monthly;
  };

  return (
    <section id="pricing" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <span
              className={`text-sm ${!isAnnual ? 'text-foreground font-medium' : 'text-muted-foreground'}`}
            >
              <span data-editable="billingToggle.monthly">{config.billingToggle.monthly}</span>
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
                isAnnual ? 'bg-primary' : 'bg-muted'
              }`}
              role="switch"
              aria-checked={isAnnual}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-background transition-transform ${
                  isAnnual ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
            <span
              className={`text-sm ${isAnnual ? 'text-foreground font-medium' : 'text-muted-foreground'}`}
            >
              <span data-editable="billingToggle.annual">{config.billingToggle.annual}</span>
            </span>
            {isAnnual && (
              <Badge variant="secondary" className="ml-2">
                <span data-editable="annualDiscount">{config.annualDiscount}</span>
              </Badge>
            )}
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid gap-8 lg:grid-cols-3 max-w-7xl mx-auto">
          {config.plans.map((plan, idx) => (
            <Card
              key={idx}
              className={`relative bg-card text-card-foreground transition-all duration-300 hover:shadow-lg ${
                plan.popular ? 'ring-2 ring-primary scale-105' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground px-4 py-1">
                    <Star className="h-3 w-3 mr-1" />
                    Most Popular
                  </Badge>
                </div>
              )}

              <CardHeader className="text-center pb-8">
                <div className="mb-4 text-primary">
                  {idx === 0 && <Zap className="h-12 w-12 mx-auto" />}
                  {idx === 1 && <Star className="h-12 w-12 mx-auto" />}
                  {idx === 2 && <Shield className="h-12 w-12 mx-auto" />}
                </div>

                <h3 className="text-2xl font-bold mb-2">
                  <span data-editable={`plans[${idx}].name`}>{plan.name}</span>
                </h3>

                <p className="text-muted-foreground mb-6">
                  <span data-editable={`plans[${idx}].description`}>{plan.description}</span>
                </p>

                <div className="mb-6">
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl font-bold">
                      <span data-editable={`plans[${idx}].currency`}>{plan.currency}</span>
                      {formatPrice(plan.monthlyPrice, plan.annualPrice)}
                    </span>
                    <span className="text-muted-foreground ml-1">
                      /<span data-editable={`plans[${idx}].period`}>{plan.period}</span>
                    </span>
                  </div>
                  {isAnnual && (
                    <p className="text-sm text-muted-foreground mt-1">
                      Billed annually at {plan.currency}
                      {plan.annualPrice}
                    </p>
                  )}
                </div>
              </CardHeader>

              <CardContent className="pt-0">
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIdx) => (
                    <li key={featureIdx} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm">
                        <span data-editable={`plans[${idx}].features[${featureIdx}]`}>
                          {feature}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>

                <Button
                  onClick={() => handlePlanSelect(plan.ctaHref)}
                  className={`w-full ${
                    plan.popular
                      ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                      : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                  }`}
                  data-editable-href={`plans[${idx}].ctaHref`}
                  data-href={plan.ctaHref}
                >
                  <span data-editable={`plans[${idx}].ctaText`}>{plan.ctaText}</span>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground">
            Need a custom solution? Our team can build a tailored open banking infrastructure for
            your specific requirements.
          </p>
          <Button
            variant="outline"
            className="mt-4"
            onClick={() => navigate('/contact')}
            data-editable-href="customSolutionHref"
            data-href="/contact"
          >
            Talk to Our Experts
          </Button>
        </div>
      </div>
    </section>
  );
}
