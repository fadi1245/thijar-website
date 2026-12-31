import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/modules/admin/components/shared/Button";
import {
  FormField,
  inputClass,
} from "@/modules/admin/components/shared/FormField";
import { Modal } from "@/modules/admin/components/shared/Modal";

import {
  PUSH_NOTIFICATION_CATEGORIES,
  type PushNotificationCategory,
  type SendPushNotificationPayload,
} from "../../types/push-notifications.types";
import { pushNotificationSchema, type PushNotificationFormValues } from "../../validation/push-notification.schema";



interface PushNotificationFormModalProps {
  onSend: (payload: SendPushNotificationPayload) => void;
  onClose: () => void;
  isPending: boolean;
  serverError?: string;
}

const CATEGORY_LABELS: Record<PushNotificationCategory, string> = {
  announcement: "Announcement",
  job_vacancy: "Job vacancy",
  product_update: "Product update",
};

export function PushNotificationFormModal({
  onSend,
  onClose,
  isPending,
  serverError,
}: PushNotificationFormModalProps) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<PushNotificationFormValues>({
    resolver: zodResolver(pushNotificationSchema),
    defaultValues: {
      title: "",
      message: "",
      url: "",
      category: "announcement",
    },
  });

  const title = watch("title");
  const message = watch("message");

  function handleFormSubmit(values: PushNotificationFormValues) {
    onSend({
      ...values,
      url: values.url?.trim() || undefined,
    });
  }

  return (
    <Modal
      title="Send push notification"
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
            form="push-notification-form"
            disabled={isPending}
          >
            {isPending ? "Sending..." : "Send notification"}
          </Button>
        </>
      }
    >
      <form
        id="push-notification-form"
        onSubmit={handleSubmit(handleFormSubmit)}
        className="grid gap-5"
        noValidate
      >
        <FormField
          label="Notification title"
          error={errors.title?.message}
          hint={`${title.length}/100 characters`}
        >
          <input
            type="text"
            maxLength={100}
            disabled={isPending}
            placeholder="e.g. New Job Vacancy!"
            {...register("title")}
            className={inputClass}
          />
        </FormField>

        <FormField
          label="Notification message"
          error={errors.message?.message}
          hint={`${message.length}/250 characters`}
        >
          <textarea
            rows={4}
            maxLength={250}
            disabled={isPending}
            placeholder="Enter the message displayed in the browser notification."
            {...register("message")}
            className={`${inputClass} resize-y`}
          />
        </FormField>

        <FormField
          label="Category"
          error={errors.category?.message}
        >
          <select
            disabled={isPending}
            {...register("category")}
            className={inputClass}
          >
            {PUSH_NOTIFICATION_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {CATEGORY_LABELS[category]}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          label="Click destination URL"
          error={errors.url?.message}
          hint="Optional. The browser opens this URL when the recipient clicks the notification."
        >
          <input
            type="url"
            maxLength={2048}
            disabled={isPending}
            placeholder="https://www.thijar.com/careers"
            autoComplete="url"
            {...register("url")}
            className={inputClass}
          />
        </FormField>

        {serverError && (
          <p role="alert" className="text-sm font-medium text-red-600">
            {serverError}
          </p>
        )}
      </form>
    </Modal>
  );
}