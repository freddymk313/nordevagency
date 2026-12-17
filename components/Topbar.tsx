import { TOP_BAR_CONTENT } from "@/content";

export default function TopBar() {
  return (
    <div
      role="region"
      aria-label="Annonces"
      className="h-10 overflow-hidden border-b border-white/10 bg-primary-foreground px-4 text-xs text-white"
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-center gap-3 sm:gap-5">
        {TOP_BAR_CONTENT.items.map((item, idx) => (
          <span
            key={item}
            className={`items-center gap-3 sm:gap-5 ${
              idx === 2 ? "hidden md:inline-flex" : "inline-flex"
            }`}
          >
            {idx > 0 && (
              <span
                aria-hidden="true"
                className="h-1 w-1 shrink-0 rounded-full bg-green-accent"
              />
            )}
            <span
              className={`whitespace-nowrap tracking-tight ${
                idx === 0
                  ? "font-semibold text-white"
                  : "font-normal text-white/80"
              }`}
            >
              {item}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}