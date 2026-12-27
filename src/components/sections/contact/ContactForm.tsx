"use client";

import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, Check, LocateFixed } from "lucide-react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";

import { emailQuote, type Quote } from "@/app/contact/actions";

const WHATSAPP = "27813532248";

const services = [
  ["new-build", "New build"],
  ["renovation", "Renovation"],
  ["roofing", "Roofing"],
  ["waterproofing", "Waterproofing"],
  ["plumbing", "Plumbing"],
  ["electrical", "Electrical wiring"],
  ["painting", "Painting"],
  ["tiling", "Tiling"],
  ["paving", "Paving"],
  ["ceilings", "Ceilings & partitions"],
  ["carpentry", "Carpentry"],
  ["landscaping", "Landscaping"],
  ["commercial", "Commercial project"],
  ["other", "Something else"],
];

const methods = ["WhatsApp", "Email", "Phone call"] as const;

const times = ["Morning", "Afternoon", "Evening", "Anytime"];

const titles = [
  "What do you need?",
  "Tell us about the job.",
  "When should we contact you?",
  "Who do we ask for?",
];

export default function ContactForm() {
  const slug = useSearchParams().get("service");
  const picked = services.find(([s]) => s === slug)?.[1] ?? "";

  // A service in the link arrives already selected
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Quote>({
    service: picked,
    message: "",
    address: "",
    pin: "",
    time: "Anytime",
    date: "",
    name: "",
    surname: "",
    contactBy: "WhatsApp",
    phone: "",
    email: "",
    company: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [emailed, setEmailed] = useState(false);
  const [locating, setLocating] = useState(false);

  // Picked services are stored as one comma-separated line
  const chosen = data.service ? data.service.split(", ") : [];
  const toggle = (label: string) =>
    set(
      "service",
      (chosen.includes(label)
        ? chosen.filter((item) => item !== label)
        : [...chosen, label]
      ).join(", "),
    );

  const set = (key: keyof Quote, value: string) =>
    setData((current) => ({ ...current, [key]: value }));

  const bind = (key: keyof Quote) => ({
    name: key,
    value: data[key],
    onChange: (e: { target: { value: string } }) => set(key, e.target.value),
  });

  const whatsappUrl = () =>
    `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
      [
        "*New quote request*",
        `Name: ${data.name} ${data.surname}`,
        `Phone: ${data.phone}`,
        `Email: ${data.email}`,
        `Preferred contact: ${data.contactBy}`,
        `Address: ${data.address}`,
        data.pin && `Map pin: ${data.pin}`,
        `Service: ${data.service}`,
        `Best time: ${data.time}`,
        data.date && `Preferred date: ${data.date}`,
        `Job: ${data.message}`,
      ]
        .filter(Boolean)
        .join("\n"),
    )}`;

  const locate = () => {
    if (!navigator.geolocation) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        set(
          "pin",
          `https://maps.google.com/?q=${coords.latitude},${coords.longitude}`,
        );
        setLocating(false);
      },
      () => setLocating(false),
      { timeout: 10000 },
    );
  };

  // Each step is checked by the browser before this runs
  const next = async (event: FormEvent) => {
    event.preventDefault();
    if (step < 3) return setStep(step + 1);

    // Open WhatsApp first: browsers block it after waiting on the email
    window.open(whatsappUrl(), "_blank", "noopener,noreferrer");
    setStatus("sending");
    setEmailed(await emailQuote(data).catch(() => false));
    setStatus("done");
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="contact-card">
        {status === "done" ? (
          <motion.div
            className="contact-done"
            role="status"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <span className="contact-tick">
              <Check
                size={28}
                aria-hidden
              />
            </span>
            <h2>One last tap.</h2>
            <p>
              Press send in WhatsApp.{" "}
              {emailed
                ? "We've also received your request by email."
                : "Our email didn't go through, so WhatsApp is how we'll get it."}
            </p>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-next"
            >
              Open WhatsApp again
            </a>
          </motion.div>
        ) : (
          <form
            onSubmit={next}
            className="contact-form"
          >
            <div
              className="contact-progress"
              role="progressbar"
              aria-label={`Step ${step + 1} of 4`}
              aria-valuemin={1}
              aria-valuemax={4}
              aria-valuenow={step + 1}
            >
              {titles.map((title, i) => (
                <span
                  key={title}
                  data-on={i <= step}
                />
              ))}
            </div>

            <AnimatePresence
              mode="wait"
              initial={false}
            >
              <motion.fieldset
                key={step}
                className="contact-step"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.25 }}
              >
                <legend>{titles[step]}</legend>

                {step === 0 && (
                  <p className="-mt-3 mb-1 text-sm text-slate-500">
                    Pick as many as you like.
                  </p>
                )}

                {step === 0 && (
                  <div className="contact-chips">
                    {services.map(([key, label]) => (
                      <button
                        key={key}
                        type="button"
                        aria-pressed={chosen.includes(label)}
                        onClick={() => toggle(label)}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                )}

                {step === 1 && (
                  <>
                    <textarea
                      {...bind("message")}
                      aria-label="About the job"
                      placeholder="What needs doing?"
                      rows={3}
                      minLength={5}
                      maxLength={1000}
                      required
                    />
                    <input
                      {...bind("address")}
                      aria-label="Site address"
                      placeholder="Site address"
                      autoComplete="street-address"
                      minLength={3}
                      maxLength={200}
                      required
                    />
                    <button
                      type="button"
                      className="contact-text-button"
                      onClick={locate}
                      disabled={locating}
                    >
                      <LocateFixed
                        size={16}
                        aria-hidden
                      />
                      {locating
                        ? "Finding you…"
                        : data.pin
                          ? "Map pin added"
                          : "Add my current location"}
                    </button>
                  </>
                )}

                {step === 2 && (
                  <>
                    <div className="contact-chips">
                      {times.map((time) => (
                        <button
                          key={time}
                          type="button"
                          aria-pressed={data.time === time}
                          onClick={() => set("time", time)}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                    <label>
                      Preferred date (optional)
                      <input
                        {...bind("date")}
                        type="date"
                        onFocus={(e) =>
                          (e.currentTarget.min = new Date().toLocaleDateString(
                            "en-CA",
                          ))
                        }
                      />
                    </label>
                  </>
                )}

                {step === 3 && (
                  <>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <input
                        {...bind("name")}
                        aria-label="Name"
                        placeholder="Name"
                        autoComplete="given-name"
                        minLength={2}
                        maxLength={60}
                        required
                      />
                      <input
                        {...bind("surname")}
                        aria-label="Surname"
                        placeholder="Surname"
                        autoComplete="family-name"
                        minLength={2}
                        maxLength={60}
                        required
                      />
                    </div>
                    <input
                      {...bind("email")}
                      type="email"
                      aria-label="Email"
                      placeholder="Email address"
                      autoComplete="email"
                      required
                    />
                    <input
                      {...bind("phone")}
                      type="tel"
                      aria-label="Phone"
                      placeholder="Phone number"
                      autoComplete="tel"
                      pattern="[\d\s\+\(\)\-]{9,20}"
                      required
                    />
                    <p
                      className="mt-2 text-sm font-semibold"
                      id="contact-by"
                    >
                      How should we reply?
                    </p>
                    <div
                      className="contact-chips"
                      role="group"
                      aria-labelledby="contact-by"
                    >
                      {methods.map((method) => (
                        <button
                          key={method}
                          type="button"
                          aria-pressed={data.contactBy === method}
                          onClick={() => set("contactBy", method)}
                        >
                          {method}
                        </button>
                      ))}
                    </div>
                    <input
                      {...bind("company")}
                      tabIndex={-1}
                      autoComplete="off"
                      className="contact-trap"
                      aria-hidden
                    />
                  </>
                )}
              </motion.fieldset>
            </AnimatePresence>

            <div className="contact-nav">
              {step > 0 && (
                <button
                  type="button"
                  className="contact-text-button"
                  onClick={() => setStep(step - 1)}
                >
                  <ArrowLeft
                    size={16}
                    aria-hidden
                  />
                  Back
                </button>
              )}
              <button
                type="submit"
                className="contact-next"
                disabled={status === "sending" || chosen.length === 0}
              >
                {status === "sending"
                  ? "Sending…"
                  : step === 3
                    ? "Submit"
                    : "Next"}
                <ArrowRight
                  size={18}
                  aria-hidden
                />
              </button>
            </div>
          </form>
        )}
      </div>
    </MotionConfig>
  );
}
