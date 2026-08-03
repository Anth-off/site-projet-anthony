import { Component, type ErrorInfo, type ReactNode } from "react";

interface ErrorBoundaryProps {
  readonly children: ReactNode;
}

interface ErrorBoundaryState {
  readonly hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public override state: ErrorBoundaryState = { hasError: false };

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public override componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error("Erreur d’affichage inattendue", error, info);
  }

  public override render(): ReactNode {
    if (this.state.hasError) {
      return (
        <main className="error-state">
          <p className="eyebrow">Quelque chose s’est mal passé</p>
          <h1>Cette page n’a pas pu s’afficher.</h1>
          <button type="button" onClick={() => window.location.reload()}>
            Réessayer
          </button>
        </main>
      );
    }

    return this.props.children;
  }
}
