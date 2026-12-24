import {Component, ReactNode, Suspense} from "react";

interface ProviderBoundaryProps {
  children: ReactNode;
  name: string;
  skeletonText: string
  errorMessage: string;
  onRetry: () => void;
}

function Skeleton({ text }: { text: string }) {
  return (
    <div className="shell__skeleton" role="status">
      {text}
      <div className="shell__placeholders" aria-hidden="true">
        <span /><span /><span /><span />
      </div>
    </div>
  );
}

export class ProviderBoundary extends Component<
  ProviderBoundaryProps,
  { error: Error | null }
> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error(
      `Error in ${this.props.name} boundary:`,
      error,
      errorInfo
    );
  }

  render() {
    if (this.state.error) {
      return (
        <div className="shell__alert" role="alert">
          <p>{this.props.errorMessage}</p>
          <button className="shell__retry" type="button"
                  onClick={this.props.onRetry}>
            Попробовать снова
          </button>
        </div>
      );
    }
    return (
      <Suspense fallback={<Skeleton text={this.props.skeletonText}/>}>
        {this.props.children}
      </Suspense>
    );
  }
}
