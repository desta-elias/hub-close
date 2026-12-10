import { useState } from 'react';
import { TEXTILE_SPECS, type TextileSpec } from '../data/products';

function WeaveDiagram({ type }: { type: TextileSpec['weaveType'] }) {
  if (type === 'twill') {
    return (
      <svg
        viewBox="0 0 240 140"
        className="w-full h-full stroke-[#141413]/70"
        fill="none"
        aria-hidden="true"
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <line
            key={`v-${i}`}
            x1={20 + i * 18}
            y1="14"
            x2={20 + i * 18}
            y2="126"
            strokeWidth="1"
            strokeDasharray="10 6"
            strokeDashoffset={i * 4}
          />
        ))}
        {Array.from({ length: 7 }).map((_, j) => (
          <line
            key={`h-${j}`}
            x1="14"
            y1={22 + j * 16}
            x2="226"
            y2={22 + j * 16}
            strokeWidth="1"
            strokeDasharray="12 6"
            strokeDashoffset={j * 5}
          />
        ))}
      </svg>
    );
  }

  if (type === 'rib') {
    return (
      <svg
        viewBox="0 0 240 140"
        className="w-full h-full stroke-[#141413]/70"
        fill="none"
        aria-hidden="true"
      >
        {Array.from({ length: 11 }).map((_, i) => {
          const x = 22 + i * 19;
          return (
            <path
              key={i}
              d={`M ${x - 4} 16 Q ${x} 38 ${x + 4} 58 T ${x - 4} 100 T ${x + 3} 126`}
              strokeWidth="1.2"
            />
          );
        })}
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 240 140"
      className="w-full h-full stroke-[#141413]/70"
      fill="none"
      aria-hidden="true"
    >
      {Array.from({ length: 14 }).map((_, i) => (
        <line
          key={`pv-${i}`}
          x1={16 + i * 16}
          y1="14"
          x2={16 + i * 16}
          y2="126"
          strokeWidth="0.9"
        />
      ))}
      {Array.from({ length: 8 }).map((_, j) => (
        <line
          key={`ph-${j}`}
          x1="14"
          y1={18 + j * 15}
          x2="226"
          y2={18 + j * 15}
          strokeWidth="0.9"
          strokeOpacity="0.55"
        />
      ))}
    </svg>
  );
}

export function AtelierSection() {
  const [activeId, setActiveId] = useState(TEXTILE_SPECS[0].id);
  const activeTextile =
    TEXTILE_SPECS.find((t) => t.id === activeId) ?? TEXTILE_SPECS[0];

  return (
    <section id="atelier" className="border-b border-[#E5E4E0] bg-[#F3F2EF]">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Narrative & Interactive Mill Tabs */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-[12px] tracking-[0.06em] text-[#666561] mb-2">
                Material Provenance
              </p>
              <h2 className="font-editorial text-3xl lg:text-4xl font-normal tracking-[-0.015em] text-[#141413] [text-wrap:balance]">
                Constructed to soften and hold shape for a decade.
              </h2>
            </div>

            <p className="text-[15px] leading-[1.65] text-[#575652] max-w-lg">
              Every garment begins with unblended natural yarn sourced directly from family-owned European and Japanese mills. Explore the weaves behind the collection.
            </p>

            <div
              role="tablist"
              aria-label="Textile specifications"
              className="flex flex-wrap gap-2 pt-2"
            >
              {TEXTILE_SPECS.map((spec) => {
                const isSelected = spec.id === activeTextile.id;
                return (
                  <button
                    key={spec.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveId(spec.id)}
                    className={`px-4 py-2 min-h-[40px] text-[13px] font-medium border transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413] ${
                      isSelected
                        ? 'bg-[#141413] text-[#FAF9F7] border-[#141413]'
                        : 'bg-[#FAF9F7] text-[#575652] border-[#D4D2CC] hover:text-[#141413] hover:border-[#141413]'
                    }`}
                  >
                    {spec.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Textile Spec & Weave Diagram Card */}
          <div className="lg:col-span-6 bg-[#FAF9F7] border border-[#E5E4E0] p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5E4E0]">
              <div>
                <p className="text-[12px] text-[#666561]">{activeTextile.origin}</p>
                <h3 className="font-editorial text-2xl text-[#141413] mt-0.5">
                  {activeTextile.name}
                </h3>
              </div>
              <span className="text-[13px] tabular-nums font-medium text-[#141413] shrink-0">
                {activeTextile.weight}
              </span>
            </div>

            <div className="h-32 bg-[#F3F2EF] border border-[#E5E4E0] p-3">
              <WeaveDiagram type={activeTextile.weaveType} />
            </div>

            <p className="text-[14px] leading-[1.65] text-[#575652]">
              {activeTextile.description}
            </p>

            <dl className="pt-4 border-t border-[#E5E4E0] grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px]">
              <div>
                <dt className="text-[#666561] mb-0.5">Composition</dt>
                <dd className="font-medium text-[#141413]">{activeTextile.composition}</dd>
              </div>
              <div>
                <dt className="text-[#666561] mb-0.5">Care Protocol</dt>
                <dd className="font-medium text-[#141413]">{activeTextile.care}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
