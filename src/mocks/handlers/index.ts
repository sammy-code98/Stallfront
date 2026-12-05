import { authHandlers } from "./auth";
import { couponHandlers } from "./coupons";
import { insightHandlers } from "./insights";
import { orderHandlers } from "./orders";
import { productHandlers } from "./products";
import { storeHandlers } from "./store";

export const handlers = [
  ...authHandlers,
  ...storeHandlers,
  // `/products/categories` must be matched before `/products/:id`.
  ...productHandlers,
  ...orderHandlers,
  ...couponHandlers,
  ...insightHandlers,
];
