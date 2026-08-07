import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { getRouteStatus, SiteRouter } from "./SiteRouter";

export interface RenderResult {
  readonly html: string;
  readonly status: number;
}

export function render(pathname: string): RenderResult {
  return {
    html: renderToString(
      <StrictMode>
        <ErrorBoundary>
          <SiteRouter pathname={pathname} />
        </ErrorBoundary>
      </StrictMode>,
    ),
    status: getRouteStatus(pathname),
  };
}
