
import { useState, type FormEvent } from "react";
import { Info, Mail, MapPin, Pencil, Phone, Plus, Trash2 } from "lucide-react";
import type { ComponentType } from "react";

import { AdminPanel } from "../shared/AdminPanel";
import { Button, IconButton } from "../shared/Button";
import { ConfirmDialog } from "../shared/ConfirmDialog";
import { EmptyState } from "../shared/EmptyState";
import { FormField, inputClass } from "../shared/FormField";
import { Modal } from "../shared/Modal";

import type {
  AdminContactInfo,
  ContactKind,
  CreateContactInfoPayload,
  UpdateContactInfoPayload,
} from "@/modules/website-content/types/contact-info.types";

import { CONTACT_KINDS } from "@/modules/website-content/types/contact-info.types";

import { useAdminContactInfo } from "@/modules/website-content/hooks/contact-info/useAdminContactInfo";
import { useCreateContactInfo } from "@/modules/website-content/hooks/contact-info/useCreateContactInfo";
import { useUpdateContactInfo } from "@/modules/website-content/hooks/contact-info/useUpdateContactInfo";
import { useDeleteContactInfo } from "@/modules/website-content/hooks/contact-info/useDeleteContactInfo";

/* ---------- Content ---------- */

const kindMeta: Record<
  ContactKind,
  { label: string; icon: ComponentType<{ className?: string; strokeWidth?: number }> }
> = {
  email: { label: "Email", icon: Mail },
  phone: { label: "Phone", icon: Phone },
  location: { label: "Location", icon: MapPin },
  other: { label: "Other", icon: Info },
};

/* ---------- Add / edit form ---------- */

