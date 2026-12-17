import React from 'react';
import { Search, PenTool, Code2, Rocket, ArrowRight } from 'lucide-react';

const steps = [
  {
    step: '01',
    title: 'Discovery & Consultation',
    desc: 'We analyze your business goals, target audience, competitors, and technical requirements to build an airtight execution roadmap.',
    icon: Search,
    color: 'text-sage-ink',
    border: 'border-sage/30',
    bg: 'bg-sage/10',
  },
  {
    step: '02',
    title: 'Creative Design & Prototyping',
    desc: 'Crafting conversion-optimized UI/UX designs, brand assets, and interactive clickable prototypes tailored for maximum engagement.',
    icon: PenTool,
    color: 'text-clay-ink',
    border: 'border-sand',
    bg: 'bg-clay-tint',
  },
  {
    step: '03',
    title: 'Development & AI Integration',
    desc: 'Engineering scalable full-stack applications, real-time AI chatbots, payment systems, and robust database architectures.',
    icon: Code2,
    color: 'text-sage-ink',
    border: 'border-sand',
    bg: 'bg-sage-tint',
  },
  {
    step: '04',
    title: 'Launch, Marketing & Scaling',
    desc: 'Seamless deployment, performance monitoring, SEO indexing, viral influencer campaigns, and continuous revenue scaling.',
    icon: Rocket,
    color: 'text-sage-ink',
    border: 'border-sand',
    bg: 'bg-sage-tint',
  },
];

export const HowWeDoIt: React.FC = () => {
  return (
    <section id="how-we-do-it" className="py-20 sm:py-28 bg-linen w-full border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading (Raiseup "How we do it" Style) */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold tracking-widest text-sage-ink uppercase">
            ✦ PROVEN WORKFLOW
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-forest mt-2">
            How We Do It
          </h2>
          <p className="mt-4 text-muted text-sm sm:text-base leading-relaxed">
            Trio Craft is a team of dedicated specialists working to bring notable and successful digital stories to brands, institutions, and personalities.
          </p>
        </div>

        {/* 4 Steps Process Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="card-hover-smooth card-shine p-8 rounded-3xl bg-linen border border-line/90 shadow-sm relative group flex flex-col justify-between hover:border-sage transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-display font-black text-3xl sm:text-4xl text-sage-ink group-hover:text-clay-ink transition-colors">
                      {item.step}
                    </span>
                    <div className={`w-12 h-12 rounded-2xl ${item.bg} ${item.border} border flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <Icon className={`w-6 h-6 ${item.color}`} />
                    </div>
                  </div>

                  <h3 className="font-display font-bold text-lg text-forest mb-3 group-hover:text-clay-ink transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-line/70 flex items-center gap-1.5 text-xs font-bold text-clay-ink group-hover:text-clay-ink transition-colors">
                  <span>Phase {item.step}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
