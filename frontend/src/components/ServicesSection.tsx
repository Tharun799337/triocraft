import React from 'react';
import { SERVICES } from '../data/services';
import { 
  Globe, 
  FileText, 
  Bot, 
  Cpu, 
  LayoutDashboard, 
  Puzzle, 
  Sparkles, 
  Server, 
  ArrowRight,
  Zap
} from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  Globe,
  FileText,
  Bot,
  Cpu,
  LayoutDashboard,
  Puzzle,
  Sparkles,
  Server
};

export const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-clay-ink/10 border border-clay/30 text-xs font-mono text-muted">
            <Zap className="w-3.5 h-3.5 text-clay-ink" />
            <span>Specialized Capabilities</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-forest tracking-tight">
            Comprehensive <span className="text-gradient-earth">Client Services</span>
          </h2>

          <p className="text-sm sm:text-base text-muted leading-relaxed">
            Delivering high-ROI software engineering for startups, founders, and enterprises.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service) => {
            const Icon = iconMap[service.iconName] || Sparkles;

            return (
              <div
                key={service.id}
                className="group relative rounded-3xl glass-card-luxury p-6 border border-linen/10 hover:border-clay/40 transition-all duration-300 flex flex-col justify-between bg-forest-deep"
              >
                <div>
                  <div className="w-11 h-11 rounded-2xl bg-clay-ink/15 border border-clay/30 text-sand flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="text-base font-bold text-linen group-hover:text-sand transition-colors mb-2">
                    {service.title}
                  </h3>

                  <p className="text-xs text-sand leading-relaxed mb-4">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-linen/5">
                  <div className="p-3 rounded-xl bg-forest-deep/40 border border-linen/5 space-y-1">
                    <div className="text-[10px] uppercase font-mono text-sand font-semibold">
                      ROI Benefit
                    </div>
                    <div className="text-xs text-sand">
                      {service.businessBenefit}
                    </div>
                  </div>

                  <a
                    href="#terminal"
                    className="w-full inline-flex items-center justify-between px-3.5 py-2 rounded-xl bg-linen/5 hover:bg-clay-ink/15 text-xs font-mono text-sand hover:text-linen transition-colors cursor-pointer border border-linen/5 hover:border-clay/30"
                  >
                    <span>Get a Free Quote</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
