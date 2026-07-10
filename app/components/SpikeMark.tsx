type SpikeMarkProps = {
  size?: number;
  /** Color token to use. Defaults to currentColor so it inherits text color. */
  className?: string;
};

/**
 * Anthropic-style 4-spoke radial asterisk — brand glyph.
 * Renders as inline SVG so it scales cleanly at any size.
 */
export function SpikeMark({ size = 16, className }: SpikeMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Four spikes arranged at 12 / 3 / 6 / 9 o'clock, with a tiny gap from center */}
      <path
        d="M8 1.5 L8 5.5 M8 10.5 L8 14.5 M1.5 8 L5.5 8 M10.5 8 L14.5 8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}