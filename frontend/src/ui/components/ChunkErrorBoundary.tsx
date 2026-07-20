import { Component, type ReactNode } from 'react';

type Props = { children: ReactNode };
type State = { error: Error | null };

export class ChunkErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error) {
    if (/Loading chunk|Failed to fetch dynamically imported module/i.test(error.message)) {
      if (!sessionStorage.getItem('chunk-reload-attempt')) {
        sessionStorage.setItem('chunk-reload-attempt', '1');
        location.reload();
      }
    }
  }

  handleRetry = () => {
    sessionStorage.removeItem('chunk-reload-attempt');
    location.reload();
  };

  render() {
    if (this.state.error) {
      return (
        <div className="chunk-error">
          <h2>No pudimos cargar esta sección</h2>
          <p>Probablemente sea un problema temporal de red.</p>
          <button type="button" onClick={this.handleRetry} className="btn btn-primary">
            Reintentar
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
