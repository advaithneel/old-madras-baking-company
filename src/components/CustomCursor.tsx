import { useEffect, useState } from 'react';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);

  useEffect(() => {
    const isDesktopFine = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isDesktopFine || prefersReduced) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    const handleMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const labelNode = target.closest('[data-cursor-label]') as HTMLElement | null;
      const interactiveNode = target.closest('a, button, [role="tab"], [data-cursor-label]');
      setHoveringInteractive(Boolean(interactiveNode));
      setCursorLabel(labelNode?.getAttribute('data-cursor-label') || null);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  if (!enabled || !visible) return null;

  const size = cursorLabel ? 68 : hoveringInteractive ? 40 : 22;

  return (
    <div
      className="fixed top-0 left-0 z-[60] pointer-events-none"
      style={{
        transform: `translate3d(${pos.x - size / 2}px, ${pos.y - size / 2}px, 0)`,
        transition: 'transform 70ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      aria-hidden="true"
    >
      <div
        className={`flex items-center justify-center rounded-full border transition-all duration-150 ${
          cursorLabel
            ? 'bg-[#1F3A2E]/90 border-[#B8893B] text-[#F3EAD8]'
            : hoveringInteractive
              ? 'bg-[#B8893B]/18 border-[#6B1E1E]'
              : 'border-[#B8893B]/85 bg-transparent'
        }`}
        style={{ width: size, height: size }}
      >
        {cursorLabel ? (
          <span className="text-[10px] font-medium uppercase tracking-[0.14em] whitespace-nowrap">
            {cursorLabel}
          </span>
        ) : (
          <span className="w-1.5 h-1.5 rounded-full bg-[#6B1E1E]" />
        )}
      </div>
    </div>
  );
}
