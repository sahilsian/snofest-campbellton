export default function Drift({ fill = "#ffffff" }: { fill?: string }) {
  return (
    <svg
      className="drift"
      viewBox="0 0 1440 70"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0,40 C180,70 320,10 520,35 C720,60 880,15 1080,38 C1260,58 1360,30 1440,42 L1440,70 L0,70 Z"
        fill={fill}
      />
    </svg>
  );
}
