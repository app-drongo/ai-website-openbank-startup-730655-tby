'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Shield, Zap, CheckCircle } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_PROCESS = {
  title: 'Simple Integration Process',
  subtitle: 'Get started with our open banking APIs in three straightforward steps',
  ctaText: 'Start Integration',
  ctaHref: '/signup',
  steps: [
    {
      number: '01',
      title: 'API Registration',
      description:
        'Register your application and receive secure API credentials with enterprise-grade authentication protocols.',
      duration: '5 minutes',
    },
    {
      number: '02',
      title: 'Sandbox Testing',
      description:
        'Test all endpoints in our comprehensive sandbox environment with real-world scenarios and compliance validation.',
      duration: '1-2 days',
    },
    {
      number: '03',
      title: 'Production Deployment',
      description:
        'Deploy to production with full monitoring, support, and access to our complete financial ecosystem.',
      duration: 'Same day',
    },
  ],
} as const;

type ProcessProps = Partial<typeof DEFAULT_PROCESS>;

export default function Process(props: ProcessProps) {
  const config = { ...DEFAULT_PROCESS, ...props };
  const navigate = useSmartNavigation();

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="process" className="bg-muted/30 text-foreground py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid gap-8 lg:gap-12 mb-16">
          {config.steps.map((step, idx) => (
            <div key={idx} className="relative">
              {/* Connection Line */}
              {idx < config.steps.length - 1 && (
                <div className="hidden lg:block absolute left-1/2 top-32 w-px h-16 bg-border transform -translate-x-1/2" />
              )}

              <Card className="bg-card border-border hover:shadow-lg transition-all duration-300">
                <CardContent className="p-8 lg:p-12">
                  <div className="grid lg:grid-cols-12 gap-8 items-center">
                    {/* Step Number & Icon */}
                    <div className="lg:col-span-2 flex flex-col items-center lg:items-start">
                      <div className="flex items-center justify-center w-16 h-16 bg-primary text-primary-foreground rounded-full text-2xl font-bold mb-4">
                        <span data-editable={`steps[${idx}].number`}>{step.number}</span>
                      </div>
                      <div className="text-primary">
                        {idx === 0 && <Shield className="h-8 w-8" />}
                        {idx === 1 && <Zap className="h-8 w-8" />}
                        {idx === 2 && <CheckCircle className="h-8 w-8" />}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="lg:col-span-8 text-center lg:text-left">
                      <div className="flex items-center justify-center lg:justify-start gap-4 mb-4">
                        <h3 className="text-2xl lg:text-3xl font-semibold">
                          <span data-editable={`steps[${idx}].title`}>{step.title}</span>
                        </h3>
                        <Badge variant="secondary" className="bg-accent text-accent-foreground">
                          <span data-editable={`steps[${idx}].duration`}>{step.duration}</span>
                        </Badge>
                      </div>
                      <p className="text-lg text-muted-foreground leading-relaxed">
                        <span data-editable={`steps[${idx}].description`}>{step.description}</span>
                      </p>
                    </div>

                    {/* Arrow */}
                    <div className="lg:col-span-2 flex justify-center lg:justify-end">
                      {idx < config.steps.length - 1 && (
                        <div className="text-muted-foreground rotate-90 lg:rotate-0">
                          <ArrowRight className="h-6 w-6" />
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8 lg:p-12 max-w-2xl mx-auto">
            <h3 className="text-2xl lg:text-3xl font-semibold mb-4">
              Ready to Transform Your Financial Services?
            </h3>
            <p className="text-muted-foreground mb-8 text-lg">
              Join leading financial institutions already building with our enterprise-grade APIs.
            </p>
            <Button
              size="lg"
              onClick={handleCTAClick}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-lg font-semibold group"
            >
              <span data-editable="ctaText">{config.ctaText}</span>
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
