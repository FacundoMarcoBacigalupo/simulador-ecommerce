type Props = {
  size?: number;
};

export function Logo({ size = 40 }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
      className="logo-svg"
      aria-label="Logo Facundo Bacigalupo"
    >
      <circle cx="32" cy="32" r="32" fill="#000000" />
      <text
        x="32"
        y="42"
        textAnchor="middle"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontSize="26"
        fontWeight="800"
        fill="#ffffff"
      >
        FB
      </text>
    </svg>
  );
}
