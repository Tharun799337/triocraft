import { Link } from 'react-router-dom';
import { ArrowRight, Zap, ShieldCheck } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 sm:py-28 bg-linen w-full border-b border-line relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Visual Circular Character Feature (Raiseup Style) */}
          <div className="lg:col-span-5 relative flex justify-center">
            {/* Warm Yellow/Amber Circular Backdrop */}
            <div className="w-[320px] h-[320px] sm:w-[400px] sm:h-[400px] rounded-full bg-gradient-to-tr from-clay-ink via-clay-ink to-clay-ink relative flex items-center justify-center p-4 shadow-2xl">
              
              {/* Inner Decorative Circle */}
              <div className="w-full h-full rounded-full border-4 border-linen/60 flex flex-col items-center justify-center text-center p-6 bg-gradient-to-br from-linen/90 via-clay-tint/90 to-linen/90 backdrop-blur-sm">
                
                <div className="w-24 h-24 rounded-3xl bg-linen/95 shadow-xl border border-sand/60 flex items-center justify-center p-3 mb-3 group hover:scale-105 transition-transform">
                  <img
                    src="/triocraft-emblem.png"
                    alt="TrioCraft Official Emblem"
                    className="w-full h-full object-contain drop-shadow-md"
                  />
                </div>

                <h3 className="font-display font-medium text-2xl sm:text-3xl text-forest tracking-tight">
                  Trio<span className="text-clay-ink font-semibold">Craft</span>
                </h3>
                <p className="text-[11px] sm:text-xs font-semibold text-clay-ink uppercase tracking-[0.2em] mt-1">
                  Design &amp; Development
                </p>

                <p className="text-xs text-muted mt-3 max-w-[220px]">
                  Engineered with perfection for ambitious businesses, festivals &amp; founders worldwide.
                </p>
              </div>

              {/* Floating Badge 1 */}
              <div className="absolute -bottom-4 -left-4 bg-linen px-4 py-3 rounded-2xl shadow-xl border border-line flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-sage-tint flex items-center justify-center text-sage-ink">
                  <Zap className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="text-base font-bold text-forest">100%</div>
                  <div className="text-[10px] text-muted font-semibold uppercase">Commitment</div>
                </div>
              </div>

              {/* Floating Badge 2 */}
              <div className="absolute -top-4 -right-4 bg-linen px-4 py-3 rounded-2xl shadow-xl border border-line flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-sage-tint flex items-center justify-center text-sage-ink">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="text-base font-bold text-forest">Verified</div>
                  <div className="text-[10px] text-muted font-semibold uppercase">Architecture</div>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: About Details (Raiseup Style) */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <span className="text-xs font-mono font-bold tracking-widest text-clay-ink uppercase">
              ✦ ABOUT TRIO CRAFT
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-forest mt-2 leading-tight">
              Crafting High-Performance Digital Experiences That Drive Growth
            </h2>

            <p className="mt-5 text-sm sm:text-base text-muted leading-relaxed">
              Our solution delivery style enables brands to hear from their customers, engage with relevant audiences, and enhance revenue opportunities at every level by integrating digital brand strategy, custom engineering, and AI automation into everything we do.
            </p>

            <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
              In order to provide demonstrable outcomes for all of our clients, we strategize to create digital solutions that are driven by a combination of consultative strategy, modern technology tactics, incredibly creative concepts, and cutting-edge engineering.
            </p>

            {/* Counter Metrics Cards */}
            <div className="mt-8 grid grid-cols-2 gap-4 max-w-sm w-full">
              <div className="p-4 rounded-xl bg-linen border border-line shadow-sm text-left">
                <div className="text-2xl sm:text-3xl font-display font-extrabold text-forest">
                  24<span className="text-sage-ink">/7</span>
                </div>
                <div className="text-xs text-muted font-medium mt-1">Rapid Support</div>
              </div>

              <div className="p-4 rounded-xl bg-linen border border-line shadow-sm text-left">
                <div className="text-2xl sm:text-3xl font-display font-extrabold text-forest">
                  10<span className="text-sage-ink">X</span>
                </div>
                <div className="text-xs text-muted font-medium mt-1">Client ROI Driven</div>
              </div>
            </div>

            {/* CTA Link */}
            <div className="mt-8">
              <Link
                to="/contact"
                className="btn-brand px-8 py-3.5 rounded-full text-xs uppercase tracking-wider font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
