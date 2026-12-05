import { useId, useRef, useState, type DragEvent } from "react";
import { Spinner } from "@heroui/react";
import { LuImagePlus, LuX } from "react-icons/lu";
import type { Upload } from "@/api/contracts";
import { storeApi } from "@/api/endpoints";
import { errorMessage } from "@/utils/errors";

const MAX_BYTES = 5 * 1024 * 1024;
const TYPES = ["image/jpeg", "image/png", "image/webp"];

/** Several product photos. Each uploads as soon as it's picked; the first
 *  one is the cover buyers see in listings. */
export default function ImagesField({
  label,
  value,
  onChange,
  max,
}: {
  label: string;
  value: Upload[];
  onChange: (value: Upload[]) => void;
  max: number;
}) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setDragging] = useState(false);
  // Uploads finish out of order; collect them against the latest list.
  const latest = useRef(value);
  latest.current = value;

  const add = (files: FileList | null) => {
    if (!files?.length) return;
    setError(null);
    const room = max - value.length - pending;
    const chosen = Array.from(files);
    const usable = chosen.filter(
      (f) => TYPES.includes(f.type) && f.size <= MAX_BYTES,
    );
    if (usable.length < chosen.length) {
      setError("Use JPG, PNG or WebP images of 5 MB or less.");
    }
    if (usable.length > room) {
      setError(`You can add up to ${max} photos.`);
    }
    for (const file of usable.slice(0, Math.max(0, room))) {
      setPending((n) => n + 1);
      // Called directly: a mutation hook only reports its latest call, and
      // several photos upload at once.
      storeApi
        .upload(file)
        .then((image) => {
          latest.current = [...latest.current, image];
          onChange(latest.current);
        })
        .catch((err: unknown) => setError(errorMessage(err)))
        .finally(() => setPending((n) => n - 1));
    }
  };

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragging(false);
    add(e.dataTransfer.files);
  };

  const remove = (image: Upload) =>
    onChange(value.filter((v) => v.id !== image.id));
  const makeCover = (image: Upload) =>
    onChange([image, ...value.filter((v) => v.id !== image.id)]);
  const canAdd = value.length + pending < max;

  return (
    <fieldset>
      <legend className="pb-1.5 text-base text-brand-black">{label}</legend>
      <p className="mb-3 text-sm text-brand-grey">
        Up to {max} photos. The first is the cover. Clear photos on a plain
        background sell best.
      </p>
      <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
        {value.map((image, i) => (
          <li
            key={image.id}
            className="group relative aspect-square overflow-hidden rounded-lg bg-brand-white-300"
          >
            <img
              src={image.url}
              alt={`Photo ${i + 1}`}
              className="size-full object-cover"
            />
            {i === 0 ? (
              <span className="absolute bottom-1.5 left-1.5 rounded-md bg-brand-black3/80 px-1.5 py-0.5 text-xs font-medium text-brand-white-100">
                Cover
              </span>
            ) : (
              <button
                type="button"
                onClick={() => makeCover(image)}
                className="absolute bottom-1.5 left-1.5 rounded-md bg-brand-white-100/90 px-1.5 py-0.5 text-xs font-medium text-brand-black opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-black3 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
              >
                Make cover
              </button>
            )}
            <button
              type="button"
              aria-label={`Remove photo ${i + 1}`}
              onClick={() => remove(image)}
              className="absolute right-1.5 top-1.5 flex size-7 items-center justify-center rounded-md bg-brand-white-100/90 text-brand-black hover:bg-brand-white-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-black3"
            >
              <LuX className="size-4" />
            </button>
          </li>
        ))}
        {Array.from({ length: pending }).map((_, i) => (
          <li
            key={`pending-${i}`}
            className="flex aspect-square items-center justify-center rounded-lg bg-brand-white-300"
          >
            <Spinner size="sm" color="default" aria-label="Uploading" />
          </li>
        ))}
        {canAdd && (
          <li>
            <label
              htmlFor={id}
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={onDrop}
              className={`flex aspect-square cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed text-sm font-medium transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand-black3 ${
                isDragging
                  ? "border-brand-black bg-brand-white-300 text-brand-black"
                  : "border-[#E4E4E7] text-brand-grey hover:border-brand-black/30 hover:text-brand-black"
              }`}
            >
              <LuImagePlus aria-hidden className="size-6" />
              Add photo
              <input
                ref={input}
                id={id}
                type="file"
                multiple
                accept={TYPES.join(",")}
                className="sr-only"
                onChange={(e) => {
                  add(e.target.files);
                  e.target.value = "";
                }}
              />
            </label>
          </li>
        )}
      </ul>
      {error && (
        <p role="alert" className="mt-2 text-xs text-danger">
          {error}
        </p>
      )}
    </fieldset>
  );
}
