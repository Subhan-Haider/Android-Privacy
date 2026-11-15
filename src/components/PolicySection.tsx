import React from 'react';
import { ExternalLink, AlertCircle, Info, ShieldAlert, CheckCircle } from 'lucide-react';
import type { PolicySection as PolicySectionType, PolicyCallout } from '../types/policy';

interface PolicySectionProps {
  section: PolicySectionType;
}

const renderCallout = (callout: PolicyCallout) => {
  const isImportant = callout.type === 'important';
  const isNote = callout.type === 'note';

  const bgColor = isImportant
    ? 'bg-amber-50/70 border-amber-200 text-amber-950'
    : isNote
    ? 'bg-stone-50 border-stone-200 text-stone-800'
    : 'bg-emerald-50/60 border-emerald-200 text-emerald-950';

  const iconColor = isImportant
    ? 'text-amber-600'
    : isNote
    ? 'text-slate-500'
    : 'text-emerald-600';

  const IconComponent = isImportant ? ShieldAlert : isNote ? AlertCircle : Info;

  return (
    <div
      className={`my-5 p-4 rounded-lg border ${bgColor} flex items-start gap-3 leading-relaxed text-sm print-break-inside-avoid`}
    >
      <IconComponent className={`w-5 h-5 ${iconColor} flex-shrink-0 mt-0.5`} />
      <div className="space-y-1">
        {callout.title && (
          <h5 className="font-semibold tracking-tight">{callout.title}</h5>
        )}
        <p className="text-inherit opacity-95">{callout.text}</p>
      </div>
    </div>
  );
};

export const PolicySection: React.FC<PolicySectionProps> = ({ section }) => {
  return (
    <section
      id={section.id}
      className="scroll-mt-20 py-6 sm:scroll-mt-24 sm:py-8 border-b border-stone-200 last:border-b-0 print-break-inside-avoid bg-white"
    >
      {/* Section Header */}
      <div className="pb-3 mb-4 border-b border-stone-100">
        <div className="flex min-w-0 items-start gap-2.5">
          <span className="pt-1 text-xs font-medium tabular-nums text-emerald-800">
            {String(section.number).padStart(2, '0')}
          </span>
          <h2 className="min-w-0 break-words text-lg sm:text-xl font-semibold tracking-tight text-stone-950">
            {section.title}
          </h2>
        </div>
      </div>

      {/* Main Paragraphs */}
      <div className="space-y-4 text-sm leading-7 text-stone-600">
        {section.paragraphs.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
      </div>

      {/* Bullet Items */}
      {section.listItems && section.listItems.length > 0 && (
        <ul className="my-4 space-y-2.5 text-sm text-stone-600 pl-1">
          {section.listItems.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className="w-1 h-1 rounded-full bg-emerald-700 mt-2.5 flex-shrink-0" />
              <span className="flex-1 leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Callout */}
      {section.callout && renderCallout(section.callout)}

      {/* Subsections */}
      {section.subsections && section.subsections.length > 0 && (
        <div className="mt-7 space-y-7 pl-3 sm:pl-4 border-l border-stone-200">
          {section.subsections.map((sub) => (
            <div key={sub.id} id={sub.id} className="scroll-mt-28 space-y-3 bg-white">
              <div>
                <h3 className="text-base font-semibold text-stone-900 tracking-tight">
                  {sub.title}
                </h3>
              </div>

              {sub.paragraphs && (
                <div className="space-y-3 text-sm leading-7 text-stone-600">
                  {sub.paragraphs.map((sp, sIdx) => (
                    <p key={sIdx}>
                      {sp === 'Email: hello@subhanh.com' ? (
                        <>Email: <a href="mailto:hello@subhanh.com" className="text-emerald-800 underline decoration-emerald-800/30 underline-offset-4 hover:decoration-emerald-800">hello@subhanh.com</a></>
                      ) : sp}
                    </p>
                  ))}
                </div>
              )}

              {sub.listItems && sub.listItems.length > 0 && (
                <ul className="my-3 space-y-2 text-sm text-stone-600 pl-1">
                  {sub.listItems.map((sItem, sIdx) => (
                    <li key={sIdx} className="flex items-start gap-2">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-600 mt-0.5 flex-shrink-0" />
                      <span className="flex-1 leading-relaxed">{sItem}</span>
                    </li>
                  ))}
                </ul>
              )}

              {sub.callout && renderCallout(sub.callout)}

              {sub.links && sub.links.length > 0 && (
                <div className="pt-2 flex flex-wrap gap-2 bg-white">
                  {sub.links.map((link, lIdx) => (
                    <a
                      key={lIdx}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 w-full max-w-full items-center justify-between gap-2 break-words text-left text-xs font-medium text-emerald-700 hover:text-emerald-800 bg-white hover:bg-emerald-50/70 border border-emerald-300 rounded-lg px-3 py-2 transition-colors sm:w-auto sm:justify-start"
                    >
                      <span className="min-w-0">{link.text}</span>
                      <ExternalLink className="w-3 h-3 text-emerald-600" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Section-level Links */}
      {section.links && section.links.length > 0 && (
        <div className="mt-6 pt-4 border-t border-stone-100">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-3">
            Further information
          </h4>
          <div className="grid grid-cols-1 gap-2.5">
            {section.links.map((link, lIdx) => (
              <a
                key={lIdx}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group min-w-0 p-3 rounded-lg border border-stone-200 hover:border-emerald-300 bg-white transition-colors flex items-start justify-between gap-2"
              >
                <div>
                  <div className="break-words text-xs sm:text-sm font-semibold text-slate-900 group-hover:text-emerald-700 flex items-center gap-1.5">
                    {link.text}
                  </div>
                  {link.description && (
                    <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                      {link.description}
                    </p>
                  )}
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 flex-shrink-0 mt-0.5 transition-transform group-hover:translate-x-0.5" />
              </a>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
