import React from "react";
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
import Article from "./components/Article/Article.jsx";
import Home from "./components/Home/Home.jsx";
import About from "./pages/About/About.jsx";
import Disclaimer from "./pages/Disclaimer/Disclaimer.jsx";
import Terms from "./pages/Terms/Terms.jsx";
import Privacy from "./pages/Privacy/Privacy.jsx";
import Editorial from "./pages/Editorial/Editorial.jsx";
import Contact from "./pages/Contact/Contact.jsx";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "./context/ThemeContext";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route path="" element={<Home />} />
      <Route path="article/:slug" element={<Article />} />
      <Route path="about" element={<About />} />
      <Route path="disclaimer" element={<Disclaimer />} />
      <Route path="terms" element={<Terms />} />
      <Route path="privacy" element={<Privacy />} />
      <Route path="editorial" element={<Editorial />} />
      <Route path="contact" element={<Contact />} />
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
