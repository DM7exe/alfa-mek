import React, { useCallback, useEffect, useRef, useState } from 'react';
import { X, ZoomIn } from 'lucide-react';

interface ProductZoomProps {
  src: string;
  alt: string;
  className?: string;
}

interface LensState {
  x: number;
  y: number;
  bgX: number;
  bgY: number;
  bgW: number;
  bgH: number;
}

const ZOOM = 2.6;
const LENS = 132;

export const ProductZoom: React.FC<ProductZoomProps> = ({ src, alt, className = 'w-64 h-64' }) => {
  const imgRef = useRef<HTMLImageElement>(null);
  const [canHover] = useState(
    () => window.matchMedia('(hover: hover) and (pointer: fine)').matches
  );
  const [lens, setLens] = useState<LensState | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  const handleMove = useCallback((event: React.MouseEvent<HTMLDivElement>) => {
    const img = imgRef.current;
    if (!img || !img.naturalWidth) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const mx = event.clientX - rect.left;
    const my = event.clientY - rect.top;
    const scale = Math.min(rect.width / img.naturalWidth, rect.height / img.naturalHeight);
    const offsetX = (rect.width - img.naturalWidth * scale) / 2;
    const offsetY = (rect.height - img.naturalHeight * scale) / 2;
    const ix = (mx - offsetX) / scale;
    const iy = (my - offsetY) / scale;
    const lx = Math.max(0, Math.min(mx - LENS / 2, rect.width - LENS));
    const ly = Math.max(0, Math.min(my - LENS / 2, rect.height - LENS));
    setLens({
      x: lx,
      y: ly,
      bgX: mx - lx - ix * scale * ZOOM,
      bgY: my - ly - iy * scale * ZOOM,
      bgW: img.naturalWidth * scale * ZOOM,
      bgH: img.naturalHeight * scale * ZOOM,
    });
  }, []);

  const openZoom = () => setOpen(true);

  return (
    <>
      <div
        role="button"
        tabIndex={0}
        aria-label={alt}
        className={`relative inline-flex select-none rounded-xl ${className} ${
          canHover ? 'cursor-crosshair' : 'cursor-zoom-in'
        }`}
        onMouseEnter={canHover ? handleMove : undefined}
        onMouseMove={canHover ? handleMove : undefined}
        onMouseLeave={() => setLens(null)}
        onClick={openZoom}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            openZoom();
          }
        }}
      >
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          draggable={false}
          className="w-full h-full object-contain"
          loading="eager"
          decoding="async"
        />

        {lens && canHover && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute rounded-full border-2 border-white shadow-xl ring-1 ring-black/15"
            style={{
              left: lens.x,
              top: lens.y,
              width: LENS,
              height: LENS,
              backgroundImage: `url(${src})`,
              backgroundSize: `${lens.bgW}px ${lens.bgH}px`,
              backgroundPosition: `${lens.bgX}px ${lens.bgY}px`,
              backgroundRepeat: 'no-repeat',
            }}
          />
        )}

        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 end-0 w-8 h-8 rounded-full bg-white/95 border border-gray-200 shadow-sm flex items-center justify-center text-[#0f2342]"
        >
          <ZoomIn className="w-4 h-4" />
        </span>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[120] bg-black/85 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setOpen(false)}
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="absolute top-4 end-4 w-11 h-11 rounded-full bg-white text-[#141617] shadow-lg flex items-center justify-center cursor-pointer"
            aria-label="Fermer"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={src}
            alt={alt}
            draggable={false}
            className="max-h-[88vh] max-w-full object-contain"
          />
        </div>
      )}
    </>
  );
};
