interface CardProps {
    children: React.ReactNode;
    className?: string;
  }

  export function Card({ children, className }: CardProps) {
    return (
      <div className={`bg-card shadow-lg rounded-2xl p-4 mb-4 border border-border/40 ${className}`}>
        {children}
      </div>
    );
  }

  export function CardHeader({ children, className }: CardProps) {
    return <div className={`border-b border-border/60 pb-2 mb-3 ${className}`}>{children}</div>;
  }

  export function CardTitle({ children, className }: CardProps) {
    return <h2 className={`font-display text-lg text-foreground font-semibold ${className}`}>{children}</h2>;
  }

  export function CardDescription({ children, className }: CardProps) {
    return <p className={`text-sm text-muted-foreground ${className}`}>{children}</p>;
  }

  export function CardContent({ children, className }: CardProps) {
    return <div className={`${className}`}>{children}</div>;
  }
