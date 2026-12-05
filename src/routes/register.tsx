import { createFileRoute } from "@tanstack/react-router";

import { AuthPage } from "@/components/medicare/auth-page";
import { pageMeta } from "@/lib/route-meta";

export const Route = createFileRoute("/register")({
  ssr: false,
  validateSearch: (search: Record<string, unknown>) => {
    const redirect = search["redirect"];
    return typeof redirect === "string" ? { redirect } : {};
  },
  head: () => ({ meta: pageMeta("Create a Medicare+ account", "Create a private Medicare+ account to organize medicine schedules and records.") }),
  component: RegisterPage,
});

function RegisterPage() {
  const { redirect } = Route.useSearch();
  return <AuthPage mode="register" {...(redirect ? { redirectTo: redirect } : {})} />;
}