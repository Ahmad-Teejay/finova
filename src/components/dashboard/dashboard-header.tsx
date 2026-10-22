
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bell,
  ArrowLeftRight,
  Wallet,
  Landmark,
  ShieldCheck,
  ChevronDown,
  UserRound,
  Settings,
  LogOut,
  CheckCheck,
  X,
  LoaderCircle,
} from "lucide-react";
import { toast } from "sonner";

interface DashboardHeaderProps {
  username: string;
}

interface NotificationItem {
  _id: string;
  type: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

function getRelativeTime(date: string, currentTime: number): string {
  const createdAt = new Date(date);

  if (Number.isNaN(createdAt.getTime())) return "";

  const difference = Math.max(
    0,
    Math.floor((currentTime - createdAt.getTime()) / 1000)
  );

  if (difference < 60) return "Just now";

  const minutes = Math.floor(difference / 60);
  if (minutes < 60) return `${minutes}m ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;

  const days = Math.floor(hours / 24);
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days}d ago`;

  const currentYear = new Date(currentTime).getFullYear();

  return createdAt.toLocaleDateString("en-NG", {
    day: "numeric",
    month: "short",
    year:
      createdAt.getFullYear() !== currentYear ? "numeric" : undefined,
  });
}

export default function DashboardHeader({
  username,
}: DashboardHeaderProps) {
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isLoadingNotifications, setIsLoadingNotifications] = useState(true);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [notificationsTime, setNotificationsTime] = useState(0);

  const initial = username.trim().charAt(0).toUpperCase() || "U";

