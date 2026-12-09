import {
  Component,
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ErrorInfo,
  type ReactNode,
} from 'react';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { ExtinguisherPoster } from './ExtinguisherPoster';

const LazyExtinguisherScene = lazy(() =>
  import('./ExtinguisherScene').then((mod) => ({ default: mod.ExtinguisherScene })),
);

const DEFAULT_YAW = 0.24;
const DEFAULT_PITCH = 0.04;

function checkWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return Boolean(gl);
  } catch {
    return false;
  }
}

interface BoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
  onError?: () => void;
}

interface BoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { hasError: false };

  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    this.props.onError?.();
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export function ExtinguisherHero() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [webglReady, setWebglReady] = useState<boolean | null>(null);
  const [sceneFailed, setSceneFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [isDragging, setIsDragging] = useState(false);

  const [yaw, setYaw] = useState(DEFAULT_YAW);
  const [pitch, setPitch] = useState(DEFAULT_PITCH);
  const [hoverTiltX, setHoverTiltX] = useState(0);
  const [hoverTiltY, setHoverTiltY] = useState(0);
  const [interactionTick, setInteractionTick] = useState(0);

  const dragState = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    startY: number;
    lastX: number;
    lastY: number;
    axisLocked: 'none' | 'horizontal' | 'scroll';
  }>({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    axisLocked: 'none',
  });

  useEffect(() => {
    setWebglReady(checkWebGLSupport());

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const node = stageRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsInView(entry.isIntersecting);
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const bumpTick = useCallback(() => {
    setInteractionTick((n) => n + 1);
  }, []);

  const resetPose = useCallback(() => {
    setYaw(DEFAULT_YAW);
    setPitch(DEFAULT_PITCH);
    setHoverTiltX(0);
    setHoverTiltY(0);
    bumpTick();
  }, [bumpTick]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    dragState.current = {
      active: true,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      lastX: event.clientX,
      lastY: event.clientY,
      axisLocked: event.pointerType === 'mouse' ? 'horizontal' : 'none',
    };
    if (event.pointerType === 'mouse') {
      setIsDragging(true);
      event.currentTarget.setPointerCapture(event.pointerId);
    }
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const state = dragState.current;

    if (state.active) {
      const totalDx = Math.abs(event.clientX - state.startX);
      const totalDy = Math.abs(event.clientY - state.startY);

      // On touch devices, preserve vertical page scrolling when vertical gesture dominates
      if (state.axisLocked === 'none' && (totalDx > 7 || totalDy > 7)) {
        if (totalDy > totalDx) {
          state.axisLocked = 'scroll';
          state.active = false;
          setIsDragging(false);
          return;
        }
        state.axisLocked = 'horizontal';
        setIsDragging(true);
        try {
          event.currentTarget.setPointerCapture(event.pointerId);
        } catch {
          // Ignore if pointer capture is unavailable
        }
      }

      if (state.axisLocked === 'horizontal') {
        const dx = event.clientX - state.lastX;
        const dy = event.clientY - state.lastY;
        state.lastX = event.clientX;
        state.lastY = event.clientY;

        setYaw((prev) => prev + dx * 0.0085);
        if (event.pointerType === 'mouse') {
          setPitch((prev) => Math.max(-0.22, Math.min(0.26, prev + dy * 0.004)));
        }
        bumpTick();
        return;
      }
    }

    // Subtle desktop hover tilt only
    if (!reducedMotion && event.pointerType === 'mouse') {
      const rect = event.currentTarget.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      setHoverTiltY(nx * 0.075);
      setHoverTiltX(ny * 0.045);
    }
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (
      dragState.current.pointerId === event.pointerId &&
      event.currentTarget.hasPointerCapture(event.pointerId)
    ) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    dragState.current.active = false;
    dragState.current.pointerId = null;
    dragState.current.axisLocked = 'none';
    setIsDragging(false);
  };

  const handlePointerLeave = (event: React.PointerEvent<HTMLDivElement>) => {
    endDrag(event);
    setHoverTiltX(0);
    setHoverTiltY(0);
  };

  const rotateBy = (angle: number) => {
    setYaw((previous) => previous + angle);
    bumpTick();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      rotateBy(-0.22);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      rotateBy(0.22);
    } else if (event.key.toLowerCase() === 'r') {
      event.preventDefault();
      resetPose();
    }
  };

  const canRender3D = webglReady === true && !sceneFailed;
  const isDefaultPose =
    Math.abs(yaw - DEFAULT_YAW) < 0.02 && Math.abs(pitch - DEFAULT_PITCH) < 0.02;

  return (
    <figure className="equipment-viewer">
      <figcaption className="equipment-caption">
        <span>6 kg ABC fire extinguisher</span>
        <span className="equipment-type">Dry powder</span>
      </figcaption>
      <div
        ref={stageRef}
        role="region"
        aria-label={canRender3D
          ? '3D extinguisher. Drag or use arrow keys to rotate. Press R to reset.'
          : 'Fire extinguisher illustration'}
        tabIndex={canRender3D ? 0 : undefined}
        onPointerDown={canRender3D ? handlePointerDown : undefined}
        onPointerMove={canRender3D ? handlePointerMove : undefined}
        onPointerUp={canRender3D ? endDrag : undefined}
        onPointerCancel={canRender3D ? endDrag : undefined}
        onPointerLeave={canRender3D ? handlePointerLeave : undefined}
        onKeyDown={canRender3D ? handleKeyDown : undefined}
        style={{ touchAction: 'pan-y' }}
        className={`equipment-stage ${
          canRender3D
            ? isDragging
              ? 'cursor-grabbing select-none'
              : 'cursor-grab select-none'
            : ''
        }`}
      >
        {canRender3D ? (
          <CanvasErrorBoundary
            onError={() => setSceneFailed(true)}
            fallback={<ExtinguisherPoster statusText="Illustration" />}
          >
            <Suspense fallback={<ExtinguisherPoster statusText="Loading 3D view…" />}>
              <LazyExtinguisherScene
                targetYaw={yaw}
                targetPitch={pitch}
                hoverTiltX={hoverTiltX}
                hoverTiltY={hoverTiltY}
                reducedMotion={reducedMotion}
                isInView={isInView}
                interactionTick={interactionTick}
                onWebGLFailed={() => setSceneFailed(true)}
              />
            </Suspense>
          </CanvasErrorBoundary>
        ) : (
          <ExtinguisherPoster />
        )}
      </div>

      <div className="equipment-toolbar">
        <span>{canRender3D ? 'Drag to rotate' : 'Product illustration'}</span>
        {canRender3D && (
          <div className="equipment-controls" role="group" aria-label="3D view controls">
            <button type="button" aria-label="Rotate left" onClick={() => rotateBy(-0.42)}>
              <ChevronLeft size={17} aria-hidden="true" />
            </button>
            <button type="button" aria-label="Reset view" disabled={isDefaultPose} onClick={resetPose}>
              <RotateCcw size={15} aria-hidden="true" />
            </button>
            <button type="button" aria-label="Rotate right" onClick={() => rotateBy(0.42)}>
              <ChevronRight size={17} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </figure>
  );
}
