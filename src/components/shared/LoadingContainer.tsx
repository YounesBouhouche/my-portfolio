import LogoAnimation from "./LogoAnimation";
import "./LoadingContainer.css";
import "./LoadingOverlay.css";

interface LoadingContainerProps<T> {
  data: [T | null, string | null, boolean];
  className?: string;
  size?: number;
  fullscreen?: boolean;
  children: (data: T) => React.ReactNode;
}

export default function LoadingContainer<T>({
  data,
  className,
  size = 180,
  fullscreen = false,
  children,
}: LoadingContainerProps<T>) {
  const [fetchedData, error, isFetching] = data;

  if (isFetching) {
    if (fullscreen) {
      return (
        <div className="loading-overlay" role="status" aria-label="Loading">
          <LogoAnimation size={size} />
        </div>
      );
    }

    return (
      <div className={`loading-container ${className || ""}`}>
        <LogoAnimation size={size} />
      </div>
    );
  }

  if (error) {
    return (
      <div className={`loading-container ${className || ""}`}>
        <div className="error-container border border-red-500/30 bg-surface p-6 max-w-md w-full text-center">
          <div className="text-red-500 font-mono text-xs uppercase tracking-widest mb-2 font-semibold">
            Unable to load data
          </div>
          <div className="text-ink-secondary font-body text-sm mb-4">{error}</div>
          <button
            type="button"
            className="btn-ghost text-xs py-2 px-4"
            onClick={() => window.location.reload()}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return <>{children(fetchedData!)}</>;
}
