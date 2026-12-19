"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";
import { useTransition } from "@/components/providers/TransitionProvider";

type TransitionLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
  onNavigate?: () => void;
};

export function TransitionLink({
  href,
  children,
  onClick,
  onNavigate,
  prefetch = true,
  ...rest
}: TransitionLinkProps) {
  const { navigate } = useTransition();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (event.button !== 0) return;
    if (rest.target === "_blank" || rest.download) return;
    event.preventDefault();
    onNavigate?.();
    navigate(href);
  };

  return (
    <Link href={href} prefetch={prefetch} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}
