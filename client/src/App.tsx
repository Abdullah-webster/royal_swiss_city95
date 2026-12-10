// Royal Swiss City luxury editorial experience
import { lazy, Suspense, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import Home from "./pages/Home";
import FloatingContacts from "./components/FloatingContacts";
import { CustomScrollbar } from "./components/CustomScrollbar";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

const Developer = lazy(() => import("./pages/Developer"));
const Enquire = lazy(() => import("./pages/Enquire"));
const TheCity = lazy(() => import("./pages/TheCity"));
const FAQ = lazy(() => import("./pages/FAQ"));
const PaymentPlan = lazy(() => import("./pages/PaymentPlan"));
const Location = lazy(() => import("./pages/Location"));
const NotFound = lazy(() => import("./pages/NotFound"));

export default function App() {
  const [location] = useLocation();
  const isInitialMount = useRef(true);

  // Normalize path to handle trailing slashes consistently (e.g. /payment-plan/ -> /payment-plan)
  const normalizedPath = (location.replace(/\/+$/, "") || "/").toLowerCase();

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    if (typeof window !== "undefined" && typeof window.fbq === "function") {
      window.fbq("track", "PageView");
    }
  }, [normalizedPath]);

  let page;

  if (normalizedPath === "/") {
    page = <Home />;
  } else if (normalizedPath === "/developer") {
    page = (
      <Suspense fallback={<div style={{ minHeight: "100vh", background: "#0B1E2B" }} />}>
        <Developer />
      </Suspense>
    );
  } else if (normalizedPath === "/payment-plan") {
    page = (
      <Suspense fallback={<div style={{ minHeight: "100vh", background: "#0B1E2B" }} />}>
        <PaymentPlan />
      </Suspense>
    );
  } else if (normalizedPath === "/location") {
    page = (
      <Suspense fallback={<div style={{ minHeight: "100vh", background: "#0B1E2B" }} />}>
        <Location />
      </Suspense>
    );
  } else if (normalizedPath === "/the-city") {
    page = (
      <Suspense fallback={<div style={{ minHeight: "100vh", background: "#0B1E2B" }} />}>
        <TheCity />
      </Suspense>
    );
  } else if (normalizedPath === "/enquire") {
    page = (
      <Suspense fallback={<div style={{ minHeight: "100vh", background: "#0B1E2B" }} />}>
        <Enquire />
      </Suspense>
    );
  } else if (normalizedPath === "/faq") {
    page = (
      <Suspense fallback={<div style={{ minHeight: "100vh", background: "#0B1E2B" }} />}>
        <FAQ />
      </Suspense>
    );
  } else if (normalizedPath === "/projects") {
    page = (
      <Suspense fallback={<div style={{ minHeight: "100vh", background: "#0B1E2B" }} />}>
        <Developer />
      </Suspense>
    );
  } else {
    page = (
      <Suspense fallback={<div style={{ minHeight: "100vh", background: "#0B1E2B" }} />}>
        <NotFound />
      </Suspense>
    );
  }

  return (
    <>
      {page}
      <FloatingContacts />
      <CustomScrollbar />
    </>
  );
}
