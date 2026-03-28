"use client";

import { Suspense } from "react";
import { SearchResultsContent } from "@/components/SearchResults";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

export default function SearchPage() {
  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      <Navigation />
      <Suspense
        fallback={
          <div className="flex-1 flex items-center justify-center py-20">
            <div className="w-8 h-8 border-3 border-border border-t-primary rounded-full animate-spin" />
          </div>
        }
      >
        <SearchResultsContent />
      </Suspense>
      <Footer />
    </main>
  );
}
