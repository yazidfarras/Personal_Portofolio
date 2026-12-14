import logoImg from "../assets/logo.png";

/** Site logo mark — transparent PNG of Yazid Farras's Z monogram. */
export function Mark({ className = "", size = 28 }: { className?: string; size?: number }) {
  return (
    <img
      src={logoImg}
      alt="Yazid Farras logo"
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className={`inline-block shrink-0 object-contain dark:invert dark:hue-rotate-180 ${className}`}
    />
  );
}
