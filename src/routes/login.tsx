import { createFileRoute } from "@tanstack/react-router";

import { AuthPage } from "@/components/medicare/auth-page";
import { pageMeta } from "@/lib/route-meta";

export const Route = createFileRoute("/login")({
  ssr: false,
  validateSearch: (search: Record<string, unknown>) => {
    const redirect = search["redirect"];
    return typeof redirect === "string" ? { redirect } : {};
  },
  head: () => ({ meta: pageMeta("Sign in | Medicare+", "Sign in to your Medicare+ medication schedule and personal records.") }),
  component: LoginPage,
});

function LoginPage() {
  const { redirect } = Route.useSearch();
  return <AuthPage mode="login" {...(redirect ? { redirectTo: redirect } : {})} />;
}