"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Bell, Search, ChevronRight, SunMedium, Moon, ExternalLink } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

// Build breadcrumbs from pathname
function useBreadcrumbs() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);
  const crumbs: { label: string; href: string }[] = [];

  let path = "";
  for (const seg of segments) {
    path += `/${seg}`;
    crumbs.push({
      label: seg.charAt(0).toUpperCase() + seg.slice(1).replace(/-/g, " "),
      href: path,
    });
  }
  return crumbs;
}

const NOTIFICATIONS = [
  { id: 1, text: "New order #LCC-0043 received", time: "2m ago", unread: true },
  { id: 2, text: "Stock low: Gold Organza Saree (2 left)", time: "15m ago", unread: true },
  { id: 3, text: "Payment confirmed for #LCC-0041", time: "1h ago", unread: false },
];

export function AdminHeader() {
  const breadcrumbs = useBreadcrumbs();
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const unreadCount = NOTIFICATIONS.filter((n) => n.unread).length;

  return (
    <header className="admin-header">
      {/* Left: Breadcrumbs */}
      <div className="admin-header__breadcrumbs">
        {breadcrumbs.map((crumb, i) => (
          <span key={crumb.href} className="admin-header__breadcrumb-item">
            {i > 0 && <ChevronRight className="size-3 mx-1.5 text-gray-300" />}
            {i === breadcrumbs.length - 1 ? (
              <span className="admin-header__breadcrumb--active">{crumb.label}</span>
            ) : (
              <Link href={crumb.href} className="admin-header__breadcrumb--link">
                {crumb.label}
              </Link>
            )}
          </span>
        ))}
      </div>

      {/* Right: Search + Actions */}
      <div className="admin-header__actions">
        {/* Search */}
        <div className={cn("admin-header__search", searchFocused && "admin-header__search--focused")}>
          <Search className="admin-header__search-icon" />
          <input
            className="admin-header__search-input"
            placeholder="Quick search... (⌘K)"
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
          />
        </div>

        {/* View Store link */}
        <Link href="/" className="admin-header__action-btn" title="View storefront">
          <ExternalLink className="size-4" />
        </Link>

        {/* Notifications */}
        <div className="relative">
          <button
            className="admin-header__action-btn"
            onClick={() => setNotifOpen(!notifOpen)}
            aria-label="Notifications"
          >
            <Bell className="size-4" />
            {unreadCount > 0 && (
              <span className="admin-header__notif-badge">{unreadCount}</span>
            )}
          </button>

          {notifOpen && (
            <>
              <div className="admin-header__overlay" onClick={() => setNotifOpen(false)} />
              <div className="admin-header__notif-panel">
                <div className="admin-header__notif-header">
                  <p className="admin-header__notif-title">Notifications</p>
                  <span className="admin-header__notif-count">{unreadCount} new</span>
                </div>
                <div className="admin-header__notif-list">
                  {NOTIFICATIONS.map((n) => (
                    <div
                      key={n.id}
                      className={cn(
                        "admin-header__notif-item",
                        n.unread && "admin-header__notif-item--unread"
                      )}
                    >
                      {n.unread && <span className="admin-header__notif-dot" />}
                      <div className="flex-1 min-w-0">
                        <p className="admin-header__notif-text">{n.text}</p>
                        <p className="admin-header__notif-time">{n.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="admin-header__notif-footer">
                  <button className="admin-header__notif-all">Mark all as read</button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* User Avatar */}
        <button className="admin-header__user-avatar" title="Admin settings">
          A
        </button>
      </div>
    </header>
  );
}
