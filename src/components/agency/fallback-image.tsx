import { useState } from "react";
import { Layers3 } from "lucide-react";

type FallbackImageProps = {
  src: string;
  alt: string;
  className?: string;
  loading?: "lazy" | "eager";
};

export function FallbackImage({ src, alt, className, loading = "lazy" }: FallbackImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className="flex h-full w-full flex-col items-center justify-center gap-2 bg-muted/60 p-6 text-center text-muted-foreground"
        role="img"
        aria-label={alt}
      >
        <Layers3 aria-hidden="true" size={28} strokeWidth={1.5} />
        <span className="text-xs font-medium">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      onError={() => setHasError(true)}
      {...(className ? { className } : {})}
    />
  );
}
