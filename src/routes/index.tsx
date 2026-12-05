import { createFileRoute } from "@tanstack/react-router";

import { AuthPage } from "@/components/medicare/auth-page";
import { pageMeta } from "@/lib/route-meta";

export const Route = createFileRoute("/")({
  ssr: false,
  head: () => ({ meta: pageMeta("Medicare+ | Manage your medicines", "Sign in to your private Medicare+ medicine routine and records.") }),
  component: Index,
});

function Index() {
  return <AuthPage mode="login" />;
}
