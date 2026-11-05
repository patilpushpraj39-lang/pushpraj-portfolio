import { useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

type InteractiveObjectProps = {
  children: ReactNode;
  className?: string;
  label: string;
  portrait?: boolean;
};

export function InteractiveObject({
  children,
  className = '',
  label,
  portrait = false,
}: InteractiveObjectProps) {
  const reduced = useReducedMotion();
  const [turns, setTurns] = useState(0);
  const dragged = useRef(false);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(rawX, { stiffness: 180, damping: 22 });
  const rotateY = useSpring(rawY, { stiffness: 180, damping: 22 });

  function followPointer(event: PointerEvent<HTMLButtonElement>) {
    if (reduced || event.pointerType === 'touch') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
    const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;
    rawX.set(-vertical * (portrait ? 12 : 26));
    rawY.set(horizontal * (portrait ? 16 : 32));
  }

  function resetTilt() {
    rawX.set(0);
    rawY.set(0);
  }

  return (
    <motion.button
      type="button"
      className={`interactive-object ${portrait ? 'interactive-portrait' : ''} ${turns % 2 ? 'object-turned' : ''} ${className}`}
      aria-label={`${label}. ${portrait ? 'Tap to tilt' : 'Tap to spin'}; drag to move.`}
      title={portrait ? 'Move your pointer, drag sideways, or tap to tilt' : 'Move your pointer, drag, or tap to spin'}
      onPointerMove={followPointer}
      onPointerLeave={resetTilt}
      onPointerDown={() => { dragged.current = false; }}
      onKeyDown={event => {
        if (event.key === 'Escape') {
          setTurns(0);
          resetTilt();
        }
      }}
      onClick={() => {
        if (!dragged.current) setTurns(value => value + 1);
      }}
      drag={reduced ? false : portrait ? 'x' : true}
      dragConstraints={portrait ? { left: -28, right: 28 } : { left: -26, right: 26, top: -22, bottom: 22 }}
      dragSnapToOrigin
      dragElastic={0.1}
      dragMomentum={false}
      onDragStart={() => { dragged.current = true; }}
      onDragEnd={resetTilt}
      whileHover={reduced ? undefined : { scale: 1.045 }}
      whileTap={reduced ? undefined : { scale: 0.97 }}
      whileDrag={reduced ? undefined : { scale: 1.06, cursor: 'grabbing' }}
      style={{ perspective: 900, touchAction: portrait ? 'pan-y' : 'none' }}
    >
      <motion.span
        className="object-visual"
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        animate={{ rotate: reduced ? 0 : portrait ? (turns % 2 ? 4 : 0) : turns * 180 }}
        transition={{ type: 'spring', stiffness: 95, damping: 17 }}
      >
        {children}
      </motion.span>
      <span className="interactive-hint" aria-hidden="true">
        {portrait ? 'DRAG · TAP TO TILT' : 'DRAG · TAP TO SPIN'}
      </span>
      <span className="sr-only" aria-live="polite">
        {turns > 0 ? `${label} ${portrait ? 'tilted' : 'rotated'}.` : ''}
      </span>
    </motion.button>
  );
}

