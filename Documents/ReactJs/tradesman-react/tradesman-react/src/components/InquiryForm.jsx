import { useId, useRef, useState } from "react";

export default function InquiryForm({ source, className, buttonClassName, submitLabel, footer, children }) {
  const [status, setStatus] = useState({ state: "idle", message: "" });
  const submitting = useRef(false);
  const statusId = useId();
  const isSubmitting = status.state === "sending";

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    data.set("source", source);
    submitting.current = true;
    setStatus({ state: "sending", message: "Sending your request…" });
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);

    try {
      const response = await fetch("/api/contact.php", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
        signal: controller.signal,
      });
      const result = await response.json();

      if (!response.ok || result.success !== true) {
        throw new Error(result.message || "We couldn't send your request. Please try again or call (415) 504-4968.");
      }

      form.reset();
      setStatus({ state: "success", message: "Thank you! Your request has been submitted. We'll be in touch soon." });
    } catch (error) {
      setStatus({
        state: "error",
        message: error.name === "AbortError"
          ? "The request timed out. Please call (415) 504-4968 if you need help confirming your submission."
          : error instanceof SyntaxError || error instanceof TypeError
          ? "We couldn't connect to the contact service. Please try again or call (415) 504-4968."
          : error.message || "We couldn't send your request. Please try again or call (415) 504-4968.",
      });
    } finally {
      clearTimeout(timeout);
      submitting.current = false;
    }
  }

  return (
    <form onSubmit={handleSubmit} aria-label={source === "Home Page" ? "Free quote request" : "Contact message"}
      aria-busy={isSubmitting} aria-describedby={statusId}>
      <fieldset disabled={isSubmitting} className={className} style={{ border: 0, margin: 0, padding: 0, minWidth: 0 }}>
        <div hidden aria-hidden="true">
          <label>
            Leave this field empty
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        {children}
        <button type="submit" disabled={isSubmitting} className={buttonClassName}>
          {isSubmitting ? "Sending…" : submitLabel}
        </button>
        {footer}
      </fieldset>
      <p id={statusId} role={status.state === "error" ? "alert" : "status"} aria-live="polite"
        className="text-sm" style={{ marginTop: status.message ? "1rem" : 0, color: status.state === "error" ? "#b91c1c" : "#166534" }}>
        {status.message}
      </p>
    </form>
  );
}
