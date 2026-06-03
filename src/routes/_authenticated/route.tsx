import { createFileRoute, Outlet, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { isAdminLoggedIn } from "@/lib/admin-auth";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  component: AuthenticatedLayout,
});

function AuthenticatedLayout() {
  const nav = useNavigate();

  useEffect(() => {
    if (!isAdminLoggedIn()) nav({ to: "/auth", replace: true });
  }, [nav]);

  if (!isAdminLoggedIn()) return null;

  return <Outlet />;
}
