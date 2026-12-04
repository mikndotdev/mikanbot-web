import { useLogto } from "@logto/react";
import { Outlet } from "react-router";
import { Spinner } from "@/components/Spinner";
import { Button } from "@/components/animate-ui/components/buttons/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useSignIn } from "@/lib/auth";

export function RequireAuth() {
  const { isAuthenticated, isLoading } = useLogto();
  const signIn = useSignIn();

  if (isAuthenticated) return <Outlet />;
  if (isLoading) return <Spinner />;

  return (
    <Card className="mx-auto max-w-md">
      <CardHeader>
        <CardTitle>Sign in required</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <p>Sign in with your MikanDev account to continue.</p>
        <Button onClick={() => signIn()}>Sign in</Button>
      </CardContent>
    </Card>
  );
}
