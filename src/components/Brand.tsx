import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

interface BrandProps {
  className?: string;
  onClick?: () => void;
  variant?: "nav" | "footer" | "light";
}

/**
 * Memakai aset logo resmi SOLVORA yang sudah diperbarui (background transparan).
 * Ukuran intrinsik per aset dijaga agar rasio tidak berubah.
 */
const dimensions = {
  nav: { src: siteConfig.brand.logo.main, width: 1050, height: 290, display: 38 },
  footer: { src: siteConfig.brand.logo.full, width: 1050, height: 290, display: 46 },
  light: { src: siteConfig.brand.logo.light, width: 630, height: 215, display: 38 },
} as const;

export function Brand({ className = "", onClick, variant = "nav" }: BrandProps) {
  const asset = dimensions[variant];
  const width = Math.round((asset.display * asset.width) / asset.height);

  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label={`${siteConfig.brand.name} — ke beranda`}
      className={`inline-flex shrink-0 items-center rounded-sm ${className}`}
    >
      <Image
        src={asset.src}
        alt={siteConfig.brand.name}
        width={width}
        height={asset.display}
        priority
        className="h-auto w-auto max-w-none"
        style={{ height: asset.display }}
      />
    </Link>
  );
}
