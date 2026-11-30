import { ASSETS } from '../../data/content';
import { FrameTemplate } from '../../types/funcam';

interface Props {
  frame: FrameTemplate;
  className?: string;
}

export function FramePreviewThumb({ frame, className = '' }: Props) {
  const samplePhotos = [ASSETS.portrait1, ASSETS.portrait2, ASSETS.heroSession, ASSETS.portrait1];

  return (
    <div
      className={`relative aspect-[9/16] w-full overflow-hidden rounded-xl border-2 border-[var(--stroke-color)] p-2.5 flex flex-col justify-between select-none ${className}`}
      style={{ backgroundColor: frame.bgColor, color: frame.textColor }}
    >
      {frame.borderStyle === 'film' && (
        <>
          <div className="pointer-events-none absolute inset-y-2 left-1 flex flex-col justify-between">
            {Array.from({ length: 10 }).map((_, i) => (
              <span key={i} className="h-2 w-1.5 rounded-[1px] bg-black/80" />
            ))}
          </div>
          <div className="pointer-events-none absolute inset-y-2 right-1 flex flex-col justify-between">
            {Array.from({ length: 10 }).map((_, i) => (
              <span key={i} className="h-2 w-1.5 rounded-[1px] bg-black/80" />
            ))}
          </div>
        </>
      )}

      {frame.borderStyle === 'editorial' && (
        <div className="text-center border-b-2 border-current pb-1 mb-1">
          <div className="font-display text-[10px] font-extrabold tracking-tight leading-none truncate">
            {frame.badgeText || frame.title}
          </div>
          <div className="font-mono-label text-[6px] opacity-80 mt-0.5">JAKARTA EDITION</div>
        </div>
      )}

      <div
        className={`flex-1 grid gap-1.5 ${
          frame.layout === 'strip3'
            ? 'grid-rows-3 px-1.5'
            : frame.layout === 'grid4'
            ? 'grid-cols-2 grid-rows-2'
            : 'grid-rows-1'
        }`}
      >
        {frame.slots.map((_, idx) => (
          <div
            key={idx}
            className="relative overflow-hidden bg-[var(--surface-2)]"
            style={{
              borderWidth: '1.5px',
              borderStyle: frame.borderStyle === 'dashed' ? 'dashed' : 'solid',
              borderColor: frame.borderStyle === 'dashed' ? frame.accentColor : frame.textColor,
            }}
          >
            <img
              src={samplePhotos[idx % samplePhotos.length]}
              alt={`${frame.title} preview ${idx + 1}`}
              referrerPolicy="no-referrer"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        ))}
      </div>

      <div className="pt-1.5 text-center font-mono-label text-[7px] font-bold tracking-wider truncate opacity-90">
        {frame.footerLabel}
      </div>
    </div>
  );
}
