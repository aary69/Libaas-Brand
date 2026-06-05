import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface KpiCardProps {
  label:    string;
  value:    string | number;
  change?:  string;
  positive?: boolean;
  icon?:    string;
}

export default function KpiCard({ label, value, change, positive, icon }: KpiCardProps) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-xs uppercase tracking-widest text-muted-foreground font-medium">
            {label}
          </CardTitle>
          {icon && <span className="text-xl">{icon}</span>}
        </div>
      </CardHeader>
      <CardContent>
        <p className="font-display text-3xl font-normal">{value}</p>
        {change && (
          <p className={`mt-1 text-xs ${positive !== false ? 'text-emerald-600' : 'text-destructive'}`}>
            {positive !== false ? '↑' : '↓'} {change}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
