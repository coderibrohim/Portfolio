// Sakkiz qirrali yulduz — koshin naqshlaridagi asosiy shakl
const POINTS =
  "16.00,4.69 19.31,8.00 24.00,8.00 24.00,12.69 27.31,16.00 24.00,19.31 24.00,24.00 19.31,24.00 16.00,27.31 12.69,24.00 8.00,24.00 8.00,19.31 4.69,16.00 8.00,12.69 8.00,8.00 12.69,8.00";

function StarMark({ size = 20, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={className}
    >
      <polygon points={POINTS} fill="currentColor" />
    </svg>
  );
}

export default StarMark;
