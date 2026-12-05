import { useState } from "react";
import { Button, Switch } from "@heroui/react";
import { LuPlus, LuTicketPercent } from "react-icons/lu";
import { toast } from "react-toastify";
import type { Coupon } from "@/api/contracts";
import { useCoupons, useUpdateCoupon } from "@/api/queries";
import EmptyState from "@/components/Dashboard/ui/EmptyState";
import PageHeader from "@/components/Dashboard/ui/PageHeader";
import QueryError from "@/components/Dashboard/ui/QueryError";
import { ListSkeleton } from "@/components/Dashboard/ui/Skeleton";
import StatusChip from "@/components/Dashboard/ui/StatusChip";
import { button } from "@/components/Dashboard/ui/styles";
import { errorMessage } from "@/utils/errors";
import CouponDrawer from "./CouponDrawer";
import { couponDates, couponOffer, couponState } from "./describe";

function usage(coupon: Coupon) {
  const used = coupon.timesUsed.toLocaleString();
  return coupon.usageLimit
    ? `${used} of ${coupon.usageLimit.toLocaleString()} uses`
    : `${used} ${coupon.timesUsed === 1 ? "use" : "uses"}`;
}

function ActiveSwitch({ coupon }: { coupon: Coupon }) {
  const update = useUpdateCoupon();
  return (
    <Switch
      size="sm"
      aria-label={`${coupon.code} turned on`}
      isSelected={coupon.active}
      isDisabled={update.isPending}
      onValueChange={(active) =>
        update.mutate(
          { id: coupon.id, input: { active } },
          {
            onSuccess: () =>
              toast.success(
                active ? `${coupon.code} is on.` : `${coupon.code} is paused.`,
              ),
            onError: (err) => toast.error(errorMessage(err)),
          },
        )
      }
    />
  );
}

export default function PromotionsPage() {
  const coupons = useCoupons();
  const [drawer, setDrawer] = useState<{
    open: boolean;
    coupon?: Coupon;
    key: number;
  }>({ open: false, key: 0 });
  const open = (coupon?: Coupon) =>
    setDrawer((d) => ({ open: true, coupon, key: d.key + 1 }));

  const newButton = (
    <Button
      radius="sm"
      className={button.primary}
      startContent={<LuPlus aria-hidden className="size-4" />}
      onPress={() => open()}
    >
      New coupon
    </Button>
  );

  return (
    <>
      <PageHeader
        title="Promotions"
        description="Coupon codes buyers enter at checkout. Set a minimum spend, a usage limit or an end date to keep them under control."
        actions={coupons.data?.length === 0 ? undefined : newButton}
      />

      {coupons.isPending ? (
        <ListSkeleton rows={4} />
      ) : coupons.isError ? (
        <QueryError
          what="your coupons"
          error={coupons.error}
          onRetry={() => void coupons.refetch()}
        />
      ) : coupons.data.length === 0 ? (
        <div className="rounded-lg border border-brand-white-200">
          <EmptyState
            icon={<LuTicketPercent />}
            title="No coupons yet"
            body="A code like WELCOME10 is a simple way to thank first-time buyers or clear slow stock."
            action={newButton}
          />
        </div>
      ) : (
        <ul className="divide-y divide-brand-white-200 border-y border-brand-white-200">
          {coupons.data.map((coupon) => {
            const state = couponState(coupon);
            return (
              <li
                key={coupon.id}
                className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 py-4 md:grid-cols-[minmax(0,1fr)_9rem_8rem_auto]"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <button
                      type="button"
                      onClick={() => open(coupon)}
                      className="rounded text-lg font-semibold tracking-wide text-brand-black underline-offset-4 hover:underline"
                    >
                      {coupon.code}
                    </button>
                    <StatusChip tone={state.tone}>{state.label}</StatusChip>
                  </div>
                  <p className="mt-0.5 text-brand-black">
                    {couponOffer(coupon)}
                  </p>
                  <p className="text-sm text-brand-grey">
                    {couponDates(coupon)}
                  </p>
                </div>
                <p className="col-start-1 text-sm tabular-nums text-brand-grey md:col-start-auto md:text-base md:text-brand-black">
                  {usage(coupon)}
                </p>
                <div className="col-start-2 row-start-1 md:col-start-auto md:row-start-auto">
                  <ActiveSwitch coupon={coupon} />
                </div>
                <Button
                  size="sm"
                  radius="sm"
                  variant="bordered"
                  className={`${button.outline} hidden md:flex`}
                  onPress={() => open(coupon)}
                >
                  Edit
                </Button>
              </li>
            );
          })}
        </ul>
      )}

      <CouponDrawer
        isOpen={drawer.open}
        coupon={drawer.coupon}
        formKey={drawer.key}
        onClose={() => setDrawer((d) => ({ ...d, open: false }))}
      />
    </>
  );
}
