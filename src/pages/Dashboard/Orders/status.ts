import type { OrderStatus } from "@/api/contracts";
import type { Tone } from "@/components/Dashboard/ui/StatusChip";

export const orderStatusLabel: Record<OrderStatus, string> = {
  pending: "Pending",
  processing: "Processing",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
  returned: "Returned",
};

export const orderStatusTone: Record<OrderStatus, Tone> = {
  pending: "attention",
  processing: "neutral",
  shipped: "info",
  delivered: "success",
  cancelled: "muted",
  returned: "alert",
};

/** What the seller should do next with an order in each status. */
export const nextStepHint: Record<OrderStatus, string> = {
  pending: "Accept the order to let the buyer know you're preparing it.",
  processing:
    "Pack the items, hand them to your courier, then mark the order as shipped.",
  shipped:
    "Mark it as delivered once the buyer has it. Delivered orders are paid out in the next weekly payout.",
  delivered:
    "This order is complete. If the buyer sends it back, record a return.",
  cancelled: "This order was cancelled and its items went back into stock.",
  returned:
    "This order was returned. Its items went back into stock and it won't be paid out.",
};

/** The label for the button that moves an order to each status. */
export const transitionLabel: Record<OrderStatus, string> = {
  pending: "",
  processing: "Accept order",
  shipped: "Mark as shipped",
  delivered: "Mark as delivered",
  cancelled: "Cancel order",
  returned: "Record a return",
};
