"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  BarChart3,
  Bell,
  Tag,
  Store,
  Layers,
} from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

const NAV_SECTIONS = [
  {
    label: "Overview",
    items: [
      { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard, badge: null },
      { name: "Analytics", href: "/admin/analytics", icon: BarChart3, badge: null },
    ],
  },
  {
    label: "Catalog",
    items: [
      { name: "Products", href: "/admin/products", icon: Package, badge: "18" },
      { name: "Inventory", href: "/admin/inventory", icon: Layers, badge: "3" },
      { name: "Collections", href: "/admin/collections", icon: Tag, badge: null },
    ],
  },
  {
    label: "Sales",
    items: [
      { name: "Orders", href: "/admin/orders", icon: ShoppingCart, badge: "3" },
      { name: "Customers", href: "/admin/customers", icon: Users, badge: null },
    ],
  },
  {
    label: "Store",
    items: [
      { name: "Storefront", href: "/", icon: Store, badge: null },
      { name: "Settings", href: "/admin/settings", icon: Settings, badge: null },
    ],
  },
];

interface AdminSidebarProps {
  collapsed: boolean;
  onCollapse: (v: boolean) => void;
}

export function AdminSidebar({ collapsed, onCollapse }: AdminSidebarProps) {
  const pathname = usePathname();
  const [tooltip, setTooltip] = useState<string | null>(null);

  return (
    <aside
      className={cn(
        "admin-sidebar group/sidebar",
        collapsed && "admin-sidebar--collapsed"
      )}
    >
      {/* Logo */}
      <div className="admin-sidebar__logo">
        {collapsed ? (
          <div className="admin-sidebar__logo-icon">
            <Sparkles className="size-4" />
          </div>
        ) : (
          <img
            src="/logo.png"
            alt="LIBAAS Logo"
            className="h-12 w-auto object-contain ml-2"
          />
        )}
      </div>

      {/* Navigation */}
      <nav className="admin-sidebar__nav">
        {NAV_SECTIONS.map((section) => (
          <div key={section.label} className="admin-sidebar__section">
            {!collapsed && (
              <p className="admin-sidebar__section-label">{section.label}</p>
            )}
            {section.items.map((item) => {
              const isActive =
                pathname === item.href ||
                (pathname.startsWith(item.href) &&
                  item.href !== "/admin/dashboard" &&
                  item.href !== "/admin");

              return (
                <div
                  key={item.name}
                  className="admin-sidebar__item-wrap"
                  onMouseEnter={() => collapsed && setTooltip(item.name)}
                  onMouseLeave={() => setTooltip(null)}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "admin-sidebar__item",
                      isActive && "admin-sidebar__item--active",
                      collapsed && "admin-sidebar__item--icon-only"
                    )}
                  >
                    <item.icon className="admin-sidebar__item-icon" />
                    {!collapsed && (
                      <span className="admin-sidebar__item-label">
                        {item.name}
                      </span>
                    )}
                    {!collapsed && item.badge && (
                      <span className="admin-sidebar__badge">{item.badge}</span>
                    )}
                  </Link>

                  {/* Tooltip when collapsed */}
                  {collapsed && tooltip === item.name && (
                    <div className="admin-sidebar__tooltip">
                      {item.name}
                      {item.badge && (
                        <span className="admin-sidebar__tooltip-badge">
                          {item.badge}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Bottom: collapse toggle + user */}
      <div className="admin-sidebar__footer">
        {/* User Avatar */}
        <div
          className={cn(
            "admin-sidebar__user",
            collapsed && "admin-sidebar__user--collapsed"
          )}
        >
          <div className="admin-sidebar__avatar">A</div>
          {!collapsed && (
            <div className="admin-sidebar__user-info">
              <p className="admin-sidebar__user-name">Admin</p>
              <p className="admin-sidebar__user-role">Store Manager</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
