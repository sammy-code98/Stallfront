import { useId, useRef, useState, type DragEvent } from "react";
import { Button, Spinner } from "@heroui/react";
import { TbCloudUpload, TbFileText } from "react-icons/tb";
import type { Upload } from "@/api/contracts";
import { useUpload } from "@/api/queries";
import { errorMessage } from "@/utils/errors";

const MAX_BYTES = 5 * 1024 * 1024;

type FileFieldProps = {
  label: string;
  hint?: string;
  /** Images only, or images and PDFs. */
  accept?: "image" | "document";
  value: Upload | null | undefined;
  onChange: (value: Upload | null) => void;
  error?: string;
  isOptional?: boolean;
};

const ACCEPT = {
  image: "image/jpeg,image/png,image/webp",
  document: "image/jpeg,image/png,image/webp,application/pdf",
};

const formatSize = (bytes: number) =>
  bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

/** Uploads a file as soon as it's picked and stores the result in the form. */
export default function FileField({
  label,
  hint,
  accept = "image",
  value,
  onChange,
  error,
  isOptional,
}: FileFieldProps) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const upload = useUpload();
  const [localError, setLocalError] = useState<string | null>(null);
  const [isDragging, setDragging] = useState(false);
  const shown = localError ?? error;

  const pick = (file: File | undefined) => {
    if (!file) return;
    setLocalError(null);
    if (!ACCEPT[accept].split(",").includes(file.type)) {
      setLocalError(
        accept === "image"
          ? "Choose a JPG, PNG or WebP image."
          : "Choose a JPG, PNG, WebP or PDF file.",
      );
      return;
    }
    if (file.size > MAX_BYTES) {
      setLocalError("Files must be 5 MB or smaller.");
      return;
    }
    upload.mutate(file, {
      onSuccess: onChange,
      onError: (err) => setLocalError(errorMessage(err)),
    });
  };

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragging(false);
    pick(e.dataTransfer.files[0]);
  };

  const isImage = value?.type.startsWith("image/");

  return (
    <div className="w-full">
      <div className="flex items-baseline justify-between pb-1.5">
        <label htmlFor={id} className="text-base text-brand-black">
          {label}
        </label>
        {isOptional && (
          <span className="text-xs text-brand-grey">Optional</span>
        )}
      </div>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={`flex items-center gap-4 rounded-lg border-2 p-3 transition-colors ${
          shown
            ? "border-danger"
            : isDragging
              ? "border-brand-black bg-brand-white-300"
              : "border-[#E4E4E7]"
        }`}
      >
        <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-brand-white-300 text-xl text-brand-grey">
          {upload.isPending ? (
            <Spinner size="sm" color="default" aria-label="Uploading" />
          ) : value && isImage ? (
            <img src={value.url} alt="" className="size-full object-cover" />
          ) : value ? (
            <TbFileText aria-hidden />
          ) : (
            <TbCloudUpload aria-hidden />
          )}
        </div>

        <div className="min-w-0 flex-1">
          {value ? (
            <>
              <p className="truncate text-sm font-medium text-brand-black">
                {value.name}
              </p>
              {/* Files saved earlier only have a URL, so no size. */}
              {value.size > 0 && (
                <p className="text-xs text-brand-grey">
                  {formatSize(value.size)}
                </p>
              )}
            </>
          ) : (
            <>
              <p className="text-sm text-brand-black">
                {upload.isPending ? "Uploading…" : "No file chosen yet"}
              </p>
              {hint && <p className="text-xs text-brand-grey">{hint}</p>}
            </>
          )}
        </div>

        <div className="flex shrink-0 gap-1">
          {value && (
            <Button
              size="sm"
              radius="sm"
              variant="light"
              className="font-medium text-brand-grey"
              onPress={() => onChange(null)}
            >
              Remove
            </Button>
          )}
          <Button
            size="sm"
            radius="sm"
            variant="bordered"
            className="border-1 border-brand-black/15 font-medium text-brand-black"
            isDisabled={upload.isPending}
            onPress={() => input.current?.click()}
          >
            {value ? "Replace" : "Choose file"}
          </Button>
        </div>

        <input
          ref={input}
          id={id}
          type="file"
          accept={ACCEPT[accept]}
          className="sr-only"
          tabIndex={-1}
          aria-invalid={Boolean(shown)}
          aria-describedby={shown ? `${id}-error` : undefined}
          onChange={(e) => {
            pick(e.target.files?.[0]);
            e.target.value = "";
          }}
        />
      </div>
      {shown && (
        <p id={`${id}-error`} className="mt-1 text-xs text-danger">
          {shown}
        </p>
      )}
    </div>
  );
}
