import React, { Suspense, lazy } from "react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import {
  createBrowserRouter,
  RouterProvider,
  Route,
  createRoutesFromElements,
} from "react-router-dom";

import "./index.css";
import App from "./App.jsx";

// Lazy load route components for code splitting
const Home = lazy(() => import("./components/Home/Home.jsx"));
const Article = lazy(() => import("./components/Article/Article.jsx"));
const About = lazy(() => import("./pages/About/About.jsx"));
const Disclaimer = lazy(() => import("./pages/Disclaimer/Disclaimer.jsx"));
const Terms = lazy(() => import("./pages/Terms/Terms.jsx"));
const Privacy = lazy(() => import("./pages/Privacy/Privacy.jsx"));
const Editorial = lazy(() => import("./pages/Editorial/Editorial.jsx"));
const Contact = lazy(() => import("./pages/Contact/Contact.jsx"));

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "./context/ThemeContext";

// Loading fallback component for route transitions
const PageLoader = () => (
  <div style={{
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "100vh",
    backgroundColor: "var(--color-background)"
  }}>
    <div style={{
      width: "40px",
      height: "40px",
      border: "3px solid var(--color-border)",
      borderTop: "3px solid var(--color-primary)",
      borderRadius: "50%",
      animation: "spin 0.8s linear infinite"
    }} />
    <style>{`
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    `}</style>
  </div>
);

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route
        path=""
        element={
          <Suspense fallback={<PageLoader />}>
            <Home />
          </Suspense>
        }
      />
      <Route
        path="article/:slug"
        element={
          <Suspense fallback={<PageLoader />}>
            <Article />
          </Suspense>
        }
      />
      <Route
        path="about"
        element={
          <Suspense fallback={<PageLoader />}>
            <About />
          </Suspense>
        }
      />
      <Route
        path="disclaimer"
        element={
          <Suspense fallback={<PageLoader />}>
            <Disclaimer />
          </Suspense>
        }
      />
      <Route
        path="terms"
        element={
          <Suspense fallback={<PageLoader />}>
            <Terms />
          </Suspense>
        }
      />
      <Route
        path="privacy"
        element={
          <Suspense fallback={<PageLoader />}>
            <Privacy />
          </Suspense>
        }
      />
      <Route
        path="editorial"
        element={
          <Suspense fallback={<PageLoader />}>
            <Editorial />
          </Suspense>
        }
      />
      <Route
        path="contact"
        element={
          <Suspense fallback={<PageLoader />}>
            <Contact />
          </Suspense>
        }
      />
    </Route>
  )
);

// Configure React Query with optimistic updates and stale time
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Data stays fresh for 5 minutes before refetching
      staleTime: 5 * 60 * 1000,
      // Cache data for 10 minutes
      gcTime: 10 * 60 * 1000,
      // Retry failed requests 3 times
      retry: 3,
      // Refetch on window focus for real-time data
      refetchOnWindowFocus: true,
      // Don't refetch on mount if data is fresh
      refetchOnMount: false,
      // Show previous data while fetching new data (optimistic updates)
      placeholderData: (previousData) => previousData,
    },
  },
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </ThemeProvider>
  </StrictMode>
);
