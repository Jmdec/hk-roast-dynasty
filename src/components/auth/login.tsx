"use client";

import type React from "react";
import { Suspense, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/toaster";
import { useAuthStore } from "@/store/authStore";

function LoginForm() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const login = useAuthStore((state) => state.login);

  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const getSafeRedirect = () => {
    const target = searchParams.get("redirect");
    if (target && target.startsWith("/") && !target.startsWith("//"))
      return target;
    return "/";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      toast.error("Missing Information", {
        description: "Please fill in all required fields.",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        const token = data.token || data.data?.token || data.access_token;
        const user = data.user || data.data?.user || data.data;

        if (token && user) {
          login({ ...user, token });

          toast.success("Login Successful!", {
            description: "Welcome back to HK Roast Dynasty!",
          });

          const userRole = user?.role?.toLowerCase?.() || user?.role || "";
          const redirectPath =
            userRole === "admin" ? "/admin/dashboard" : getSafeRedirect();

          setTimeout(() => {
            router.push(redirectPath);
          }, 800);
        } else {
          // Previously this failed silently
          toast.error("Login Failed", {
            description: "We couldn't load your account. Please try again.",
          });
        }
      } else {
        toast.error("Login Failed", {
          description: data.message || "Login failed. Please try again.",
        });
      }
    } catch (error) {
      console.error("Login error:", error);
      toast.error("Connection Error", {
        description:
          "Unable to login. Please check your connection and try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "h-12 rounded-xl border border-neutral-300 bg-white pl-11 text-[15px] text-neutral-900 shadow-sm transition placeholder:text-neutral-400 focus-visible:border-black focus-visible:ring-4 focus-visible:ring-black/10";

  return (
    <>
      <div className="grid min-h-dvh bg-white lg:grid-cols-[1.05fr_1fr]">
        {/* ───────── Brand panel (desktop) ───────── */}
        <aside className="relative hidden overflow-hidden bg-gradient-to-br from-neutral-950 via-neutral-600 to-neutral-900 lg:flex lg:flex-col lg:justify-between lg:p-14">
          <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-white/20 blur-[120px]" />
          <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-white/10 blur-[120px]" />

          {/* the one memorable thing: giant 燒 (roast) */}
          <span
            aria-hidden
            className="pointer-events-none absolute -bottom-16 -right-10 select-none text-[34rem] font-black leading-none text-white/[0.07]"
            style={{
              fontFamily:
                "'Noto Serif TC','Songti TC','PMingLiU','SimSun',serif",
            }}
          >
            燒
          </span>

          {/*
            The logo is black on a white background, so it is inverted and
            blended (screen) to appear as a white logo directly on the dark panel.
          */}
          <Link
            href="/"
            aria-label="HK Roast Dynasty home"
            className="relative z-10 inline-block w-fit"
          >
            <Image
              src="/hk-roast-dynasty-logo.png"
              alt="HK Roast Dynasty"
              width={300}
              height={200}
              priority
              className="h-28 w-auto object-contain invert mix-blend-screen"
            />
          </Link>

          <div className="relative z-10 max-w-lg">
            <h1 className="font-serif text-5xl font-semibold leading-[1.1] text-white xl:text-6xl">
              Fresh off the roast, waiting for you.
            </h1>
            <p className="mt-6 max-w-sm text-lg leading-relaxed text-white/70">
              Sign in to place orders, book a table and follow every order in
              one place.
            </p>
          </div>

          <p className="relative z-10 text-sm text-white/50">
            &copy; {new Date().getFullYear()} HK Roast Dynasty
          </p>
        </aside>

        {/* ───────── Form panel ───────── */}
        <main className="flex flex-col">
          {/* Mobile brand bar */}
          <Link
            href="/"
            aria-label="HK Roast Dynasty home"
            className="flex items-center bg-black px-6 py-4 lg:hidden"
          >
            <Image
              src="/hk-roast-dynasty-logo.png"
              alt="HK Roast Dynasty"
              width={300}
              height={200}
              priority
              className="h-14 w-auto object-contain invert mix-blend-screen"
            />
          </Link>

          <div className="flex flex-1 items-center justify-center px-6 py-12 sm:px-10">
            <div className="w-full max-w-[26rem]">
              <h2 className="font-serif text-4xl font-semibold text-neutral-900">
                Welcome back
              </h2>
              <p className="mt-2 text-neutral-500">
                Sign in to your account to continue.
              </p>

              <form onSubmit={handleSubmit} className="mt-9 space-y-5">
                <div className="space-y-2">
                  <Label
                    htmlFor="email"
                    className="font-medium text-neutral-800"
                  >
                    Email address
                  </Label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-neutral-400" />
                    <Input
                      id="email"
                      type="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={(e) =>
                        handleInputChange("email", e.target.value)
                      }
                      placeholder="you@example.com"
                      required
                      className={inputClass}
                      disabled={isSubmitting}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="password"
                    className="font-medium text-neutral-800"
                  >
                    Password
                  </Label>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-neutral-400" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      value={formData.password}
                      onChange={(e) =>
                        handleInputChange("password", e.target.value)
                      }
                      placeholder="Enter your password"
                      required
                      className={`${inputClass} pr-12`}
                      disabled={isSubmitting}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-neutral-400 transition-colors hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20"
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? (
                        <EyeOff className="h-[18px] w-[18px]" />
                      ) : (
                        <Eye className="h-[18px] w-[18px]" />
                      )}
                    </button>
                  </div>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubmitting}
                  className="h-12 w-full rounded-xl bg-black text-base font-semibold text-white shadow-lg transition-colors hover:bg-neutral-800 focus-visible:ring-4 focus-visible:ring-black/20 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Signing in...
                    </span>
                  ) : (
                    "Sign in"
                  )}
                </Button>
              </form>

              <p className="mt-8 text-center text-neutral-600">
                New here?{" "}
                <Link
                  href="/register"
                  className="font-semibold text-black underline-offset-4 hover:underline"
                >
                  Create an account
                </Link>
              </p>
            </div>
          </div>
        </main>
      </div>

      <Toaster />
    </>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
