import Image from "next/image";
import logoImage from "@/app/logo.png";
import styles from "./BrandLogo.module.css";

type BrandLogoLockup = "main" | "navbar" | "footer" | "mobile" | "icon";
type BrandLogoTone = "default" | "white";

interface BrandLogoProps {
  lockup?: BrandLogoLockup;
  tone?: BrandLogoTone;
  className?: string;
}

const logoSizes: Record<BrandLogoLockup, { width: number; height: number }> = {
  main: { width: 220, height: 76 },
  navbar: { width: 170, height: 58 },
  footer: { width: 188, height: 64 },
  mobile: { width: 150, height: 52 },
  icon: { width: 52, height: 52 },
};

export default function BrandLogo({
  lockup = "navbar",
  tone = "default",
  className = "",
}: BrandLogoProps) {
  const logoClassName = [
    styles.logo,
    styles[lockup],
    tone === "white" ? styles.white : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const { width, height } = logoSizes[lockup];

  return (
    <span className={logoClassName} aria-label="Scoolakk Logo">
      <Image
        src={logoImage}
        alt="Scoolakk Logo"
        width={width}
        height={height}
        priority={lockup === "main" || lockup === "navbar" || lockup === "mobile"}
        className={styles.image}
        sizes={
          lockup === "main"
            ? "(max-width: 768px) 160px, 220px"
            : lockup === "footer"
              ? "(max-width: 768px) 160px, 188px"
              : lockup === "mobile"
                ? "150px"
                : lockup === "icon"
                  ? "52px"
                  : "(max-width: 768px) 145px, 170px"
        }
      />
    </span>
  );
}
