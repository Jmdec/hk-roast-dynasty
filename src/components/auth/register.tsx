"use client";

import type React from "react";
import { Suspense, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Phone,
  MapPin,
  Building,
  Hash,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";

const inputClass =
  "h-12 rounded-xl border border-neutral-300 bg-white pl-11 text-[15px] text-neutral-900 shadow-sm transition placeholder:text-neutral-400 focus-visible:border-black focus-visible:ring-4 focus-visible:ring-black/10";

const iconClass =
  "pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-neutral-400";

/** Label + input with the icon inside the field */
function Field({
  id,
  label,
  icon: Icon,
  optional,
  children,
}: {
  id: string;
  label: string;
  icon: LucideIcon;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="font-medium text-neutral-800">
        {label}
        {optional && (
          <span className="ml-1.5 font-normal text-neutral-400">Optional</span>
        )}
      </Label>
      <div className="relative">
        <Icon className={iconClass} />
        {children}
      </div>
    </div>
  );
}

function RegisterForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zip_code: "",
    password: "",
    password_confirmation: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleInputChange = (field: keyof typeof formData, value: string) => {
    if (field === "phone") {
      const numbersOnly = value.replace(/\D/g, "");
      setFormData((prev) => ({ ...prev, [field]: numbersOnly }));
      return;
    }
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const getLoginUrl = () => {
    const target = searchParams.get("redirect");
    if (target && target.startsWith("/") && !target.startsWith("//")) {
      return `/login?redirect=${encodeURIComponent(target)}`;
    }
    return "/login";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.password ||
      !formData.password_confirmation
    ) {
      toast.error("Missing Information", {
        description: "Please fill in all required fields.",
      });
      return;
    }

    if (formData.password !== formData.password_confirmation) {
      toast.error("Password Mismatch", {
        description: "Passwords do not match. Please check and try again.",
      });
      return;
    }

    if (formData.password.length < 8) {
      toast.error("Password Too Short", {
        description: "Password must be at least 8 characters long.",
      });
      return;
    }

    if (formData.phone && formData.phone.length !== 11) {
      toast.error("Invalid Phone Number", {
        description: "Phone number must be exactly 11 digits.",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        toast.success("Registration Successful!", {
          description: "Please check your email to verify your account.",
          duration: 5000,
        });

        setTimeout(() => {
          router.push(getLoginUrl());
        }, 2000);
      } else {
        toast.error("Registration Failed", {
          description: data.message || "Registration failed. Please try again.",
        });
      }
    } catch (error) {
      console.error("Registration error:", error);
      toast.error("Connection Error", {
        description:
          "Unable to register. Please check your connection and try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleClass =
    "absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-neutral-400 transition-colors hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20";

  const sectionTitle = "text-sm font-semibold text-neutral-900";

  return (
    <>
      <div className="grid min-h-dvh bg-white lg:grid-cols-[1.05fr_1fr]">
        {/* ───────── Brand panel (desktop) ───────── */}
        <aside className="relative hidden overflow-hidden bg-gradient-to-br from-neutral-950 via-neutral-600 to-neutral-900 lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col lg:justify-between lg:p-14">
          <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-white/20 blur-[120px]" />
          <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-white/10 blur-[120px]" />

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

          {/* Logo is black on white: inverted + screen-blended to show as white on the dark panel */}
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
              Your seat at the Dynasty is ready.
            </h1>
            <p className="mt-6 max-w-sm text-lg leading-relaxed text-white/70">
              Create an account to order your favorites, book a table and keep
              track of your reservations.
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
            <div className="w-full max-w-xl">
              <h2 className="font-serif text-4xl font-semibold text-neutral-900">
                Create your account
              </h2>
              <p className="mt-2 text-neutral-500">It only takes a minute.</p>

              <form onSubmit={handleSubmit} className="mt-9 space-y-8">
                {/* About you */}
                <section className="space-y-4">
                  <h3 className={sectionTitle}>About you</h3>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <Field id="name" label="Full name" icon={User}>
                      <Input
                        id="name"
                        autoComplete="name"
                        value={formData.name}
                        onChange={(e) =>
                          handleInputChange("name", e.target.value)
                        }
                        placeholder="Juan Dela Cruz"
                        required
                        className={inputClass}
                        disabled={isSubmitting}
                      />
                    </Field>

                    <Field id="email" label="Email address" icon={Mail}>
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
                    </Field>
                  </div>

                  <Field id="phone" label="Phone number" icon={Phone} optional>
                    <Input
                      id="phone"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        handleInputChange("phone", e.target.value)
                      }
                      placeholder="09123456789"
                      maxLength={11}
                      className={inputClass}
                      disabled={isSubmitting}
                    />
                  </Field>
                </section>

                {/* Address */}
                <section className="space-y-4">
                  <h3 className={sectionTitle}>Delivery address</h3>

                  <Field
                    id="address"
                    label="Street address"
                    icon={MapPin}
                    optional
                  >
                    <Input
                      id="address"
                      autoComplete="street-address"
                      value={formData.address}
                      onChange={(e) =>
                        handleInputChange("address", e.target.value)
                      }
                      placeholder="House no., street, barangay"
                      className={inputClass}
                      disabled={isSubmitting}
                    />
                  </Field>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <Field id="city" label="City" icon={Building} optional>
                      <Input
                        id="city"
                        autoComplete="address-level2"
                        value={formData.city}
                        onChange={(e) =>
                          handleInputChange("city", e.target.value)
                        }
                        placeholder="Mandaluyong City"
                        className={inputClass}
                        disabled={isSubmitting}
                      />
                    </Field>

                    <Field id="zip_code" label="ZIP code" icon={Hash} optional>
                      <Input
                        id="zip_code"
                        autoComplete="postal-code"
                        value={formData.zip_code}
                        onChange={(e) =>
                          handleInputChange("zip_code", e.target.value)
                        }
                        placeholder="1550"
                        className={inputClass}
                        disabled={isSubmitting}
                      />
                    </Field>
                  </div>
                </section>

                {/* Security */}
                <section className="space-y-4">
                  <h3 className={sectionTitle}>Password</h3>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <Field id="password" label="Password" icon={Lock}>
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="new-password"
                        value={formData.password}
                        onChange={(e) =>
                          handleInputChange("password", e.target.value)
                        }
                        placeholder="At least 8 characters"
                        required
                        minLength={8}
                        className={`${inputClass} pr-12`}
                        disabled={isSubmitting}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className={toggleClass}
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
                    </Field>

                    <Field
                      id="password_confirmation"
                      label="Confirm password"
                      icon={Lock}
                    >
                      <Input
                        id="password_confirmation"
                        type={showConfirmPassword ? "text" : "password"}
                        autoComplete="new-password"
                        value={formData.password_confirmation}
                        onChange={(e) =>
                          handleInputChange(
                            "password_confirmation",
                            e.target.value,
                          )
                        }
                        placeholder="Re-enter your password"
                        required
                        className={`${inputClass} pr-12`}
                        disabled={isSubmitting}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                        className={toggleClass}
                        aria-label={
                          showConfirmPassword
                            ? "Hide password"
                            : "Show password"
                        }
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="h-[18px] w-[18px]" />
                        ) : (
                          <Eye className="h-[18px] w-[18px]" />
                        )}
                      </button>
                    </Field>
                  </div>
                </section>

                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubmitting}
                  className="h-12 w-full rounded-xl bg-black text-base font-semibold text-white shadow-lg transition-colors hover:bg-neutral-800 focus-visible:ring-4 focus-visible:ring-black/20 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Creating account...
                    </span>
                  ) : (
                    "Create account"
                  )}
                </Button>
              </form>

              <p className="mt-8 text-center text-neutral-600">
                Already have an account?{" "}
                <Link
                  href={getLoginUrl()}
                  className="font-semibold text-black underline-offset-4 hover:underline"
                >
                  Sign in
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

export default function RegisterPage() {
  return (
    <Suspense fallback={null}>
      <RegisterForm />
    </Suspense>
  );
}
