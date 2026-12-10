import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

/** Placeholder while an activity generates its questions (client-only). */
export function ActivitySkeleton() {
  return (
    <Card>
      <CardContent className="flex flex-col gap-6">
        <Skeleton className="h-5 w-40" />
        <Skeleton className="h-1.5 w-full" />
        <Skeleton className="h-48 w-full rounded-3xl" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {Array.from({ length: 4 }, (_, i) => (
            <Skeleton key={i} className="h-20 rounded-2xl" />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
