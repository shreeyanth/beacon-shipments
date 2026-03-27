import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PaginationProps {
  current: number;
  total: number;
  onChange: (page: number) => void;
}

const Pagination = ({ current, total, onChange }: PaginationProps) => {
  const pages = Array.from({ length: total }, (_, i) => i + 1);
  const visible = pages.filter(
    p => p === 1 || p === total || Math.abs(p - current) <= 1
  );

  const items: (number | "...")[] = [];
  for (let i = 0; i < visible.length; i++) {
    if (i > 0 && visible[i] - visible[i - 1] > 1) items.push("...");
    items.push(visible[i]);
  }

  return (
    <div className="flex items-center justify-center gap-1 mt-6">
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8"
        disabled={current === 1}
        onClick={() => onChange(current - 1)}
      >
        <ChevronLeft className="w-4 h-4" />
      </Button>

      {items.map((item, i) =>
        item === "..." ? (
          <span key={`dot-${i}`} className="px-2 text-muted-foreground text-sm">…</span>
        ) : (
          <Button
            key={item}
            variant={item === current ? "default" : "ghost"}
            size="icon"
            className="h-8 w-8 text-sm"
            onClick={() => onChange(item)}
          >
            {item}
          </Button>
        )
      )}

      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8"
        disabled={current === total}
        onClick={() => onChange(current + 1)}
      >
        <ChevronRight className="w-4 h-4" />
      </Button>
    </div>
  );
};

export default Pagination;
