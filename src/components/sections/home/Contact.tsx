'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Mail, Phone, MapPin, Send, Clock, Shield } from 'lucide-react';
import { useState } from 'react';

const DEFAULT_CONTACT = {
  title: 'Ready to Transform Your Financial Infrastructure?',
  subtitle:
    'Connect with our open banking experts to discuss your integration needs and discover how our enterprise-grade APIs can accelerate your financial innovation.',
  formTitle: 'Get Started Today',
  formSubtitle: "Tell us about your project and we'll get back to you within 24 hours",
  contactMethods: [
    {
      title: 'Email Us',
      description:
        'Reach out to our technical team for detailed discussions about your integration requirements.',
      value: 'hello@openbank.dev',
    },
    {
      title: 'Call Us',
      description:
        'Speak directly with our solutions architects about your open banking implementation.',
      value: '+1 (555) 123-4567',
    },
    {
      title: 'Visit Us',
      description: 'Meet our team at our headquarters in the heart of the financial district.',
      value: '123 Financial Plaza, Suite 500, New York, NY 10004',
    },
  ],
  features: [
    {
      title: '24/7 Support',
      description: 'Round-the-clock technical support for mission-critical financial applications',
    },
    {
      title: 'Enterprise Security',
      description: 'Bank-grade security protocols and compliance frameworks built-in',
    },
  ],
  submitText: 'Send Message',
  nameLabel: 'Full Name',
  emailLabel: 'Business Email',
  companyLabel: 'Company',
  messageLabel: 'Tell us about your project',
} as const;

type ContactProps = Partial<typeof DEFAULT_CONTACT>;

export default function Contact(props: ContactProps) {
  const config = { ...DEFAULT_CONTACT, ...props };
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Reset form
    setFormData({ name: '', email: '', company: '', message: '' });
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold mb-4">
                <span data-editable="formTitle">{config.formTitle}</span>
              </h3>
              <p className="text-muted-foreground mb-8">
                <span data-editable="formSubtitle">{config.formSubtitle}</span>
              </p>
            </div>

            {/* Contact Methods */}
            <div className="space-y-6">
              {config.contactMethods.map((method, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    {idx === 0 && <Mail className="h-6 w-6 text-primary" />}
                    {idx === 1 && <Phone className="h-6 w-6 text-primary" />}
                    {idx === 2 && <MapPin className="h-6 w-6 text-primary" />}
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">
                      <span data-editable={`contactMethods[${idx}].title`}>{method.title}</span>
                    </h4>
                    <p className="text-sm text-muted-foreground mb-2">
                      <span data-editable={`contactMethods[${idx}].description`}>
                        {method.description}
                      </span>
                    </p>
                    <p className="font-medium text-primary">
                      <span data-editable={`contactMethods[${idx}].value`}>{method.value}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Features */}
            <div className="grid sm:grid-cols-2 gap-6 pt-8">
              {config.features.map((feature, idx) => (
                <Card key={idx} className="bg-card border-border">
                  <CardContent className="p-6">
                    <div className="mb-3">
                      {idx === 0 && <Clock className="h-8 w-8 text-primary" />}
                      {idx === 1 && <Shield className="h-8 w-8 text-primary" />}
                    </div>
                    <h4 className="font-semibold mb-2">
                      <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      <span data-editable={`features[${idx}].description`}>
                        {feature.description}
                      </span>
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <Card className="bg-card border-border">
            <CardContent className="p-8">
              <form
                onSubmit={handleSubmit}
                className="space-y-6"
                data-form-id="695b8daeb2032f39049d4599"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">
                      <span data-editable="nameLabel">{config.nameLabel}</span>
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="bg-background border-input"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">
                      <span data-editable="emailLabel">{config.emailLabel}</span>
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="bg-background border-input"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="company">
                    <span data-editable="companyLabel">{config.companyLabel}</span>
                  </Label>
                  <Input
                    id="company"
                    name="company"
                    type="text"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="bg-background border-input"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">
                    <span data-editable="messageLabel">{config.messageLabel}</span>
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    className="bg-background border-input resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                      Sending...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Send className="h-4 w-4" />
                      <span data-editable="submitText">{config.submitText}</span>
                    </div>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