function ContactFormModal({
  item,
  onSave,
  onClose,
  isPending,
  submitError,
}: {
  item?: AdminContactInfo;
  onSave: (data: CreateContactInfoPayload) => void;
  onClose: () => void;
  isPending: boolean;
  submitError?: string;
}) {
  const [kind, setKind] = useState<ContactKind>(item?.kind ?? "email");
  const [label, setLabel] = useState(item?.label ?? "");
  const [value, setValue] = useState(item?.value ?? "");
  const [errors, setErrors] = useState<{
    label?: string;
    value?: string;
  }>({});

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const next = {
      label: label.trim()
        ? undefined
        : "Enter a label.",

      value: value.trim()
        ? undefined
        : "Enter the contact detail.",
    };

    setErrors(next);

    if (next.label || next.value) return;

    onSave({
      kind,
      label: label.trim(),
      value: value.trim(),
    });
  }

  return (
    <Modal
      title={item ? "Edit contact detail" : "Add contact detail"}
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
            form="contact-form"
            disabled={isPending}
          >
            {isPending
              ? "Saving..."
              : item
                ? "Save changes"
                : "Add detail"}
          </Button>
        </>
      }
    >
      <form
        id="contact-form"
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
          label="Type"
          hint="Sets the icon shown on the website."
        >
          <select
            value={kind}
            onChange={(e) => setKind(e.target.value as ContactKind)}
            className={inputClass}
            disabled={isPending}
          >
            {CONTACT_KINDS.map((k) => (
              <option key={k} value={k}>
                {kindMeta[k].label}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          label="Label"
          error={errors.label}
        >
          <input
            type="text"
            value={label}
            maxLength={60}
            onChange={(e) => setLabel(e.target.value)}
            placeholder="e.g. Sales email"
            className={inputClass}
            disabled={isPending}
          />
        </FormField>

        <FormField
          label="Detail"
          error={errors.value}
        >
          <input
            type={kind === "email" ? "email" : "text"}
            value={value}
            maxLength={300}
            onChange={(e) => setValue(e.target.value)}
            placeholder="e.g. sales@thijar.com"
            className={inputClass}
            disabled={isPending}
          />
        </FormField>
      </form>
    </Modal>
  );
}

/* ---------- Panel ---------- */

type FormState =
  | { mode: "add" }
  | { mode: "edit"; item: AdminContactInfo }
  | null;

export function ContactInfoPanel() {
  const [form, setForm] = useState<FormState>(null);
  const [toDelete, setToDelete] = useState<AdminContactInfo | null>(null);

  const contactInfoQuery = useAdminContactInfo();

  const createMutation = useCreateContactInfo();
  const updateMutation = useUpdateContactInfo();
  const deleteMutation = useDeleteContactInfo();

  const items = contactInfoQuery.data?.data ?? [];

  const isSaving =
    createMutation.isPending || updateMutation.isPending;

  function openAddForm() {
    createMutation.reset();
    updateMutation.reset();
    setForm({ mode: "add" });
  }

  function openEditForm(item: AdminContactInfo) {
    createMutation.reset();
    updateMutation.reset();
    setForm({ mode: "edit", item });
  }

  function handleSave(data: CreateContactInfoPayload) {
    if (!form) return;

    if (form.mode === "add") {
      createMutation.mutate(data, {
        onSuccess: () => setForm(null),
      });

      return;
    }

    // Send only fields that actually changed.
    const payload: UpdateContactInfoPayload = {};

    if (data.kind !== form.item.kind) {
      payload.kind = data.kind;
    }

    if (data.label !== form.item.label) {
      payload.label = data.label;
    }

    if (data.value !== form.item.value) {
      payload.value = data.value;
    }

    if (Object.keys(payload).length === 0) {
      setForm(null);
      return;
    }

    updateMutation.mutate(
      {
        id: form.item.id,
        payload,
      },
      {
        onSuccess: () => setForm(null),
      },
    );
  }

  function openDeleteDialog(item: AdminContactInfo) {
    deleteMutation.reset();
    setToDelete(item);
  }

  function handleDelete() {
    if (!toDelete) return;

    deleteMutation.mutate(toDelete.id, {
      onSuccess: () => setToDelete(null),
    });
  }

  const addButton = (
    <Button onClick={openAddForm}>
      <Plus className="h-4 w-4" />
      Add detail
    </Button>
  );

  return (
    <AdminPanel
      title="Contact information"
      description="Details shown on the Contact us page."
      action={items.length > 0 ? addButton : undefined}
    >
      {contactInfoQuery.isPending ? (
        <p
          role="status"
          className="py-8 text-center text-sm text-[hsl(var(--muted-foreground))]"
        >
          Loading contact information...
        </p>
      ) : contactInfoQuery.isError && !contactInfoQuery.data ? (
        <div className="grid justify-items-center gap-3 py-8">
          <p
            role="alert"
            className="text-sm text-red-600"
          >
            {contactInfoQuery.error.message}
          </p>

          <Button
            variant="secondary"
            onClick={() => void contactInfoQuery.refetch()}
          >
            Retry
          </Button>
        </div>
      ) : items.length === 0 ? (
        <EmptyState
          icon={Phone}
          title="No contact details yet"
          text="Add an email, phone number or address for visitors."
          action={addButton}
        />
      ) : (
        <ul className="grid gap-3">
          {items.map((item) => {
            const Icon = kindMeta[item.kind].icon;

            return (
              <li
                key={item.id}
                className="flex items-center gap-4 rounded-xl border border-[hsl(var(--primary)/.12)] p-4 hover:border-[hsl(var(--accent)/.5)]"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[hsl(var(--primary)/.08)] text-[hsl(var(--accent))]">
                  <Icon
                    className="h-5 w-5"
                    strokeWidth={1.7}
                  />
                </span>

                <div className="min-w-0 flex-1">
                  <p className="text-xs text-[hsl(var(--muted-foreground))]">
                    {item.label}
                  </p>

                  <p className="mt-0.5 break-words text-sm font-bold text-[hsl(var(--primary))]">
                    {item.value}
                  </p>
                </div>

                <div className="flex shrink-0 gap-1.5">
                  <IconButton
                    label={`Edit ${item.label}`}
                    onClick={() => openEditForm(item)}
                  >
                    <Pencil className="h-4 w-4" />
                  </IconButton>

                  <IconButton
                    label={`Delete ${item.label}`}
                    tone="danger"
                    onClick={() => openDeleteDialog(item)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </IconButton>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {contactInfoQuery.isError && contactInfoQuery.data && (
        <p role="alert" className="mt-3 text-sm text-red-600">
          Could not refresh contact information: {contactInfoQuery.error.message}
        </p>
      )}

      {form && (
        <ContactFormModal
          item={form.mode === "edit" ? form.item : undefined}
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
          title="Delete contact detail?"
          message={
            deleteMutation.error
              ? `"${toDelete.label}" will be removed from the website. This can't be undone. Error: ${deleteMutation.error.message}`
              : `"${toDelete.label}" will be removed from the website. This can't be undone.`
          }
          onCancel={() => setToDelete(null)}
          onConfirm={handleDelete}
        />
      )}
    </AdminPanel>
  );
}
