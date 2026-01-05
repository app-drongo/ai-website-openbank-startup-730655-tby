'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Github, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  brandName: 'OpenBank',
  tagline: 'Unlock the future of finance with secure, seamless open banking APIs',
  copyright: '© 2024 OpenBank Startup. All rights reserved.',
  productLinks: [
    { title: 'API Documentation', href: '/docs' },
    { title: 'Developer Portal', href: '/developers' },
    { title: 'Sandbox', href: '/sandbox' },
  ],
  companyLinks: [
    { title: 'About Us', href: '/about' },
    { title: 'Careers', href: '/careers' },
    { title: 'Blog', href: '/blog' },
  ],
  resourceLinks: [
    { title: 'Support Center', href: '/support' },
    { title: 'API Status', href: '/status' },
    { title: 'Community', href: '/community' },
  ],
  legalLinks: [
    { title: 'Privacy Policy', href: '/privacy' },
    { title: 'Terms of Service', href: '/terms' },
    { title: 'Compliance', href: '/compliance' },
  ],
  contactInfo: {
    email: 'hello@openbank.dev',
    phone: '+1 (555) 123-4567',
    address: '123 Financial District, San Francisco, CA 94105',
  },
  socialLinks: {
    github: 'https://github.com/openbank',
    twitter: 'https://twitter.com/openbank',
    linkedin: 'https://linkedin.com/company/openbank',
  },
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleLinkClick = (href: string) => {
    navigate(href);
  };

  const handleSocialClick = (url: string) => {
    if (typeof window !== 'undefined') {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <footer id="footer" className="bg-muted/30 border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-6">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <div className="mb-4">
                <h3 className="text-2xl font-bold text-foreground">
                  <span data-editable="brandName">{config.brandName}</span>
                </h3>
              </div>
              <p className="text-muted-foreground mb-6 max-w-md leading-relaxed">
                <span data-editable="tagline">{config.tagline}</span>
              </p>

              {/* Social Links */}
              <div className="flex items-center gap-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleSocialClick(config.socialLinks.github)}
                  data-editable-href="socialLinks.github"
                  data-href={config.socialLinks.github}
                  className="h-10 w-10 p-0 hover:bg-accent"
                >
                  <Github className="h-5 w-5" />
                  <span className="sr-only">GitHub</span>
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleSocialClick(config.socialLinks.twitter)}
                  data-editable-href="socialLinks.twitter"
                  data-href={config.socialLinks.twitter}
                  className="h-10 w-10 p-0 hover:bg-accent"
                >
                  <Twitter className="h-5 w-5" />
                  <span className="sr-only">Twitter</span>
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleSocialClick(config.socialLinks.linkedin)}
                  data-editable-href="socialLinks.linkedin"
                  data-href={config.socialLinks.linkedin}
                  className="h-10 w-10 p-0 hover:bg-accent"
                >
                  <Linkedin className="h-5 w-5" />
                  <span className="sr-only">LinkedIn</span>
                </Button>
              </div>
            </div>

            {/* Product Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Product</h4>
              <ul className="space-y-3">
                {config.productLinks.map((link, idx) => (
                  <li key={idx}>
                    <Button
                      variant="ghost"
                      onClick={() => handleLinkClick(link.href)}
                      data-editable-href={`productLinks[${idx}].href`}
                      data-href={link.href}
                      className="h-auto p-0 text-muted-foreground hover:text-foreground justify-start font-normal"
                    >
                      <span data-editable={`productLinks[${idx}].title`}>{link.title}</span>
                    </Button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-3">
                {config.companyLinks.map((link, idx) => (
                  <li key={idx}>
                    <Button
                      variant="ghost"
                      onClick={() => handleLinkClick(link.href)}
                      data-editable-href={`companyLinks[${idx}].href`}
                      data-href={link.href}
                      className="h-auto p-0 text-muted-foreground hover:text-foreground justify-start font-normal"
                    >
                      <span data-editable={`companyLinks[${idx}].title`}>{link.title}</span>
                    </Button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Resources</h4>
              <ul className="space-y-3">
                {config.resourceLinks.map((link, idx) => (
                  <li key={idx}>
                    <Button
                      variant="ghost"
                      onClick={() => handleLinkClick(link.href)}
                      data-editable-href={`resourceLinks[${idx}].href`}
                      data-href={link.href}
                      className="h-auto p-0 text-muted-foreground hover:text-foreground justify-start font-normal"
                    >
                      <span data-editable={`resourceLinks[${idx}].title`}>{link.title}</span>
                    </Button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Legal */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Contact</h4>
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  <span data-editable="contactInfo.email">{config.contactInfo.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  <span data-editable="contactInfo.phone">{config.contactInfo.phone}</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span data-editable="contactInfo.address">{config.contactInfo.address}</span>
                </div>
              </div>

              <h5 className="font-medium text-foreground mb-3 text-sm">Legal</h5>
              <ul className="space-y-2">
                {config.legalLinks.map((link, idx) => (
                  <li key={idx}>
                    <Button
                      variant="ghost"
                      onClick={() => handleLinkClick(link.href)}
                      data-editable-href={`legalLinks[${idx}].href`}
                      data-href={link.href}
                      className="h-auto p-0 text-sm text-muted-foreground hover:text-foreground justify-start font-normal"
                    >
                      <span data-editable={`legalLinks[${idx}].title`}>{link.title}</span>
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <Separator className="mb-6" />
        <div className="pb-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              <span data-editable="copyright">{config.copyright}</span>
            </p>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <span>Built with</span>
              <span className="text-red-500">♥</span>
              <span>for the financial ecosystem</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
