import { useState, type FormEvent } from "react";
import { X, UploadCloud } from "lucide-react";

import { useSubmitJobApplication } from "@/modules/careers/hooks/job-applications";
import type { JobListing } from "@/modules/careers/types/job-listings.types";

interface JobApplicationFormModalProps {
  job: JobListing;
  onClose: () => void;
}

const inputClass =
  "mt-1 w-full rounded-xl border border-[hsl(var(--primary)/.18)] bg-white px-4 py-3 text-sm text-[hsl(var(--primary))] outline-none transition focus:border-[hsl(var(--accent))] focus:ring-2 focus:ring-[hsl(var(--accent)/.15)]";

const labelClass =
  "text-sm font-semibold text-[hsl(var(--primary))]";

export function JobApplicationFormModal({
  job,
  onClose,
}: JobApplicationFormModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [coverNote, setCoverNote] = useState("");
  const [cv, setCv] = useState<File | null>(null);
  const [fileError, setFileError] = useState("");

  const submitApplication = useSubmitJobApplication();

  function handleFileChange(file: File | null) {
    setFileError("");

    if (!file) {
      setCv(null);
      return;
    }

    if (
      file.type !== "application/pdf" ||
      !file.name.toLowerCase().endsWith(".pdf")
    ) {
      setCv(null);
      setFileError("Please select a PDF file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setCv(null);
      setFileError("The CV must not exceed 5 MB.");
      return;
    }

    setCv(file);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFileError("");

    if (!cv) {
      setFileError("Please upload your CV in PDF format.");
      return;
    }

    submitApplication.mutate({
      jobId: job.id,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      coverNote: coverNote.trim(),
      cv,
    });
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="application-modal-title"
        className="my-auto w-full max-w-2xl rounded-2xl bg-white shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[hsl(var(--primary)/.1)] p-5 sm:p-7">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.16em] text-[hsl(var(--accent))]">
              Job Application
            </p>

            <h2
              id="application-modal-title"
              className="font-display mt-2 text-xl font-bold text-[hsl(var(--primary))] sm:text-2xl"
            >
              {job.title}
            </h2>

            <p className="mt-1 text-sm text-[hsl(var(--muted-foreground))]">
              {job.location}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={submitApplication.isPending}
            aria-label="Close application form"
            className="rounded-lg p-2 text-[hsl(var(--primary))] transition hover:bg-[#eaf5f6] disabled:opacity-50"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Successful submission */}
        {submitApplication.isSuccess ? (
          <div className="px-5 py-12 text-center sm:px-8">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-50 text-emerald-600">
              <UploadCloud className="h-7 w-7" />
            </div>

            <h3 className="font-display mt-5 text-2xl font-bold text-[hsl(var(--primary))]">
              Application submitted!
            </h3>

            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[hsl(var(--muted-foreground))]">
              Thank you for applying for {job.title}. We have received your
              application successfully.
            </p>

            <button
              type="button"
              onClick={onClose}
              className="mt-7 rounded-xl bg-[hsl(var(--primary))] px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="max-h-[65vh] space-y-5 overflow-y-auto p-5 sm:p-7">
              {/* Applicant name */}
              <div>
                <label htmlFor="application-name" className={labelClass}>
                  Full name *
                </label>

                <input
                  id="application-name"
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  maxLength={150}
                  required
                  autoComplete="name"
                  placeholder="Enter your full name"
                  className={inputClass}
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="application-email" className={labelClass}>
                  Email address *
                </label>

                <input
                  id="application-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  maxLength={254}
                  required
                  autoComplete="email"
                  placeholder="Enter your email address"
                  className={inputClass}
                />
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="application-phone" className={labelClass}>
                  Phone number *
                </label>

                <input
                  id="application-phone"
                  type="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  maxLength={20}
                  required
                  autoComplete="tel"
                  placeholder="Enter your phone number"
                  className={inputClass}
                />
              </div>

              {/* Cover note */}
              <div>
                <label htmlFor="application-cover-note" className={labelClass}>
                  Cover note
                  <span className="ml-2 font-normal text-[hsl(var(--muted-foreground))]">
                    (Optional)
                  </span>
                </label>

                <textarea
                  id="application-cover-note"
                  value={coverNote}
                  onChange={(event) => setCoverNote(event.target.value)}
                  maxLength={3000}
                  rows={4}
                  placeholder="Tell us briefly about yourself..."
                  className={`${inputClass} resize-y`}
                />

                <p className="mt-1 text-right text-xs text-[hsl(var(--muted-foreground))]">
                  {coverNote.length}/3000
                </p>
              </div>

              {/* CV upload */}
              <div>
                <label htmlFor="application-cv" className={labelClass}>
                  Upload CV *
                </label>

                <label
                  htmlFor="application-cv"
                  className="mt-2 flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed border-[hsl(var(--primary)/.2)] bg-[#eaf5f6]/50 px-5 py-7 text-center transition hover:border-[hsl(var(--accent))]"
                >
                  <UploadCloud className="h-8 w-8 text-[hsl(var(--accent))]" />

                  <span className="mt-3 text-sm font-semibold text-[hsl(var(--primary))]">
                    {cv ? cv.name : "Choose your CV"}
                  </span>

                  <span className="mt-1 text-xs text-[hsl(var(--muted-foreground))]">
                    PDF format only · Maximum 5 MB
                  </span>
                </label>

                <input
                  id="application-cv"
                  type="file"
                  accept=".pdf,application/pdf"
                  className="sr-only"
                  onChange={(event) =>
                    handleFileChange(event.target.files?.[0] ?? null)
                  }
                />

                {cv && (
                  <p className="mt-2 text-xs text-emerald-700">
                    Selected: {cv.name}
                  </p>
                )}

                {fileError && (
                  <p role="alert" className="mt-2 text-sm text-red-600">
                    {fileError}
                  </p>
                )}
              </div>

              {/* API error */}
              {submitApplication.isError && (
                <p role="alert" className="text-sm text-red-600">
                  {submitApplication.error.message ||
                    "Failed to submit your application. Please try again."}
                </p>
              )}
            </div>

            {/* Footer */}
            <div className="flex flex-col-reverse justify-end gap-3 border-t border-[hsl(var(--primary)/.1)] p-5 sm:flex-row sm:p-7">
              <button
                type="button"
                onClick={onClose}
                disabled={submitApplication.isPending}
                className="rounded-xl border border-[hsl(var(--primary)/.2)] px-6 py-3 text-sm font-semibold text-[hsl(var(--primary))] transition hover:bg-[#eaf5f6] disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={submitApplication.isPending}
                className="rounded-xl bg-[hsl(var(--primary))] px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitApplication.isPending
                  ? "Submitting..."
                  : "Submit Application"}
              </button>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}