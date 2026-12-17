import React from 'react';
import { Link } from 'react-router-dom';
import type { Service } from '../types';
import { 
  Globe, 
  FileText, 
  Bot, 
  Cpu, 
  LayoutDashboard, 
  Puzzle, 
  Sparkles, 
  Server, 
  CheckCircle2, 
  ArrowRight,
  Zap
} from 'lucide-react';
import { Button } from './Button';

interface ServiceCardProps {
  service: Service;
}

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

export const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  const IconComponent = iconMap[service.iconName] || Sparkles;

  return (
    <div className="relative flex flex-col rounded-2xl glass-card p-6 md:p-8 bg-linen/95 border border-line/90 hover:border-sage transition-all duration-300 shadow-card-3d">
      {/* Popular Badge */}
      {service.popular && (
        <div className="absolute top-4 right-4 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-sage-tint text-sage-ink border border-sand shadow-2xs font-mono">
          <Zap className="w-3 h-3 text-sage-ink" />
          High Demand
        </div>
      )}

      {/* Icon */}
      <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-sage-tint border border-sand text-sage-ink mb-6 shadow-sm">
        <IconComponent className="w-6 h-6" />
      </div>

      {/* Header */}
      <h3 className="text-xl font-bold font-display text-forest mb-2.5">
        {service.title}
      </h3>
      
      <p className="text-sm text-muted leading-relaxed mb-4">
        {service.shortDescription}
      </p>

      {/* Business Benefit Box */}
      <div className="p-3.5 rounded-xl bg-panel border border-line mb-5">
        <div className="text-[11px] uppercase tracking-wider font-semibold text-sage-ink mb-1 font-mono">
          Business Benefit
        </div>
        <p className="text-xs text-forest leading-relaxed font-medium">
          {service.businessBenefit}
        </p>
      </div>

      {/* Deliverables */}
      <div className="mb-6 flex-1">
        <div className="text-xs font-semibold text-muted mb-2.5">
          Key Deliverables:
        </div>
        <ul className="space-y-2">
          {service.deliverables.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2 text-xs text-muted leading-normal">
              <CheckCircle2 className="w-3.5 h-3.5 text-sage-ink shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Tech Stack */}
      <div className="pt-4 border-t border-line mb-6">
        <div className="flex flex-wrap gap-1.5">
          {service.techStack.map((tech, idx) => (
            <span
              key={idx}
              className="text-[10px] font-mono px-2 py-0.5 rounded bg-panel text-forest border border-line"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* CTA Button */}
      <Link to={`/contact?service=${service.id}`} className="block">
        <Button
          variant="secondary"
          size="md"
          className="w-full hover:border-sage justify-between"
          icon={ArrowRight}
        >
          Enquire About This
        </Button>
      </Link>
    </div>
  );
};
