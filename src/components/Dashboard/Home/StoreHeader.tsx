import { BsFillPatchCheckFill } from "react-icons/bs";
import { AiFillStar, AiOutlineStar } from "react-icons/ai";
import type { Store } from "@/api/contracts";

export default function StoreHeader({ store }: { store: Store }) {
  const initial = store.name.trim().charAt(0).toUpperCase() || "S";
  const rounded = Math.round(store.rating);

  return (
    <div className="flex items-center gap-4 px-2 py-4">
      {store.logoUrl ? (
        <img
          src={store.logoUrl}
          alt=""
          className="size-9 rounded-full object-cover"
        />
      ) : (
        <span
          aria-hidden
          className="flex size-9 items-center justify-center rounded-full bg-brand-black font-semibold text-brand-white-100"
        >
          {initial}
        </span>
      )}

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <div className="flex items-center gap-1">
          <span className="font-medium">{store.name || "Your store"}</span>
          {store.status === "approved" && (
            <BsFillPatchCheckFill
              size={14}
              className="text-blue-500"
              aria-label="Approved store"
            />
          )}
        </div>

        {store.reviewCount > 0 ? (
          <div className="flex items-center gap-1">
            <div className="flex" aria-hidden>
              {Array.from({ length: 5 }).map((_, i) =>
                i < rounded ? (
                  <AiFillStar key={i} className="text-black" />
                ) : (
                  <AiOutlineStar key={i} className="text-black" />
                ),
              )}
            </div>
            <span className="text-sm tabular-nums text-gray-600">
              {store.rating.toFixed(1)} from {store.reviewCount} reviews
            </span>
          </div>
        ) : (
          <span className="text-sm text-gray-600">No reviews yet</span>
        )}
      </div>
    </div>
  );
}
