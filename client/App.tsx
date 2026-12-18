import "./global.css";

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
import FacetOverview from "./pages/facet/FacetOverview";
import FacetProduction from "./pages/facet/FacetProduction";
import FacetInventory from "./pages/facet/FacetInventory";
import FacetCatalog from "./pages/facet/FacetCatalog";
import FacetQuotes from "./pages/facet/FacetQuotes";
import FacetClients from "./pages/facet/FacetClients";
import FacetQuoteCalculator from "./pages/facet/FacetQuoteCalculator";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/file-upload" element={<FileUpload />} />
            <Route path="/quoter" element={<Quoter />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route
              path="/production-priority"
              element={<ProductionPriority />}
            />
            <Route path="/facet" element={<FacetOverview />} />
            <Route path="/facet/production" element={<FacetProduction />} />
            <Route path="/facet/inventory" element={<FacetInventory />} />
            <Route path="/facet/catalog" element={<FacetCatalog />} />
            <Route path="/facet/quotes" element={<FacetQuotes />} />
            <Route path="/facet/clients" element={<FacetClients />} />
            <Route
              path="/facet/quote-calculator"
              element={<FacetQuoteCalculator />}
            />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}
