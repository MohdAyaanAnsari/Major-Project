import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  beforeLoad: () => {
    throw redirect({
      to: "/auth/SignIn",
    });
  },
  component: LoginPage,
});

function LoginPage() {
  return null; // Render nothing since it redirects instantly
}