  useEffect(() => {
    let cancelled = false;

    const fetchNotifications = async () => {
      try {
        const response = await fetch("/api/notifications");

        if (!response.ok) {
          throw new Error("Could not load notifications");
        }

        const data = await response.json();

        if (!cancelled && data.success) {
          setNotifications(data.notifications ?? []);
          setUnreadCount(data.unreadCount ?? 0);
          setNotificationsTime(Date.now());
        }
      } catch (error) {
        console.error("Failed to fetch notifications:", error);
      } finally {
        if (!cancelled) {
          setIsLoadingNotifications(false);
        }
      }
    };

    fetchNotifications();

    return () => {
      cancelled = true;
    };
  }, []);

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "transfer":
        return <ArrowLeftRight className="h-4 w-4" />;
      case "deposit":
        return <Wallet className="h-4 w-4" />;
      case "withdrawal":
        return <Landmark className="h-4 w-4" />;
      case "security":
        return <ShieldCheck className="h-4 w-4" />;
      default:
        return <Bell className="h-4 w-4" />;
    }
  };

  const markAsRead = async (notificationId: string) => {
    const notification = notifications.find(
      (item) => item._id === notificationId
    );

    if (!notification || notification.isRead) return;

    try {
      const response = await fetch(
        `/api/notifications/${notificationId}`,
        {
          method: "PATCH",
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        toast.error("Could not update notification");
        return;
      }

      setNotifications((current) =>
        current.map((item) =>
          item._id === notificationId
            ? { ...item, isRead: true }
            : item
        )
      );

      setUnreadCount((count) => Math.max(0, count - 1));
    } catch (error) {
      console.error("Failed to mark notification as read:", error);
      toast.error("Something went wrong");
    }
  };

  const markAllAsRead = async () => {
    if (unreadCount === 0) return;

    try {
      const response = await fetch(
        "/api/notifications/mark-all-read",
        {
          method: "PATCH",
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        toast.error("Could not update notifications");
        return;
      }

      setNotifications((current) =>
        current.map((item) => ({ ...item, isRead: true }))
      );

      setUnreadCount(0);
      toast.success("All notifications marked as read");
    } catch (error) {
      console.error("Failed to mark all notifications as read:", error);
      toast.error("Something went wrong");
    }
  };

  const handleLogout = async () => {
    if (isLoggingOut) return;

    setIsLoggingOut(true);

    try {
      const response = await fetch("/api/users/logout", {
        method: "POST",
      });

      if (!response.ok) {
        throw new Error("Logout failed");
      }

      setIsOpen(false);
      router.replace("/login");
      router.refresh();
    } catch (error) {
      console.error("Logout failed:", error);
      toast.error("Unable to log out. Please try again.");
      setIsLoggingOut(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/95">
      <div className="flex min-h-19 items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/dashboard"
          className="flex min-w-0 items-center gap-3"
          aria-label="Finova dashboard"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-[#071A3D] via-[#0B2855] to-[#06142E] text-xl font-bold text-white shadow-md shadow-blue-950/15">
            F
          </div>

          <div className="min-w-0">
            <h1 className="text-lg font-bold tracking-tight text-slate-950 dark:text-white sm:text-xl">
              Finova
            </h1>
            <p className="hidden text-xs text-slate-500 dark:text-slate-400 sm:block">
              Your money, under control.
            </p>
          </div>
        </Link>

        {/* Right side */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Notifications */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setIsNotificationOpen((open) => !open);
                setIsOpen(false);
              }}
              aria-label={`Notifications${
                unreadCount ? `, ${unreadCount} unread` : ""
              }`}
              aria-expanded={isNotificationOpen}
              className={`relative flex h-11 w-11 items-center justify-center rounded-xl border transition ${
                isNotificationOpen
                  ? "border-blue-200 bg-blue-50 text-[#0B2855] dark:border-blue-900 dark:bg-blue-950 dark:text-blue-200"
                  : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              }`}
            >
              <Bell className="h-5 w-5" />

              {unreadCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-white bg-red-500 px-1 text-[10px] font-bold text-white dark:border-slate-950">
                  {unreadCount > 99 ? "99+" : unreadCount}
                </span>
              )}
            </button>

            {isNotificationOpen && (
              <>
                <button
                  type="button"
                  aria-label="Close notifications"
                  onClick={() => setIsNotificationOpen(false)}
                  className="fixed inset-0 z-40 cursor-default"
                />

                <div className="absolute right-0 top-full z-50 mt-3 w-[min(360px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-950 sm:w-95">
                  <div className="flex items-center justify-between border-b border-slate-100 px-4 py-4 dark:border-slate-800">
                    <div>
                      <h2 className="font-semibold text-slate-900 dark:text-white">
                        Notifications
                      </h2>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        {unreadCount > 0
                          ? `${unreadCount} unread notification${
                              unreadCount === 1 ? "" : "s"
                            }`
                          : "You're all caught up"}
                      </p>
                    </div>

                    <div className="flex items-center gap-1">
                      {unreadCount > 0 && (
                        <button
                          type="button"
                          onClick={markAllAsRead}
                          className="flex items-center gap-1 rounded-lg px-2 py-2 text-xs font-medium text-[#0B2855] hover:bg-blue-50 dark:text-blue-300 dark:hover:bg-slate-800"
                        >
                          <CheckCheck className="h-4 w-4" />
                          <span className="hidden sm:inline">
                            Mark all read
                          </span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => setIsNotificationOpen(false)}
                        aria-label="Close notifications"
                        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="max-h-[min(420px,65vh)] overflow-y-auto">
                    {isLoadingNotifications ? (
                      <div className="flex items-center justify-center gap-2 px-4 py-10 text-sm text-slate-500">
                        <LoaderCircle className="h-4 w-4 animate-spin" />
                        Loading notifications...
                      </div>
                    ) : notifications.length === 0 ? (
                      <div className="px-5 py-10 text-center">
                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500 dark:bg-slate-900">
                          <Bell className="h-5 w-5" />
                        </div>
                        <p className="mt-3 text-sm font-medium text-slate-800 dark:text-slate-200">
                          No notifications yet
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          Updates about your wallet will appear here.
                        </p>
                      </div>
                    ) : (
                      notifications.map((notification) => (
                        <button
                          key={notification._id}
                          type="button"
                          onClick={() => markAsRead(notification._id)}
                          className={`flex w-full items-start gap-3 border-b border-slate-100 px-4 py-4 text-left transition last:border-b-0 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900 ${
                            !notification.isRead
                              ? "bg-blue-50/60 dark:bg-blue-950/20"
                              : ""
                          }`}
                        >
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#071A3D]/[0.07] text-[#0B2855] dark:bg-blue-400/10 dark:text-blue-300">
                            {getNotificationIcon(notification.type)}
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                {notification.title}
                              </p>

                              {!notification.isRead && (
                                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-blue-600" />
                              )}
                            </div>

                            <p className="mt-1 text-sm leading-5 text-slate-600 dark:text-slate-400">
                              {notification.message}
                            </p>

                            <p className="mt-2 text-xs text-slate-400">
                              {notificationsTime === 0
                                ? ""
                                : getRelativeTime(
                                    notification.createdAt,
                                    notificationsTime
                                  )}
                            </p>
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Account menu */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setIsOpen((open) => !open);
                setIsNotificationOpen(false);
              }}
              aria-label="Open account menu"
              aria-expanded={isOpen}
              className={`flex items-center gap-2 rounded-xl border p-1.5 pr-2.5 transition ${
                isOpen
                  ? "border-blue-200 bg-blue-50 dark:border-blue-900 dark:bg-blue-950"
                  : "border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800"
              }`}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-br from-[#071A3D] to-[#0B2855] text-sm font-bold text-white">
                {initial}
              </span>

              <span className="hidden max-w-28 truncate text-sm font-medium text-slate-700 dark:text-slate-200 sm:block">
                {username}
              </span>

              <ChevronDown
                className={`hidden h-4 w-4 text-slate-400 transition sm:block ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isOpen && (
              <>
                <button
                  type="button"
                  aria-label="Close account menu"
                  onClick={() => setIsOpen(false)}
                  className="fixed inset-0 z-40 cursor-default"
                />

                <div className="absolute right-0 top-full z-50 mt-3 w-[min(260px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-950">
                  <div className="flex items-center gap-3 border-b border-slate-100 px-3 py-3 dark:border-slate-800">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-[#071A3D] to-[#0B2855] font-bold text-white">
                      {initial}
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                        {username}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Finova Account
                      </p>
                    </div>
                  </div>

                  <div className="space-y-1 py-2">
                    <Link
                      href="/dashboard/profile"
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900"
                    >
                      <UserRound className="h-4 w-4 text-slate-500" />
                      Profile
                    </Link>

                    <Link
                      href="/dashboard/settings"
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900"
                    >
                      <Settings className="h-4 w-4 text-slate-500" />
                      Settings
                    </Link>

                    <Link
                      href="/dashboard/security"
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900"
                    >
                      <ShieldCheck className="h-4 w-4 text-slate-500" />
                      PIN &amp; Security
                    </Link>
                  </div>

                  <div className="border-t border-slate-100 pt-2 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={handleLogout}
                      disabled={isLoggingOut}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60 dark:text-red-400 dark:hover:bg-red-950/30"
                    >
                      {isLoggingOut ? (
                        <LoaderCircle className="h-4 w-4 animate-spin" />
                      ) : (
                        <LogOut className="h-4 w-4" />
                      )}
                      {isLoggingOut ? "Logging out..." : "Log out"}
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
