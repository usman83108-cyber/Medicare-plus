import { Outlet, createFileRoute, redirect } from "@tanstack/react-router";

import { AppShell } from "@/components/medicare/app-shell";
import { supabase } from "@/integrations/supabase/client";
import { profileQueryOptions } from "@/lib/medicare-data";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async ({ location }) => {
    const { data, error } = await supabase.auth.getUser();
    if (error || !data.user) {
      throw redirect({ to: "/login", search: { redirect: location.pathname } });
    }
  },
  loader: ({ context }) => context.queryClient.ensureQueryData(profileQueryOptions()),
  component: AuthenticatedLayout,
});

function AuthenticatedLayout() {
  return <AppShell><Outlet /></AppShell>;
}