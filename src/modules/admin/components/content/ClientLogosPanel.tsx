
import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { ImageIcon, Pencil, Plus, Trash2, Upload } from "lucide-react";

import { AdminPanel } from "../shared/AdminPanel";
import { Button, IconButton } from "../shared/Button";
import { ConfirmDialog } from "../shared/ConfirmDialog";
import { EmptyState } from "../shared/EmptyState";
import { FormField, inputClass } from "../shared/FormField";
import { Modal } from "../shared/Modal";

import type {
  ClientLogo,
  ClientLogosPaginationParams,
  CreateClientLogoPayload,
  UpdateClientLogoPayload,
} from "@/modules/website-content/types/client-logos.types";

import { useAdminClientLogos } from "@/modules/website-content/hooks/client-logos/useAdminClientLogos";
import { useCreateClientLogo } from "@/modules/website-content/hooks/client-logos/useCreateClientLogo";
import { useUpdateClientLogo } from "@/modules/website-content/hooks/client-logos/useUpdateClientLogo";
import { useDeleteClientLogo } from "@/modules/website-content/hooks/client-logos/useDeleteClientLogo";

const MAX_FILE_SIZE = 2 * 1024 * 1024;

const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

type LogoFormPayload = {
  name: string;
  image?: File;
};

/* ---------- Add / edit form ---------- */

