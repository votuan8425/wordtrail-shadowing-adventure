import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  useRouterState,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground shadow-soft transition hover:brightness-[1.04] active:scale-[0.98] motion-reduce:transition-none"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground shadow-soft transition hover:brightness-[1.04] active:scale-[0.98] motion-reduce:transition-none"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex min-h-11 items-center justify-center rounded-xl border border-input bg-card px-5 py-2 text-sm font-semibold text-foreground shadow-soft transition hover:bg-accent active:scale-[0.98] motion-reduce:transition-none"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Học Từ Vựng Tiếng Hàn" },
      {
        name: "description",
        content: "Học từ vựng tiếng Hàn theo chủ đề với flashcard, trắc nghiệm và ôn tập.",
      },
      { property: "og:title", content: "Học Từ Vựng Tiếng Hàn" },
      {
        property: "og:description",
        content: "Flashcard, trắc nghiệm, công thức chia động từ chi tiết.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="vi">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  // Register the offline-video service worker (public/sw.js). Client-only
  // and best-effort: browsers without service workers just skip it, and a
  // failed registration must never break the app.
  useEffect(() => {
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <LearningShell />
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}

/**
 * The main study app is a standalone HTML page kept mounted in a full-screen iframe so its
 * state survives navigation. Other pages render above it; the iframe asks the router to
 * navigate by posting { krNav: "/path" }.
 */
function LearningShell() {
  const router = useRouter();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const pending = useRouterState({ select: (s) => s.status === "pending" });
  const [navigating, setNavigating] = useState(false);

  useEffect(() => setNavigating(false), [pathname]);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      const to = (event.data as { krNav?: unknown } | null)?.krNav;
      if (typeof to === "string" && to.startsWith("/")) {
        setNavigating(true);
        setTimeout(() => router.navigate({ to }), 30);
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [router]);

  const onHome = pathname === "/";

  return (
    <>
      {(navigating || pending) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/85 backdrop-blur-sm">
          <div
            className="h-10 w-10 animate-spin rounded-full border-[3px] border-muted border-t-primary motion-reduce:animate-none"
            aria-label="Đang tải"
          />
        </div>
      )}
      <iframe
        src="/hoc-tieng-han.html?v=32"
        title="Học Từ Vựng Tiếng Hàn"
        className="fixed inset-0 h-full w-full border-0"
        style={{ visibility: onHome ? "visible" : "hidden", zIndex: onHome ? 0 : -1 }}
      />
    </>
  );
}
