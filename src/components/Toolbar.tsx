import type { ReactNode } from "react";

type ToolbarProps = {
  title: string;
  count?: number;
  children?: ReactNode;   // o'rta: filtr chiplari
  actions?: ReactNode;    // o'ng: saralash, ko'rinish, tugmalar
};

export default function Toolbar({ title, count, children, actions }: ToolbarProps) {
  return (
    <div className="sticky top-(--header-h) z-10 mx-auto max-w-5xl px-5">
      {/* header'dagi fon klassi bilan bir xil (bg-text-dark) bo'lsin */}
      <div className="clip-tab bg-text-dark px-6 pt-3 pb-5">
        <div className="flex flex-wrap items-center gap-4">
          <h1 className="font-display text-lg uppercase tracking-wider text-text-light">
            {title}
            {count !== undefined && (
              <span className="ml-2 font-mono text-sm opacity-70">· {count}</span>
            )}
          </h1>
          <div className="flex flex-1 flex-wrap items-center gap-2">{children}</div>
          <div className="flex items-center gap-2">{actions}</div>
        </div>
      </div>
    </div>
  );
}