
import { Suspense } from "react";
import AdoptPageContent from "./AdoptPageContent";

export default function AdoptPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <AdoptPageContent />
    </Suspense>
  );
}
