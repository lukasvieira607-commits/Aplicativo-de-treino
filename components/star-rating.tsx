import { Star } from "lucide-react";

interface StarRatingProps {
  rating: number;
  size?: "sm" | "md";
}

export function StarRating({ rating, size = "sm" }: StarRatingProps) {
  return (
    <div className="flex items-center gap-1 text-secondary">
      <Star className={size === "sm" ? "h-4 w-4 fill-current" : "h-5 w-5 fill-current"} />
      <span className="text-sm font-semibold text-foreground">{rating.toFixed(1)}</span>
    </div>
  );
}
