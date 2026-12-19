import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

interface MarqueeProps {
  items: string[];
  speed?: number;
  reverse?: boolean;
  className?: string;
  itemClassName?: string;
  separator?: string;
}

export function Marquee({
  items,
  speed = 28,
  reverse = false,
  className,
  itemClassName,
  separator = "✦",
}: MarqueeProps) {
  const row = (
    <div className="marquee__group">
      {items.map((item, index) => (
        <span key={`${item}-${index}`} className={cn("marquee__item", itemClassName)}>
          {item}
          <span className="marquee__sep" aria-hidden="true">
            {separator}
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={cn("marquee", reverse && "marquee--reverse", className)}
      style={{ "--marquee-duration": `${speed}s` } as CSSProperties}
    >
      <div className="marquee__track">
        {row}
        <div aria-hidden="true" className="contents">
          {row}
        </div>
      </div>
    </div>
  );
}
