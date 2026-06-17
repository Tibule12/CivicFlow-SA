"use client";

import { useState } from "react";
import Link from "next/link";
import { Globe2, LogIn } from "lucide-react";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getFirebaseAuth, googleAuthProvider, hasFirebaseConfig } from "@/lib/firebase/client";

export default function LoginPage() {
  const [email, setEmail] = useState("naledi@example.com");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  async function handleEmailLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!hasFirebaseConfig()) {
      setMessage("Demo mode active. Add Firebase environment variables to enable live authentication.");
      return;
    }

    await signInWithEmailAndPassword(getFirebaseAuth(), email, password);
    setMessage("Signed in successfully.");
  }

  async function handleGoogleLogin() {
    if (!hasFirebaseConfig()) {
      setMessage("Demo mode active. Google sign-in is ready once Firebase config is provided.");
      return;
    }

    await signInWithPopup(getFirebaseAuth(), googleAuthProvider);
    setMessage("Signed in with Google.");
  }

  return (
    <main className="flex min-h-dvh items-center justify-center px-4 py-10">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-xl">Sign in to CivicFlow SA</CardTitle>
          <CardDescription>Access queues, appointments, documents, and role dashboards.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={handleEmailLogin}>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Firebase password"
              />
            </div>
            {message ? <p className="rounded-md bg-accent px-3 py-2 text-sm text-accent-foreground">{message}</p> : null}
            <Button type="submit" className="w-full">
              <LogIn />
              Email login
            </Button>
            <Button type="button" variant="outline" className="w-full" onClick={handleGoogleLogin}>
              <Globe2 />
              Google login
            </Button>
            <Button asChild variant="link" className="w-full">
              <Link href="/dashboard/citizen">Continue to dashboard</Link>
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
