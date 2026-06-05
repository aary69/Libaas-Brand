'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { X, Sparkles } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const FABRICS = ['Georgette', 'Organza', 'Chanderi', 'Mulmul'];
const SIZES   = ['XS', 'S', 'M', 'L', 'XL', 'Free Size', 'Unstitched'];
const SORT_OPTIONS = [
  { value: 'newest',     label: 'Newest First' },
  { value: 'price_asc',  label: 'Price: Low → High' },
  { value: 'price_desc', label: 'Price: High → Low' },
];

export default function FilterSidebar() {
  const router       = useRouter();
  const searchParams = useSearchParams();

  const currentFabric    = searchParams.get('fabric') || 'all';
  const currentSize      = searchParams.get('size') || 'all';
  const currentSort      = searchParams.get('sort') || 'newest';
  const currentNewLaunch = searchParams.get('newLaunch') === 'true';

  const updateFilter = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value && value !== 'all') params.set(key, value); 
      else params.delete(key);
      params.set('page', '1');
      router.push(`/shop?${params.toString()}`);
    },
    [router, searchParams]
  );

  const clearAll   = () => router.push('/shop');
  const hasFilters = (currentFabric !== 'all') || (currentSize !== 'all') || currentNewLaunch || (currentSort !== 'newest');

  return (
    <div className="w-fit mx-auto !mb-12 bg-white/60 backdrop-blur-xl border border-brand-border/60 rounded-3xl sm:rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.06)] !px-8 !py-4 transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.1)]">
      {/* Filter Controls */}
      <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          {/* Sort */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground whitespace-nowrap">Sort</span>
            <Select value={currentSort} onValueChange={(val) => updateFilter('sort', val)}>
              <SelectTrigger className="w-[160px] h-10 text-sm bg-muted/40 hover:bg-muted/80 border-none rounded-full transition-colors focus:ring-0 focus:ring-offset-0">
                <SelectValue placeholder="Sort By" />
              </SelectTrigger>
              <SelectContent className="rounded-2xl shadow-lg border-brand-border/50">
                {SORT_OPTIONS.map(opt => (
                  <SelectItem key={opt.value} value={opt.value} className="rounded-xl">{opt.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Fabric */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground whitespace-nowrap">Fabric</span>
            <Select value={currentFabric} onValueChange={(val) => updateFilter('fabric', val)}>
              <SelectTrigger className="w-[140px] h-10 text-sm bg-muted/40 hover:bg-muted/80 border-none rounded-full transition-colors focus:ring-0 focus:ring-offset-0">
                <SelectValue placeholder="All Fabrics" />
              </SelectTrigger>
              <SelectContent className="rounded-2xl shadow-lg border-brand-border/50">
                <SelectItem value="all" className="rounded-xl">All Fabrics</SelectItem>
                {FABRICS.map(f => (
                  <SelectItem key={f} value={f} className="rounded-xl">{f}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Size */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground whitespace-nowrap">Size</span>
            <Select value={currentSize} onValueChange={(val) => updateFilter('size', val)}>
              <SelectTrigger className="w-[120px] h-10 text-sm bg-muted/40 hover:bg-muted/80 border-none rounded-full transition-colors focus:ring-0 focus:ring-offset-0">
                <SelectValue placeholder="All Sizes" />
              </SelectTrigger>
              <SelectContent className="rounded-2xl shadow-lg border-brand-border/50">
                <SelectItem value="all" className="rounded-xl">All Sizes</SelectItem>
                {SIZES.map(s => (
                  <SelectItem key={s} value={s} className="rounded-xl">{s}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* New Launch Toggle */}
          <Button
            variant="ghost"
            onClick={() => updateFilter('newLaunch', currentNewLaunch ? '' : 'true')}
            className={`h-10 rounded-full px-5 gap-2 transition-all duration-300 ${
              currentNewLaunch 
                ? 'bg-[#831843] text-white shadow-md hover:bg-[#831843]/90' 
                : 'bg-transparent text-[#831843] hover:bg-[#831843]/10'
            }`}
          >
            <Sparkles className={`size-4 ${currentNewLaunch ? 'animate-pulse' : 'opacity-80'}`} />
            <span className="text-sm tracking-wide">New Launch</span>
          </Button>

          {hasFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearAll}
              className="h-10 rounded-full px-4 gap-1.5 text-[11px] uppercase tracking-widest text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
            >
              <X className="size-3.5" /> Clear All
            </Button>
          )}
        </div>
    </div>
  );
}
