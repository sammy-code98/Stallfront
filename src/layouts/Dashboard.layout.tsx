import { Suspense, useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router";
import { Drawer, DrawerBody, DrawerContent } from "@heroui/react";
import { LuLock, LuLogOut, LuMenu, LuX } from "react-icons/lu";
import type { Store, User } from "@/api/contracts";
import { useLogout, useMe, useOrderCounts, useStore } from "@/api/queries";
import { AuthRoutes, dashboardRoutes } from "@/types/routes";
import Logo from "@/assets/logo.svg";
import { BlockSkeleton } from "@/components/Dashboard/ui/Skeleton";
import { navItems } from "./dashboardNav";

function PageSkeleton() {
  return (
    <div className="space-y-6">
      <BlockSkeleton className="h-9 w-48" />
      <BlockSkeleton className="h-64" />
    </div>
  );
}

function StoreAvatar({
  store,
  className,
}: {
  store: Store;
  className: string;
}) {
  if (store.logoUrl) {
    return (
      <img
        src={store.logoUrl}
        alt=""
        className={`${className} shrink-0 rounded-md object-cover`}
      />
    );
  }
  return (
    <span
      aria-hidden
      className={`${className} flex shrink-0 items-center justify-center rounded-md bg-brand-primary-100 font-semibold text-brand-black`}
    >
      {store.name.trim().charAt(0).toUpperCase() || "S"}
    </span>
  );
}

/** The dark navigation panel: the desktop sidebar and the phone menu. */
function NavPanel({
  user,
  store,
  pendingOrders,
  onClose,
}: {
  user: User;
  store: Store;
  pendingOrders: number;
  onClose?: () => void;
}) {
  const navigate = useNavigate();
  const logout = useLogout();
  const approved = store.status === "approved";

  return (
    <div className="flex h-full flex-col bg-brand-black3 text-brand-white-100">
      <div className="flex items-center justify-between px-5 pb-6 pt-5">
        <Link
          to={dashboardRoutes.home}
          className="flex items-center gap-2 rounded-md"
        >
          <img src={Logo} alt="" className="size-7" />
          <span className="text-lg font-semibold tracking-tight">
            Stallfront
          </span>
        </Link>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="-mr-2 rounded-md p-2 text-brand-white-100/80 hover:bg-brand-white-100/10 hover:text-brand-white-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-white-100"
          >
            <LuX className="size-5" />
          </button>
        )}
      </div>

      <div className="mx-3 mb-6 flex items-center gap-3 rounded-lg bg-brand-white-100/[0.06] px-3 py-3">
        <StoreAvatar store={store} className="size-9" />
        <div className="min-w-0">
          <p className="truncate font-medium">{store.name || "Your store"}</p>
          <p className="truncate text-sm text-brand-white-100/60">
            {user.isDemo
              ? "Demo store, sample data"
              : approved
                ? "Open for orders"
                : "Under review"}
          </p>
        </div>
      </div>

      <nav aria-label="Dashboard" className="flex-1 overflow-y-auto px-3">
        <ul className="space-y-0.5">
          {navItems.map((item) => {
            const locked = item.needsApproval && !approved;
            const badge =
              item.to === dashboardRoutes.orders && pendingOrders > 0
                ? pendingOrders
                : null;
            return (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-md px-3 py-2.5 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-brand-white-100 ${
                      isActive
                        ? "bg-brand-white-100/10 text-brand-white-100"
                        : "text-brand-white-100/65 hover:bg-brand-white-100/[0.06] hover:text-brand-white-100"
                    }`
                  }
                >
                  <item.icon aria-hidden className="size-5 shrink-0" />
                  <span className="flex-1">{item.label}</span>
                  {locked && (
                    <LuLock
                      aria-label="Opens when your store is approved"
                      className="size-3.5 text-brand-white-100/45"
                    />
                  )}
                  {badge !== null && (
                    <span
                      aria-label={`${badge} new`}
                      className="min-w-6 rounded-md bg-brand-white-100/15 px-1.5 text-center text-sm font-medium tabular-nums text-brand-white-100"
                    >
                      {badge}
                    </span>
                  )}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-brand-white-100/10 px-3 py-4">
        <div className="flex items-center gap-3 px-3">
          <span
            aria-hidden
            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-white-100/10 font-medium"
          >
            {user.firstName.charAt(0)}
            {user.lastName.charAt(0)}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">
              {user.firstName} {user.lastName}
            </p>
            <p className="truncate text-sm text-brand-white-100/60">
              {user.email}
            </p>
          </div>
          <button
            type="button"
            aria-label="Log out"
            title="Log out"
            disabled={logout.isPending}
            onClick={() =>
              logout.mutate(undefined, {
                onSettled: () => navigate(AuthRoutes.home),
              })
            }
            className="-mr-2 rounded-md p-2 text-brand-white-100/65 transition-colors hover:bg-brand-white-100/10 hover:text-brand-white-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-white-100 disabled:opacity-50"
          >
            <LuLogOut className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function DashboardLayout() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  // The route guard has loaded both before this layout renders.
  const { data: user } = useMe();
  const { data: store } = useStore();
  const approved = store?.status === "approved";
  const counts = useOrderCounts({ enabled: approved });

  useEffect(() => setMenuOpen(false), [pathname]);

  if (!user || !store) return null;
  const panelProps = {
    user,
    store,
    pendingOrders: counts.data?.pending ?? 0,
  };

  return (
    <div className="min-h-dvh bg-brand-white-100 lg:grid lg:grid-cols-[15.5rem_minmax(0,1fr)]">
      {/* Lets keyboard users jump past the navigation on every page. */}
      <a
        href="#content"
        className="fixed left-3 top-3 z-50 -translate-y-20 rounded-md bg-brand-white-100 px-4 py-2 font-semibold text-brand-black shadow-lg ring-2 ring-brand-black focus:translate-y-0 motion-safe:transition-transform"
      >
        Skip to content
      </a>
      <aside className="hidden bg-brand-black3 lg:block">
        <div className="sticky top-0 h-dvh">
          <NavPanel {...panelProps} />
        </div>
      </aside>

      <div className="min-w-0">
        {/* Phones and tablets: a slim bar with the menu. */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-brand-white-200 bg-brand-white-100/95 px-5 py-3 backdrop-blur lg:hidden">
          <Link
            to={dashboardRoutes.home}
            className="flex min-w-0 items-center gap-2.5 rounded-md"
          >
            <StoreAvatar store={store} className="size-8" />
            <span className="truncate font-semibold tracking-tight text-brand-black">
              {store.name || "Stallfront"}
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            className="-mr-2 rounded-md p-2 text-brand-black hover:bg-brand-white-300"
          >
            <LuMenu className="size-6" />
          </button>
        </header>

        <main
          id="content"
          tabIndex={-1}
          className="mx-auto outline-none w-full max-w-6xl px-5 pb-28 pt-6 sm:px-8 md:pb-16 lg:px-10 lg:pt-10"
        >
          {/* Page code loads on first visit; the shell stays while it does. */}
          <Suspense fallback={<PageSkeleton />}>
            <Outlet />
          </Suspense>
        </main>
      </div>

      {/* Phones: the four places a seller goes most. */}
      <nav
        aria-label="Shortcuts"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-brand-white-200 bg-brand-white-100 pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        <ul className="grid grid-cols-4">
          {navItems
            .filter((item) => item.tab)
            .map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `relative flex flex-col items-center gap-1 py-2.5 text-xs font-medium ${
                      isActive ? "text-brand-black" : "text-brand-grey"
                    }`
                  }
                >
                  <item.icon aria-hidden className="size-6" />
                  {item.label}
                  {item.to === dashboardRoutes.orders &&
                    panelProps.pendingOrders > 0 && (
                      <span className="absolute left-1/2 top-1.5 ml-2 size-2 rounded-full bg-brand-red">
                        <span className="sr-only">
                          {panelProps.pendingOrders} new orders
                        </span>
                      </span>
                    )}
                </NavLink>
              </li>
            ))}
        </ul>
      </nav>

      <Drawer
        isOpen={menuOpen}
        onOpenChange={setMenuOpen}
        placement="left"
        size="xs"
        hideCloseButton
        radius="none"
        classNames={{ backdrop: "bg-brand-black3/50" }}
      >
        <DrawerContent className="bg-brand-black3">
          {(onClose) => (
            <DrawerBody className="p-0">
              <NavPanel {...panelProps} onClose={onClose} />
            </DrawerBody>
          )}
        </DrawerContent>
      </Drawer>
    </div>
  );
}
