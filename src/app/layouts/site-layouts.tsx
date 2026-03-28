import Header from "@/components/layouts/header";
import React from "react";

function SiteLayouts({children}: Readonly<{children: React.ReactNode}>) {
  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <header className="fixed container mx-auto left-0 right-0 z-50">
        <Header />
      </header>
      <main className="grow relative">
        {children}
      </main>
    </div>
  );
}

export default SiteLayouts;
