import type { ReactNode } from "react";
import { trackWhatsappClick } from "@/lib/analytics";

export function WhatsappLink({
  href,
  location,
  className,
  children,
  ...rest
}: {
  href: string;
  location: string;
  className?: string;
  children: ReactNode;
  "aria-label"?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={className}
      onClick={() => trackWhatsappClick(location)}
      {...rest}
    >
      {children}
    </a>
  );
}
