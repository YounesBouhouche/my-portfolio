/**
 * TextureHook — Empty container slot reserved for custom background textures.
 * Replace or mount your grid/squares background layer inside this component.
 */
interface TextureHookProps {
  slot: string;
  className?: string;
}

export default function TextureHook({ slot, className = "" }: TextureHookProps) {
  return (
    <div
      className={`texture-hook ${className}`.trim()}
      data-texture-slot={slot}
      aria-hidden="true"
    />
  );
}
