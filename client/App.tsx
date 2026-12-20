import "./global.css";

import type { ComponentType, ReactElement } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import FileUpload from "./pages/FileUpload";
import Quoter from "./pages/Quoter";
import Catalog from "./pages/Catalog";
import ProductionPriority from "./pages/ProductionPriority";
import NotFound from "./pages/NotFound";
import { DataTablePage } from "@/components/dashboard/DataTablePage";
import { SectionPlaceholder } from "@/pages/SectionPlaceholder";
import { NAV_CATEGORIES, MISC_ITEM, type NavItem } from "@/lib/navConfig";
import { productionPageData } from "@/data/productionPageData";
import { productDevelopmentPageData } from "@/data/productDevelopmentPageData";

const queryClient = new QueryClient();

// Pages with real, hand-built functionality instead of the generic table view.
const FLAGSHIP_PAGES: Record<string, ComponentType> = {
  "production-priority": ProductionPriority,
  catalog: Catalog,
  quoter: Quoter,
};

const GENERIC_PAGE_DATA = { ...productionPageData, ...productDevelopmentPageData };

function buildItemRoutes() {
  const routes: ReactElement[] = [];

  for (const category of NAV_CATEGORIES) {
    const allItems: NavItem[] = [
      ...category.items,
      ...(category.subgroups?.flatMap((sg) => sg.items) ?? []),
    ];

    for (const item of allItems) {
      const Flagship = FLAGSHIP_PAGES[item.key];
      if (Flagship) {
        routes.push(<Route key={item.key} path={item.path} element={<Flagship />} />);
        continue;
      }

      if (category.built) {
        const data = GENERIC_PAGE_DATA[item.key];
        if (data) {
          routes.push(
            <Route
              key={item.key}
              path={item.path}
              element={
                <DataTablePage
                  title={item.label}
                  subtitle={item.desc}
                  columns={data.columns}
                  rows={data.rows}
                />
              }
            />,
          );
          continue;
        }
      }

      routes.push(
        <Route
          key={item.key}
          path={item.path}
          element={<SectionPlaceholder item={item} category={category} />}
        />,
      );
    }

    routes.push(
      <Route
        key={`section-${category.key}`}
        path={`/section/${category.key}`}
        element={<SectionPlaceholder category={category} />}
      />,
    );
  }

  return routes;
}

const itemRoutes = buildItemRoutes();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path={MISC_ITEM.path} element={<FileUpload />} />
            {itemRoutes}
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}
