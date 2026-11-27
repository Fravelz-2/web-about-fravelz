import { Icon as IconifyIcon } from "@iconify/react";

type IconProps = {
  /** Iconify / icons0 id, e.g. `lucide:rocket` */
  name: string;
  className?: string;
  size?: number | string;
};

export function Icon({ name, className = "", size = 24 }: IconProps) {
  return (
    <IconifyIcon
      icon={name}
      width={size}
      height={size}
      className={`inline-block shrink-0 ${className}`.trim()}
      aria-hidden
    />
  );
}
