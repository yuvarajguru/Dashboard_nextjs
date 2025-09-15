"use client";

import React from "react";
import DashboardLayout from "../components/DashboardLayout";
import ProductListTable from "../components/ProductListTable";

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardLayout>
      <div className="grid grid-cols-[1fr_420px] gap-6">
        <div className="min-h-[70vh]">
          <ProductListTable />
        </div>

        <div className="min-h-[70vh]">
          {children ?? (
            <div className="h-full flex items-center justify-center text-gray-400">
              Select a product to view details
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