function LogoFormModal({
  logo,
  onSave,
  onClose,
  isPending,
  submitError,
}: {
  logo?: ClientLogo;
  onSave: (data: LogoFormPayload) => void;
  onClose: () => void;
  isPending: boolean;
  submitError?: string;
}) {
  const [name, setName] = useState(logo?.name ?? "");
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    logo?.imageUrl ?? null,
  );
  const [errors, setErrors] = useState<{
    name?: string;
    image?: string;
  }>({});

  // Release temporary browser preview URLs.
  useEffect(() => {
    if (!previewUrl?.startsWith("blob:")) return;

    return () => URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  function handleFile(e: ChangeEvent<HTMLInputElement>) {
    const input = e.currentTarget;
    const picked = input.files?.[0] ?? null;

    // Allow selecting the same file again.
    input.value = "";

    if (!picked) return;

    if (!ALLOWED_IMAGE_TYPES.includes(picked.type)) {
      setFile(null);
      setPreviewUrl(logo?.imageUrl ?? null);
      setErrors((prev) => ({
        ...prev,
        image: "Only JPG, PNG and WebP files are allowed.",
      }));
      return;
    }

    if (picked.size > MAX_FILE_SIZE) {
      setFile(null);
      setPreviewUrl(logo?.imageUrl ?? null);
      setErrors((prev) => ({
        ...prev,
        image: "Image size must not exceed 2 MB.",
      }));
      return;
    }

    setFile(picked);
    setPreviewUrl(URL.createObjectURL(picked));
    setErrors((prev) => ({ ...prev, image: undefined }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const trimmedName = name.trim();

    const next: {
      name?: string;
      image?: string;
    } = {
      name: !trimmedName
        ? "Enter the client name."
        : trimmedName.length > 100
          ? "Client name cannot exceed 100 characters."
          : undefined,

      image: !logo && !file
        ? "Choose a logo image."
        : undefined,
    };

    setErrors(next);

    if (next.name || next.image) return;

    onSave({
      name: trimmedName,
      image: file ?? undefined,
    });
  }

  return (
    <Modal
      title={logo ? "Edit logo" : "Add logo"}
      onClose={onClose}
      footer={
        <>
          <Button
            variant="secondary"
            onClick={onClose}
            disabled={isPending}
          >
            Cancel
          </Button>

          <Button
            type="submit"
            form="logo-form"
            disabled={isPending}
          >
            {isPending
              ? "Saving..."
              : logo
                ? "Save changes"
                : "Add logo"}
          </Button>
        </>
      }
    >
      <form
        id="logo-form"
        onSubmit={handleSubmit}
        className="grid gap-5"
        noValidate
      >
        {submitError && (
          <p
            role="alert"
            className="rounded-xl bg-red-50 p-3 text-sm text-red-700"
          >
            {submitError}
          </p>
        )}

        <FormField
          label="Client name"
          error={errors.name}
        >
          <input
            type="text"
            value={name}
            maxLength={100}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Al Noor Trading"
            className={inputClass}
          />
        </FormField>

        <FormField
          label="Logo image"
          hint="JPG, PNG or WebP. Maximum size 2 MB."
          error={errors.image}
        >
          <div className="mt-2 grid aspect-[3/2] place-items-center overflow-hidden rounded-xl border border-dashed border-[hsl(var(--primary)/.25)] bg-[#eaf5f6]">
            {previewUrl ? (
              <img
                src={previewUrl}
                alt="Logo preview"
                className="h-full w-full object-contain p-4"
              />
            ) : (
              <ImageIcon
                className="h-8 w-8 text-[hsl(var(--muted-foreground))]"
                strokeWidth={1.5}
              />
            )}
          </div>

          <span className="focus-within:outline mt-3 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[hsl(var(--primary)/.18)] px-4 py-2 text-sm font-semibold text-[hsl(var(--primary))] hover:border-[hsl(var(--accent)/.5)]">
            <Upload className="h-4 w-4" />

            {file
              ? file.name
              : previewUrl
                ? "Change image"
                : "Upload image"}

            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFile}
              className="sr-only"
            />
          </span>
        </FormField>
      </form>
    </Modal>
  );
}

/* ---------- Panel ---------- */

type FormState =
  | { mode: "add" }
  | { mode: "edit"; logo: ClientLogo }
  | null;

export function ClientLogosPanel() {
  const [form, setForm] = useState<FormState>(null);
  const [toDelete, setToDelete] = useState<ClientLogo | null>(null);

  const [paginationParams, setPaginationParams] =
    useState<ClientLogosPaginationParams>({
      limit: 100,
      direction: "next",
    });

  const logosQuery = useAdminClientLogos(paginationParams);

  const createMutation = useCreateClientLogo();
  const updateMutation = useUpdateClientLogo();
  const deleteMutation = useDeleteClientLogo();

  const logos = logosQuery.data?.data ?? [];
  const pagination = logosQuery.data?.pagination;

  const isSaving =
    createMutation.isPending || updateMutation.isPending;

  function openAddForm() {
    createMutation.reset();
    updateMutation.reset();
    setForm({ mode: "add" });
  }

  function openEditForm(logo: ClientLogo) {
    createMutation.reset();
    updateMutation.reset();
    setForm({ mode: "edit", logo });
  }

  function handleSave(payload: LogoFormPayload) {
    if (!form) return;

    if (form.mode === "add") {
      if (!payload.image) return;

      const createPayload: CreateClientLogoPayload = {
        name: payload.name,
        image: payload.image,
      };

      createMutation.mutate(createPayload, {
        onSuccess: () => {
          // Always return to the first page after creating a logo.
          setPaginationParams({
            limit: 100,
            direction: "next",
          });

          setForm(null);
        },
      });

      return;
    }

    const updatePayload: UpdateClientLogoPayload = {
      name: payload.name,
    };

    if (payload.image) {
      updatePayload.image = payload.image;
    }

    updateMutation.mutate(
      {
        id: form.logo.id,
        payload: updatePayload,
      },
      {
        onSuccess: () => setForm(null),
      },
    );
  }

  function handleDelete() {
    if (!toDelete) return;

    deleteMutation.mutate(toDelete.id, {
      onSuccess: () => setToDelete(null),
    });
  }

  function openDeleteDialog(logo: ClientLogo) {
    deleteMutation.reset();
    setToDelete(logo);
  }

  function goToNextPage() {
    if (!pagination?.nextCursor) return;

    setPaginationParams({
      limit: pagination.limit,
      cursor: pagination.nextCursor,
      direction: "next",
    });
  }

  function goToPreviousPage() {
    if (!pagination?.prevCursor) return;

    setPaginationParams({
      limit: pagination.limit,
      cursor: pagination.prevCursor,
      direction: "prev",
    });
  }

  const addButton = (
    <Button onClick={openAddForm}>
      <Plus className="h-4 w-4" />
      Add logo
    </Button>
  );

  return (
    <AdminPanel
      title="Client logos"
      description="Logos shown in the clients section of the website."
      action={logos.length > 0 ? addButton : undefined}
    >
      {logosQuery.isPending ? (
        <p
          role="status"
          className="py-8 text-center text-sm text-[hsl(var(--muted-foreground))]"
        >
          Loading client logos...
        </p>
      ) : logosQuery.isError && !logosQuery.data ? (
        <div className="grid justify-items-center gap-3 py-8">
          <p
            role="alert"
            className="text-sm text-red-600"
          >
            {logosQuery.error.message}
          </p>

          <Button
            variant="secondary"
            onClick={() => void logosQuery.refetch()}
          >
            Retry
          </Button>
        </div>
      ) : logos.length === 0 ? (
        <EmptyState
          icon={ImageIcon}
          title="No client logos yet"
          text="Add the first logo and it will appear on the website."
          action={addButton}
        />
      ) : (
        <>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {logos.map((logo) => (
              <li
                key={logo.id}
                className="group overflow-hidden rounded-xl border border-[hsl(var(--primary)/.12)] bg-white hover:border-[hsl(var(--accent)/.5)]"
              >
                <div className="aspect-[3/2] bg-[#eaf5f6]">
                  <img
                    src={logo.imageUrl}
                    alt={`${logo.name} logo`}
                    className="h-full w-full object-contain p-3"
                    loading="lazy"
                  />
                </div>

                <div className="flex items-center justify-between gap-2 p-3">
                  <p className="min-w-0 truncate text-sm font-semibold text-[hsl(var(--primary))]">
                    {logo.name}
                  </p>

                  <div className="flex gap-1.5">
                    <IconButton
                      label={`Edit ${logo.name}`}
                      onClick={() => openEditForm(logo)}
                    >
                      <Pencil className="h-4 w-4" />
                    </IconButton>

                    <IconButton
                      label={`Delete ${logo.name}`}
                      tone="danger"
                      onClick={() => openDeleteDialog(logo)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </IconButton>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          {pagination && pagination.totalPages > 1 && (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[hsl(var(--primary)/.12)] pt-5">
              <p className="text-sm text-[hsl(var(--muted-foreground))]">
                {pagination.total} client logos in total
              </p>

              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  disabled={!pagination.hasPrevPage || logosQuery.isFetching}
                  onClick={goToPreviousPage}
                >
                  Previous
                </Button>

                <Button
                  variant="secondary"
                  disabled={!pagination.hasNextPage || logosQuery.isFetching}
                  onClick={goToNextPage}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </>
      )}

      {logosQuery.isError && logosQuery.data && (
        <p role="alert" className="mt-3 text-sm text-red-600">
          Could not refresh client logos: {logosQuery.error.message}
        </p>
      )}

      {deleteMutation.isError && (
        <p role="alert" className="mt-3 text-sm text-red-600">
          {deleteMutation.error.message}
        </p>
      )}

      {form && (
        <LogoFormModal
          logo={form.mode === "edit" ? form.logo : undefined}
          onSave={handleSave}
          onClose={() => setForm(null)}
          isPending={isSaving}
          submitError={
            form.mode === "add"
              ? createMutation.error?.message
              : updateMutation.error?.message
          }
        />
      )}

      {toDelete && (
        <ConfirmDialog
          title="Delete logo?"
          message={`"${toDelete.name}" will be removed from the website. This can't be undone.`}
          onCancel={() => setToDelete(null)}
          onConfirm={handleDelete}
        />
      )}
    </AdminPanel>
  );
}
