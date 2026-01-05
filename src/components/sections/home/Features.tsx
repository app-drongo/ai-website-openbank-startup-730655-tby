'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Shield, Zap, Globe, Lock, Code, Users } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FEATURES = {
  title: 'Enterprise-Grade Open Banking Infrastructure',
  subtitle: 'Built for developers, trusted by financial institutions worldwide',
  ctaText: 'Start Building Today',
  ctaHref: '/get-started',
  features: [
    {
      title: 'Bank-Grade Security',
      description:
        'End-to-end encryption, PCI DSS compliance, and multi-layer security protocols protect every transaction and data exchange.',
      badge: 'Security First',
    },
    {
      title: 'Lightning-Fast APIs',
      description:
        'Sub-100ms response times with 99.99% uptime SLA. Built on modern infrastructure that scales with your business needs.',
      badge: 'Performance',
    },
    {
      title: 'Global Compliance',
      description:
        'Pre-built compliance for PSD2, Open Banking UK, CDR Australia, and emerging regulations across 40+ countries.',
      badge: 'Regulatory Ready',
    },
    {
      title: 'Advanced Encryption',
      description:
        'Military-grade AES-256 encryption with OAuth 2.0 and OpenID Connect. Your data remains secure at every touchpoint.',
      badge: 'Encrypted',
    },
    {
      title: 'Developer-First APIs',
      description:
        'RESTful APIs with comprehensive SDKs, interactive documentation, and sandbox environments for rapid integration.',
      badge: 'Developer Tools',
    },
    {
      title: 'Enterprise Support',
      description:
        '24/7 dedicated support team with SLA guarantees, technical account managers, and priority issue resolution.',
      badge: 'Support',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };
  const navigate = useSmartNavigation();

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="features" className="bg-background text-foreground py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 tracking-tight">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
          {config.features.map((feature, idx) => (
            <Card
              key={idx}
              className="bg-card text-card-foreground border-border hover:shadow-lg transition-all duration-300 group"
            >
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    {idx === 0 && <Shield className="h-6 w-6" />}
                    {idx === 1 && <Zap className="h-6 w-6" />}
                    {idx === 2 && <Globe className="h-6 w-6" />}
                    {idx === 3 && <Lock className="h-6 w-6" />}
                    {idx === 4 && <Code className="h-6 w-6" />}
                    {idx === 5 && <Users className="h-6 w-6" />}
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    <span data-editable={`features[${idx}].badge`}>{feature.badge}</span>
                  </Badge>
                </div>
                <h3 className="text-xl font-semibold mb-2">
                  <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                </h3>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-muted-foreground leading-relaxed">
                  <span data-editable={`features[${idx}].description`}>{feature.description}</span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="inline-flex flex-col sm:flex-row gap-4 items-center">
            <Button
              size="lg"
              onClick={handleCTAClick}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 text-lg font-semibold"
            >
              <span data-editable="ctaText">{config.ctaText}</span>
            </Button>
            <p className="text-sm text-muted-foreground">
              Free sandbox • No credit card required • 5-minute setup
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
