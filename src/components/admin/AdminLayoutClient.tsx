"use client";

import React, { useState, useCallback } from "react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminHeader } from "@/components/admin/AdminHeader";

import { ChevronLeft, ChevronRight } from 'lucide-react';

const SIDEBAR_MIN_PX = 56;   // collapsed icon-only width
const SIDEBAR_DEF_PX = 240;  // default fixed width

export default function AdminLayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {
  const [collapsed, setCollapsed] = useState(false);

  const handleCollapse = useCallback((val: boolean) => {
    setCollapsed(val);
  }, []);

  return (
    <div className="admin-layout">
      {/* Sidebar with controlled width */}
      <div
        className="admin-layout__sidebar-wrap transition-all duration-300 ease-in-out shrink-0 relative"
        style={{ width: collapsed ? SIDEBAR_MIN_PX : SIDEBAR_DEF_PX }}
      >
        <AdminSidebar collapsed={collapsed} onCollapse={handleCollapse} />
        
        {/* Edge Toggle Button */}
        <button
          className="admin-sidebar-edge-toggle"
          onClick={() => handleCollapse(!collapsed)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? (
            <ChevronRight className="size-3.5" />
          ) : (
            <ChevronLeft className="size-3.5" />
          )}
        </button>
      </div>

      {/* Main content area */}
      <div className="admin-layout__main">
        <AdminHeader />
        <main className="admin-layout__content bg-gray-50">
          {children}
        </main>
      </div>
    </div>
  );
}
