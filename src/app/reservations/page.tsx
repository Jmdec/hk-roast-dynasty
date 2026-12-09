"use client";

import type React from "react";
import { useState, useEffect } from "react";
import {
  ChevronRight,
  ChevronLeft,
  Users,
  Calendar,
  Clock,
  Mail,
  Phone,
  User,
  MessageSquare,
  CheckCircle,
  AlertCircle,
  Check,
  Minus,
  Plus,
} from "lucide-react";

const STEPS = [
  { n: 1, label: "Guest" },
  { n: 2, label: "Contact" },
  { n: 3, label: "Date & time" },
  { n: 4, label: "Review" },
];

const MAX_PER_DAY = 2;

const inputClass =
  "h-12 w-full rounded-xl border border-white/15 bg-white/5 pl-11 pr-4 text-base text-white placeholder:text-white/40 transition focus:border-white/60 focus:outline-none focus:ring-4 focus:ring-white/10 disabled:cursor-not-allowed disabled:opacity-60 [color-scheme:dark]";

const iconClass =
  "pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-white/45";

const toLocalISODate = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

const formatDate = (date: string) =>
  date
    ? new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : "";

const formatTime = (time: string) => {
  if (!time) return "";
  const [h, m] = time.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${suffix}`;
};

function Field({
  label,
  optional,
  children,
}: {
  label: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-white">
        {label}
        {optional && (
          <span className="ml-1.5 font-normal text-white/45">Optional</span>
        )}
      </label>
      {children}
    </div>
  );
}

function Notice({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-2 rounded-xl border border-white/20 bg-white/10 p-3">
      <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-white/80" />
      <p className="text-sm font-medium text-white">{children}</p>
    </div>
  );
}

export default function ReservationsPage() {
  const [step, setStep] = useState(1);
  const [user, setUser] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    special_requests: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [emailError, setEmailError] = useState("");
  const [dailyBookingsCount, setDailyBookingsCount] = useState(0);
  const [checkingBookings, setCheckingBookings] = useState(false);
  const [confirmed, setConfirmed] = useState<typeof formData | null>(null);

  useEffect(() => {
    const userData = localStorage.getItem("user_data");
    if (!userData) return;

    try {
      const parsedUser = JSON.parse(userData);
      setUser(parsedUser);
      setFormData((prev) => ({
        ...prev,
        name: parsedUser.name || "",
        email: parsedUser.email || "",
        phone: parsedUser.phone || prev.phone,
      }));
    } catch (error) {
      console.error("Error parsing user data:", error);
    }
  }, []);

  useEffect(() => {
    const checkDailyBookings = async () => {
      if (!formData.date || !user) return;

      setCheckingBookings(true);
      try {
        const token = localStorage.getItem("auth_token");
        const response = await fetch(
          `/api/reservations/check-daily?date=${formData.date}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        if (response.ok) {
          const data = await response.json();
          setDailyBookingsCount(data.count || 0);
        }
      } catch (error) {
        console.error("Error checking daily bookings:", error);
      } finally {
        setCheckingBookings(false);
      }
    };

    checkDailyBookings();
  }, [formData.date, user]);

  // Local date (not UTC) so Philippine mornings don't show "yesterday" as today
  const getMinDate = () => toLocalISODate(new Date());

  const getMinTime = () => {
    if (formData.date === getMinDate()) {
      const now = new Date();
      return `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    }
    return undefined;
  };

  const handleChange = (e: { target: { name: any; value: any } }) => {
    const { name, value } = e.target;

    if (name === "email") {
      setEmailError("");
    }

    if (name === "date") {
      setFormData((prev) => {
        const newData = { ...prev, [name]: value };
        if (value === getMinDate() && prev.time) {
          const selectedDateTime = new Date(`${value}T${prev.time}`);
          if (selectedDateTime <= new Date()) {
            newData.time = "";
          }
        }
        return newData;
      });
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const changeGuests = (delta: number) => {
    setFormData((prev) => {
      const next = Math.min(
        10,
        Math.max(1, Number.parseInt(prev.guests) + delta),
      );
      return { ...prev, guests: String(next) };
    });
  };

  const isPastDateTime = () => {
    if (!formData.date || !formData.time) return false;
    return new Date(`${formData.date}T${formData.time}`) <= new Date();
  };

  const isValidEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const isDailyLimitReached = () => dailyBookingsCount >= MAX_PER_DAY;

  const isStepValid = () => {
    switch (step) {
      case 1:
        return formData.name.trim() !== "";
      case 2:
        return (
          formData.email.trim() !== "" &&
          isValidEmail(formData.email) &&
          formData.phone.trim() !== ""
        );
      case 3:
        if (formData.date === "" || formData.time === "") return false;
        if (isPastDateTime()) return false;
        if (isDailyLimitReached()) return false;
        return true;
      case 4:
        return !isDailyLimitReached();
      default:
        return false;
    }
  };

  const handleSubmit = async () => {
    if (isDailyLimitReached()) {
      setMessage(
        `You have reached the maximum of ${MAX_PER_DAY} reservations per day. Please choose a different date.`,
      );
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const token = localStorage.getItem("auth_token");

      const headers: Record<string, string> = {
        "Content-Type": "application/json",
        Accept: "application/json",
      };
      if (token) headers.Authorization = `Bearer ${token}`;

      if (!token) {
        window.location.href = "/login?redirect=/reservations";
        return;
      }

      const response = await fetch("/api/reservations", {
        method: "POST",
        headers,
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.status === 401) {
        window.location.href = "/login?redirect=/reservations";
        return;
      }

      if (!response.ok) {
        if (
          response.status === 400 &&
          (data.message?.includes("maximum") || data.message?.includes("limit"))
        ) {
          setMessage(
            data.message ||
              `You have reached the maximum of ${MAX_PER_DAY} reservations for this date.`,
          );
        } else {
          setMessage(data.message || "Failed to create reservation");
        }
        return;
      }

      // Keep a copy for the confirmation screen, then reset the form right away
      setConfirmed(formData);
      setMessage("success");
      setStep(1);
      setFormData({
        name: user?.name || "",
        email: user?.email || "",
        phone: user?.phone || "",
        date: "",
        time: "",
        guests: "2",
        special_requests: "",
      });
      setDailyBookingsCount(0);
    } catch (error) {
      console.error("Reservation error:", error);
      setMessage(
        "Something went wrong. Please check your connection and try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const pageBg =
    "min-h-dvh bg-gradient-to-b from-[#292929] via-[#1f1f1f] to-[#0c0c0c]";

  /* ───────── Success screen ───────── */
  if (message === "success" && confirmed) {
    return (
      <div className={`${pageBg} flex items-center justify-center px-4 py-12`}>
        <div className="w-full max-w-md text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-white">
            <Check className="h-10 w-10 text-black" strokeWidth={3} />
          </div>
          <h2 className="font-serif text-4xl font-semibold text-white">
            Reservation confirmed
          </h2>
          <p className="mt-3 text-white/70">
            We've emailed the details to {confirmed.email}.
          </p>

          <div className="mt-8 space-y-3 rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-left">
            <div className="flex items-center gap-3 text-white">
              <Calendar className="h-5 w-5 text-white/50" />
              <span>{formatDate(confirmed.date)}</span>
            </div>
            <div className="flex items-center gap-3 text-white">
              <Clock className="h-5 w-5 text-white/50" />
              <span>{formatTime(confirmed.time)}</span>
            </div>
            <div className="flex items-center gap-3 text-white">
              <Users className="h-5 w-5 text-white/50" />
              <span>
                {confirmed.guests}{" "}
                {Number.parseInt(confirmed.guests) === 1 ? "guest" : "guests"}
              </span>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={() => {
                setMessage("");
                setConfirmed(null);
              }}
              className="h-12 flex-1 rounded-xl bg-white font-semibold text-black transition-colors hover:bg-white/90"
            >
              Book another table
            </button>
            <button
              onClick={() => (window.location.href = "/orders")}
              className="h-12 flex-1 rounded-xl border border-white/30 font-semibold text-white transition-colors hover:bg-white/10"
            >
              My reservations
            </button>
          </div>
          <button
            onClick={() => (window.location.href = "/menu")}
            className="mt-5 text-sm text-white/60 underline-offset-4 hover:text-white hover:underline"
          >
            Browse the menu
          </button>
        </div>
      </div>
    );
  }

  const summaryRows = [
    {
      icon: Users,
      label: "Guests",
      value: `${formData.guests} ${Number.parseInt(formData.guests) === 1 ? "guest" : "guests"}`,
    },
    { icon: Calendar, label: "Date", value: formatDate(formData.date) },
    { icon: Clock, label: "Time", value: formatTime(formData.time) },
    { icon: User, label: "Name", value: formData.name },
  ];

  /* ───────── Main flow ───────── */
  return (
    <div className={`${pageBg} px-4 py-12`}>
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-10 text-center">
          <h1 className="font-serif text-4xl font-semibold text-white md:text-5xl">
            Reserve a table
          </h1>
          <p className="mt-3 text-lg text-white/65">
            Four quick steps and your seat is held.
          </p>
          {user && (
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white">
              <User className="h-4 w-4 text-white/60" />
              Booking as <span className="font-semibold">{user.name}</span>
            </div>
          )}
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_300px] lg:items-start">
          {/* ───── Form card ───── */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl md:p-10">
            {/* Stepper */}
            <ol
              className="mb-2 flex items-center"
              aria-label="Reservation progress"
            >
              {STEPS.map((s, i) => {
                const done = s.n < step;
                const current = s.n === step;
                return (
                  <li
                    key={s.n}
                    className={`flex items-center ${i < STEPS.length - 1 ? "flex-1" : ""}`}
                  >
                    <button
                      type="button"
                      disabled={!done}
                      onClick={() => setStep(s.n)}
                      aria-current={current ? "step" : undefined}
                      className="flex items-center gap-3 disabled:cursor-default"
                    >
                      <span
                        className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full text-sm font-semibold transition-colors ${
                          done || current
                            ? "bg-white text-black"
                            : "border border-white/25 text-white/50"
                        } ${current ? "ring-4 ring-white/15" : ""}`}
                      >
                        {done ? (
                          <Check className="h-4 w-4" strokeWidth={3} />
                        ) : (
                          s.n
                        )}
                      </span>
                      <span
                        className={`hidden text-sm sm:block ${current ? "font-semibold text-white" : "text-white/50"}`}
                      >
                        {s.label}
                      </span>
                    </button>
                    {i < STEPS.length - 1 && (
                      <span
                        className={`mx-3 h-px flex-1 ${done ? "bg-white" : "bg-white/20"}`}
                      />
                    )}
                  </li>
                );
              })}
            </ol>
            <p className="mb-8 text-sm text-white/55 sm:hidden">
              Step {step} of {STEPS.length} · {STEPS[step - 1].label}
            </p>
            <div className="mb-8 hidden sm:block" />

            {/* Step 1 */}
            {step === 1 && (
              <div>
                <h2 className="font-serif text-2xl font-semibold text-white">
                  Who's coming?
                </h2>
                <p className="mt-1 text-white/65">
                  Tell us your name and how many guests.
                </p>

                <div className="mt-8 space-y-6">
                  <Field label="Full name">
                    <div className="relative">
                      <User className={iconClass} />
                      <input
                        type="text"
                        name="name"
                        autoComplete="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Your name"
                        className={inputClass}
                      />
                    </div>
                  </Field>

                  <Field label="Number of guests">
                    <div className="flex h-14 items-center justify-between rounded-xl border border-white/15 bg-white/5 px-2">
                      <button
                        type="button"
                        onClick={() => changeGuests(-1)}
                        disabled={Number.parseInt(formData.guests) <= 1}
                        aria-label="Fewer guests"
                        className="flex h-10 w-10 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent"
                      >
                        <Minus className="h-5 w-5" />
                      </button>
                      <div className="flex items-center gap-2 text-white">
                        <Users className="h-5 w-5 text-white/45" />
                        <span className="text-xl font-semibold">
                          {formData.guests}
                        </span>
                        <span className="text-white/60">
                          {Number.parseInt(formData.guests) === 1
                            ? "guest"
                            : "guests"}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => changeGuests(1)}
                        disabled={Number.parseInt(formData.guests) >= 10}
                        aria-label="More guests"
                        className="flex h-10 w-10 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent"
                      >
                        <Plus className="h-5 w-5" />
                      </button>
                    </div>
                  </Field>
                </div>
              </div>
            )}

            {/* Step 2 */}
            {step === 2 && (
              <div>
                <h2 className="font-serif text-2xl font-semibold text-white">
                  How can we reach you?
                </h2>
                <p className="mt-1 text-white/65">
                  We'll send your confirmation to this email.
                </p>

                <div className="mt-8 space-y-6">
                  <Field label="Email address">
                    <div className="relative">
                      <Mail className={iconClass} />
                      <input
                        type="email"
                        name="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={() => {
                          if (formData.email && !isValidEmail(formData.email)) {
                            setEmailError("Please enter a valid email address");
                          }
                        }}
                        required
                        placeholder="you@example.com"
                        disabled={!!user?.email}
                        className={inputClass}
                      />
                    </div>
                    {user?.email && (
                      <p className="text-xs text-white/50">
                        Using your account email.
                      </p>
                    )}
                    {emailError && !user?.email && (
                      <Notice>{emailError}</Notice>
                    )}
                  </Field>

                  <Field label="Phone number">
                    <div className="relative">
                      <Phone className={iconClass} />
                      <input
                        type="tel"
                        name="phone"
                        autoComplete="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        placeholder="+63 912 345 6789"
                        className={inputClass}
                      />
                    </div>
                  </Field>
                </div>
              </div>
            )}

            {/* Step 3 */}
            {step === 3 && (
              <div>
                <h2 className="font-serif text-2xl font-semibold text-white">
                  When are you coming?
                </h2>
                <p className="mt-1 text-white/65">Pick a date and time.</p>

                <div className="mt-8 space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <Field label="Date">
                      <div className="relative">
                        <Calendar className={iconClass} />
                        <input
                          type="date"
                          name="date"
                          value={formData.date}
                          onChange={handleChange}
                          min={getMinDate()}
                          required
                          className={inputClass}
                        />
                      </div>
                    </Field>

                    <Field label="Time">
                      <div className="relative">
                        <Clock className={iconClass} />
                        <input
                          type="time"
                          name="time"
                          value={formData.time}
                          onChange={handleChange}
                          min={getMinTime()}
                          required
                          className={inputClass}
                        />
                      </div>
                    </Field>
                  </div>

                  {checkingBookings && formData.date && (
                    <p className="text-xs text-white/50">
                      Checking availability...
                    </p>
                  )}
                  {!checkingBookings && formData.date && (
                    <>
                      {isDailyLimitReached() ? (
                        <Notice>
                          You've reached the maximum of {MAX_PER_DAY}{" "}
                          reservations for this date. Please choose another
                          date.
                        </Notice>
                      ) : (
                        <p className="text-xs text-white/50">
                          You can make {MAX_PER_DAY - dailyBookingsCount} more
                          reservation
                          {MAX_PER_DAY - dailyBookingsCount === 1 ? "" : "s"} on
                          this date.
                        </p>
                      )}
                    </>
                  )}
                  {isPastDateTime() && (
                    <Notice>Please select a future time.</Notice>
                  )}

                  <Field label="Special requests" optional>
                    <div className="relative">
                      <MessageSquare className="pointer-events-none absolute left-4 top-4 h-[18px] w-[18px] text-white/45" />
                      <textarea
                        name="special_requests"
                        value={formData.special_requests}
                        onChange={handleChange}
                        rows={3}
                        placeholder="Allergies, celebrations, seating preferences..."
                        className="w-full resize-none rounded-xl border border-white/15 bg-white/5 py-3 pl-11 pr-4 text-base text-white placeholder:text-white/40 transition focus:border-white/60 focus:outline-none focus:ring-4 focus:ring-white/10"
                      />
                    </div>
                  </Field>
                </div>
              </div>
            )}

            {/* Step 4 */}
            {step === 4 && (
              <div>
                <h2 className="font-serif text-2xl font-semibold text-white">
                  Check your details
                </h2>
                <p className="mt-1 text-white/65">
                  Make sure everything looks right before you confirm.
                </p>

                <dl className="mt-8 divide-y divide-white/10 rounded-xl border border-white/10 bg-white/[0.03]">
                  {[
                    { icon: User, label: "Name", value: formData.name },
                    {
                      icon: Users,
                      label: "Guests",
                      value: `${formData.guests} ${Number.parseInt(formData.guests) === 1 ? "guest" : "guests"}`,
                    },
                    { icon: Mail, label: "Email", value: formData.email },
                    { icon: Phone, label: "Phone", value: formData.phone },
                    {
                      icon: Calendar,
                      label: "Date & time",
                      value: `${formatDate(formData.date)} at ${formatTime(formData.time)}`,
                    },
                    ...(formData.special_requests
                      ? [
                          {
                            icon: MessageSquare,
                            label: "Special requests",
                            value: formData.special_requests,
                          },
                        ]
                      : []),
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-start gap-4 p-4">
                      <Icon className="mt-0.5 h-5 w-5 flex-shrink-0 text-white/45" />
                      <div className="min-w-0">
                        <dt className="text-xs text-white/50">{label}</dt>
                        <dd className="break-words font-medium text-white">
                          {value}
                        </dd>
                      </div>
                    </div>
                  ))}
                </dl>

                {message && message !== "success" && (
                  <div className="mt-6">
                    <Notice>{message}</Notice>
                  </div>
                )}
              </div>
            )}

            {/* Navigation */}
            <div className="mt-10 flex gap-3">
              {step > 1 && (
                <button
                  onClick={() => setStep(step - 1)}
                  className="flex h-12 items-center justify-center gap-1 rounded-xl border border-white/25 px-5 font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <ChevronLeft className="h-5 w-5" />
                  Back
                </button>
              )}

              {step < 4 ? (
                <button
                  onClick={() => setStep(step + 1)}
                  disabled={!isStepValid()}
                  className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-white font-semibold text-black transition-colors hover:bg-white/90 disabled:cursor-not-allowed disabled:bg-white/15 disabled:text-white/40"
                >
                  Continue
                  <ChevronRight className="h-5 w-5" />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={loading || isDailyLimitReached()}
                  className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-white font-semibold text-black transition-colors hover:bg-white/90 disabled:cursor-not-allowed disabled:bg-white/15 disabled:text-white/40"
                >
                  {loading ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-black/30 border-t-black" />
                      Confirming...
                    </>
                  ) : (
                    <>
                      Confirm reservation
                      <CheckCircle className="h-5 w-5" />
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          {/* ───── Live summary ───── */}
          <aside className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 lg:sticky lg:top-8">
            <h3 className="font-serif text-lg font-semibold text-white">
              Your reservation
            </h3>
            <ul className="mt-5 space-y-4">
              {summaryRows.map(({ icon: Icon, label, value }) => (
                <li key={label} className="flex items-start gap-3">
                  <Icon className="mt-0.5 h-5 w-5 flex-shrink-0 text-white/45" />
                  <div className="min-w-0">
                    <p className="text-xs text-white/50">{label}</p>
                    <p
                      className={`break-words text-sm ${value ? "font-medium text-white" : "text-white/35"}`}
                    >
                      {value || "Not set yet"}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-white/10 pt-4 text-xs leading-relaxed text-white/50">
              Each account can make up to {MAX_PER_DAY} reservations per day.
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
