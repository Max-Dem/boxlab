import { cn } from "@/lib/utils";

export function GridGuides({ className }: { className?: string }) {
  return (
    <div className={cn("grid-guides", className)} aria-hidden="true">
      {Array.from({ length: 12 }).map((_, index) => (
        <span key={index} className="guide-col" />
      ))}
    </div>
  );
}
