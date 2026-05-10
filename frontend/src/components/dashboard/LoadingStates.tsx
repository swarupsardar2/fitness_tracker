import React from "react";

export const CardSkeleton: React.FC = () => (
  <div className="bg-card rounded-lg overflow-hidden border border-border animate-pulse">
    <div className="h-48 bg-secondary rounded-t-lg" />
    <div className="p-4">
      <div className="h-6 bg-secondary rounded mb-3 w-3/4" />
      <div className="h-4 bg-secondary rounded mb-2 w-1/2" />
      <div className="h-4 bg-secondary rounded mb-4" />
      <div className="h-10 bg-secondary rounded" />
    </div>
  </div>
);

export const GridSkeleton: React.FC<{ count?: number }> = ({ count = 6 }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {Array.from({ length: count }).map((_, i) => (
      <CardSkeleton key={i} />
    ))}
  </div>
);

interface EmptyStateProps {
  icon?: string;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon = "🔍",
  title,
  description,
  actionLabel,
  onAction,
}) => (
  <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
    <div className="text-6xl mb-4">{icon}</div>
    <h3 className="font-display text-2xl font-bold text-foreground mb-2">
      {title}
    </h3>
    {description && (
      <p className="text-muted-foreground mb-6 max-w-md">{description}</p>
    )}
    {actionLabel && onAction && (
      <button
        onClick={onAction}
        className="bg-primary text-primary-foreground font-display font-semibold px-6 py-3 rounded-lg hover:bg-primary/90 transition-all duration-200"
      >
        {actionLabel}
      </button>
    )}
  </div>
);

export const ListSkeleton: React.FC<{ count?: number }> = ({ count = 5 }) => (
  <div className="space-y-4">
    {Array.from({ length: count }).map((_, i) => (
      <div key={i} className="bg-card rounded-lg p-4 border border-border animate-pulse">
        <div className="h-6 bg-secondary rounded mb-3 w-1/2" />
        <div className="h-4 bg-secondary rounded mb-2" />
        <div className="h-4 bg-secondary rounded w-3/4" />
      </div>
    ))}
  </div>
);
