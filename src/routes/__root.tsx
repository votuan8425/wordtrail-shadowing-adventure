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
import { useEffect, useRef, useState, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Không tìm thấy trang</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Trang bạn tìm không tồn tại hoặc đã được chuyển đi.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground shadow-soft transition hover:brightness-[1.04] active:scale-[0.98] motion-reduce:transition-none"
          >
            Về trang chủ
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
          Trang chưa tải được
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Đã có lỗi xảy ra. Bạn thử tải lại trang hoặc quay về trang chủ.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground shadow-soft transition hover:brightness-[1.04] active:scale-[0.98] motion-reduce:transition-none"
          >
            Thử lại
          </button>
          <a
            href="/"
            className="inline-flex min-h-11 items-center justify-center rounded-xl border border-input bg-card px-5 py-2 text-sm font-semibold text-foreground shadow-soft transition hover:bg-accent active:scale-[0.98] motion-reduce:transition-none"
          >
            Về trang chủ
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
      { title: "Wordtrail — Học tiếng Hàn: từ vựng, luyện đề TOPIK I, shadowing" },
      {
        name: "description",
        content:
          "Wordtrail Shadowing Adventure: học từ vựng tiếng Hàn theo chủ đề, ôn tập lặp lại ngắt quãng, luyện đề TOPIK I và shadowing nghe nói theo.",
      },
      { property: "og:title", content: "Wordtrail — Học tiếng Hàn" },
      {
        property: "og:description",
        content: "Từ vựng, ngữ pháp, luyện đề TOPIK I và shadowing trong một app học mỗi ngày.",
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
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  useEffect(() => setNavigating(false), [pathname]);

  // Lớp phủ "Đang tải" không bao giờ kẹt quá 4 giây (route lỗi/đổi ý).
  useEffect(() => {
    if (!navigating) return;
    const t = setTimeout(() => setNavigating(false), 4000);
    return () => clearTimeout(t);
  }, [navigating]);

  // F-31: đồng bộ màn trong iframe với hash để Back/deep-link hoạt động.
  useEffect(() => {
    const sendHash = () => {
      iframeRef.current?.contentWindow?.postMessage(
        { krGoto: window.location.hash.replace(/^#\/?/, "") },
        window.location.origin,
      );
    };
    window.addEventListener("hashchange", sendHash);
    return () => window.removeEventListener("hashchange", sendHash);
  }, []);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      const data = event.data as { krNav?: unknown; krScreen?: unknown } | null;
      const to = data?.krNav;
      if (typeof to === "string" && to.startsWith("/")) {
        setNavigating(true);
        setTimeout(() => router.navigate({ to }), 30);
        return;
      }
      const screen = data?.krScreen;
      if (typeof screen === "string" && window.location.pathname === "/") {
        const hash = screen ? `#/${screen}` : "#/";
        if (window.location.hash !== hash) {
          window.history.pushState(null, "", hash);
        }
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
        ref={iframeRef}
        src="/hoc-tieng-han.html?v=44"
        title="Wordtrail — Học tiếng Hàn"
        className="fixed inset-0 h-full w-full border-0"
        style={{ visibility: onHome ? "visible" : "hidden", zIndex: onHome ? 0 : -1 }}
        aria-hidden={!onHome}
        inert={!onHome}
        onLoad={() => {
          if (window.location.hash) {
            iframeRef.current?.contentWindow?.postMessage(
              { krGoto: window.location.hash.replace(/^#\/?/, "") },
              window.location.origin,
            );
          }
        }}
      />
    </>
  );
}
