import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { ProductSize } from '@/types';
import { cn } from '@/lib/utils';

interface Props {
  sizes: ProductSize[];
  selected: string;
  onSelect: (size: string) => void;
}

export default function SizeSelector({ sizes, selected, onSelect }: Props) {
  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <span className="text-[10px] uppercase tracking-widest font-semibold">Select Size</span>
        <button className="text-xs text-primary hover:underline">Size Guide</button>
      </div>

      <ToggleGroup
        type="single"
        value={selected}
        onValueChange={(val) => {
          if (val) onSelect(val);
        }}
        className="flex flex-wrap justify-start gap-2"
      >
        {sizes.map((s) => {
          const outOfStock = s.stock === 0;
          return (
            <ToggleGroupItem
              key={s.name}
              value={s.name}
              disabled={outOfStock}
              className={cn(
                "px-4 py-2 border border-border/80 rounded-md min-w-[3rem] font-medium uppercase text-xs transition-all",
                "data-[state=on]:bg-foreground data-[state=on]:text-background data-[state=on]:border-foreground",
                "hover:border-foreground/50",
                outOfStock ? "opacity-30 line-through cursor-not-allowed bg-transparent" : "bg-white/50 shadow-sm backdrop-blur-sm"
              )}
              aria-label={`Size ${s.name}${outOfStock ? ' — out of stock' : ''}`}
            >
              {s.name}
            </ToggleGroupItem>
          );
        })}
      </ToggleGroup>

      {selected && (
        (() => {
          const stock = sizes.find((s) => s.name === selected)?.stock ?? 0;
          return stock <= 3 && stock > 0 ? (
            <p className="mt-2 text-xs text-destructive">
              Only {stock} left — order soon!
            </p>
          ) : null;
        })()
      )}
    </div>
  );
}
