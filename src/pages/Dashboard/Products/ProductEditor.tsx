import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Radio, RadioGroup } from "@heroui/react";
import { toast } from "react-toastify";
import type { Product } from "@/api/contracts";
import { ApiError } from "@/api/client";
import {
  useCategories,
  useCreateProduct,
  useDeleteProduct,
  useProduct,
  useUpdateProduct,
} from "@/api/queries";
import ConfirmDialog from "@/components/Dashboard/ui/ConfirmDialog";
import EmptyState from "@/components/Dashboard/ui/EmptyState";
import PageHeader from "@/components/Dashboard/ui/PageHeader";
import QueryError from "@/components/Dashboard/ui/QueryError";
import Section from "@/components/Dashboard/ui/Section";
import { BlockSkeleton } from "@/components/Dashboard/ui/Skeleton";
import { button } from "@/components/Dashboard/ui/styles";
import SelectField from "@/components/Fields/SelectField";
import TextareaField from "@/components/Fields/TextareaField";
import TextField from "@/components/Fields/TextField";
import FormAlert from "@/components/FormAlert";
import ImagesField from "@/components/Uploaders/ImagesField";
import {
  MAX_PRODUCT_IMAGES,
  ProductFormSchema,
  formToInput,
  productToForm,
  type ProductForm,
} from "@/schema/product.schema";
import { dashboardRoutes } from "@/types/routes";
import { applyApiError, errorMessage } from "@/utils/errors";
import { PRODUCT_CATEGORIES } from "./status";
import { ProductStatusChip } from "./shared";

const FIELDS = [
  "name",
  "description",
  "category",
  "price",
  "compareAtPrice",
  "sku",
  "stock",
  "lowStockThreshold",
] as const;

const back = { to: dashboardRoutes.products, label: "Products" };

const Naira = () => (
  <span aria-hidden className="text-brand-grey">
    ₦
  </span>
);

function ProductFormView({ product }: { product?: Product }) {
  const navigate = useNavigate();
  const create = useCreateProduct();
  const update = useUpdateProduct();
  const remove = useDeleteProduct();
  const categories = useCategories();
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const form = useForm<ProductForm>({
    resolver: zodResolver(ProductFormSchema),
    defaultValues: productToForm(product),
  });
  const {
    control,
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isDirty },
  } = form;

  // After a save, the saved values become the new starting point.
  useEffect(() => {
    if (product) reset(productToForm(product));
  }, [product, reset]);

  const categoryOptions = useMemo(() => {
    const names = new Set([
      ...PRODUCT_CATEGORIES.map((c) => c.key),
      ...(categories.data ?? []),
      ...(product ? [product.category] : []),
    ]);
    return [...names].sort().map((key) => ({ key, label: key }));
  }, [categories.data, product]);

  const saving = create.isPending || update.isPending;
  const isArchived = product?.status === "archived";

  const onSubmit = handleSubmit((values) => {
    setFormError(null);
    const input = formToInput(values);
    const onError = (err: unknown) =>
      setFormError(applyApiError(err, setError, FIELDS));
    if (product) {
      // Saving an archived product keeps it archived until it's restored.
      const status = isArchived ? "archived" : input.status;
      update.mutate(
        { id: product.id, input: { ...input, status } },
        {
          onSuccess: () => toast.success("Product saved."),
          onError,
        },
      );
    } else {
      create.mutate(input, {
        onSuccess: (created) => {
          toast.success(
            created.status === "draft"
              ? "Saved as a draft."
              : "Product added. Buyers can see it now.",
          );
          navigate(dashboardRoutes.product(created.id), { replace: true });
        },
        onError,
      });
    }
  });

  const setArchived = (archived: boolean) =>
    product &&
    update.mutate(
      { id: product.id, input: { status: archived ? "archived" : "draft" } },
      {
        onSuccess: () =>
          toast.success(
            archived
              ? "Archived. Buyers can no longer see it."
              : "Restored as a draft. Make it active when you're ready.",
          ),
        onError: (err) => toast.error(errorMessage(err)),
      },
    );

  const onDelete = () =>
    product &&
    remove.mutate(product.id, {
      onSuccess: () => {
        toast.success("Product deleted.");
        navigate(dashboardRoutes.products, { replace: true });
      },
      onError: (err) => {
        setConfirmDelete(false);
        toast.error(errorMessage(err));
      },
    });

  return (
    <>
      <PageHeader
        title={product ? product.name : "Add a product"}
        back={back}
        meta={product && <ProductStatusChip status={product.status} />}
        description={
          product
            ? `SKU ${product.sku}`
            : "Start with the basics. You can save a draft and come back to it."
        }
      />

      {isArchived && (
        <div className="mb-8 flex flex-col gap-3 rounded-lg bg-brand-white-400 p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-brand-black">
            This product is archived, so buyers can't see it.
          </p>
          <Button
            size="sm"
            radius="sm"
            variant="bordered"
            className={`${button.outline} shrink-0`}
            isLoading={update.isPending}
            onPress={() => setArchived(false)}
          >
            Restore product
          </Button>
        </div>
      )}

      <form onSubmit={onSubmit} className="max-w-3xl" noValidate>
        <FormAlert message={formError} />

        <Section title="Details">
          <div className="flex flex-col gap-6">
            <TextField
              label="Name"
              {...register("name")}
              isInvalid={Boolean(errors.name)}
              errorMessage={errors.name?.message}
            />
            <TextareaField
              control={control}
              name="description"
              label="Description"
              placeholder="What it's made of, sizes, and how to care for it"
              maxLength={1000}
            />
            <Controller
              control={control}
              name="images"
              render={({ field }) => (
                <ImagesField
                  label="Photos"
                  value={field.value}
                  onChange={field.onChange}
                  max={MAX_PRODUCT_IMAGES}
                />
              )}
            />
            <SelectField
              control={control}
              name="category"
              label="Category"
              options={categoryOptions}
            />
          </div>
        </Section>

        <Section
          title="Price"
          description="Buyers pay this price. The 5% platform fee comes out of each delivered order."
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <TextField
              label="Price"
              inputMode="decimal"
              startContent={<Naira />}
              {...register("price")}
              isInvalid={Boolean(errors.price)}
              errorMessage={errors.price?.message}
            />
            <TextField
              label="Compare-at price"
              inputMode="decimal"
              startContent={<Naira />}
              description="Optional. The old price, shown crossed out."
              {...register("compareAtPrice")}
              isInvalid={Boolean(errors.compareAtPrice)}
              errorMessage={errors.compareAtPrice?.message}
            />
          </div>
        </Section>

        <Section title="Stock">
          <div className="grid gap-6 sm:grid-cols-3">
            <TextField
              label="SKU"
              description="Your own code for this product."
              {...register("sku")}
              isInvalid={Boolean(errors.sku)}
              errorMessage={errors.sku?.message}
            />
            <TextField
              label="In stock"
              inputMode="numeric"
              {...register("stock")}
              isInvalid={Boolean(errors.stock)}
              errorMessage={errors.stock?.message}
            />
            <TextField
              label="Warn me at"
              inputMode="numeric"
              description="We flag it as low stock at this number."
              {...register("lowStockThreshold")}
              isInvalid={Boolean(errors.lowStockThreshold)}
              errorMessage={errors.lowStockThreshold?.message}
            />
          </div>
        </Section>

        {!isArchived && (
          <Section title="Visibility">
            <Controller
              control={control}
              name="status"
              render={({ field }) => (
                <RadioGroup
                  aria-label="Visibility"
                  value={field.value}
                  onValueChange={field.onChange}
                  classNames={{ wrapper: "gap-4" }}
                >
                  <Radio
                    value="active"
                    description="Buyers can find and order it."
                  >
                    Active
                  </Radio>
                  <Radio
                    value="draft"
                    description="Only you can see it. Finish it later."
                  >
                    Draft
                  </Radio>
                </RadioGroup>
              )}
            />
          </Section>
        )}

        <div className="sticky bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-10 -mx-5 flex flex-wrap items-center justify-between gap-3 border-t border-brand-white-200 bg-brand-white-100 px-5 py-4 sm:-mx-8 sm:px-8 md:bottom-0 lg:-mx-10 lg:px-10">
          <div className="flex gap-2">
            {product && !isArchived && (
              <Button
                radius="sm"
                variant="bordered"
                className={button.outline}
                isDisabled={saving}
                onPress={() => setArchived(true)}
              >
                Archive
              </Button>
            )}
            {product && (
              <Button
                radius="sm"
                variant="bordered"
                className={button.danger}
                isDisabled={saving}
                onPress={() => setConfirmDelete(true)}
              >
                Delete
              </Button>
            )}
          </div>
          <div className="flex items-center gap-3">
            {product && isDirty && (
              <span className="hidden text-sm text-brand-grey sm:inline">
                Unsaved changes
              </span>
            )}
            <Button
              type="submit"
              radius="sm"
              className={button.ink}
              isLoading={saving}
            >
              {product ? "Save changes" : "Add product"}
            </Button>
          </div>
        </div>
      </form>

      <ConfirmDialog
        isOpen={confirmDelete}
        title="Delete this product?"
        body="It's removed for good. Products that have been ordered can't be deleted; archive those instead."
        confirmLabel="Delete product"
        isDestructive
        isLoading={remove.isPending}
        onConfirm={onDelete}
        onClose={() => setConfirmDelete(false)}
      />
    </>
  );
}

export function NewProductPage() {
  return <ProductFormView />;
}

export default function EditProductPage() {
  const { id } = useParams();
  const product = useProduct(id);

  if (product.isPending) {
    return (
      <>
        <PageHeader title="Product" back={back} />
        <div className="max-w-3xl space-y-6">
          <BlockSkeleton className="h-12" />
          <BlockSkeleton className="h-28" />
          <BlockSkeleton className="h-24" />
        </div>
      </>
    );
  }
  if (product.isError) {
    const missing =
      product.error instanceof ApiError && product.error.status === 404;
    return (
      <>
        <PageHeader title="Product" back={back} />
        {missing ? (
          <div className="rounded-lg border border-brand-white-200">
            <EmptyState
              title="We couldn't find that product"
              body="It may have been deleted, or the link may be wrong."
            />
          </div>
        ) : (
          <QueryError
            what="this product"
            error={product.error}
            onRetry={() => void product.refetch()}
          />
        )}
      </>
    );
  }
  return <ProductFormView key={product.data.id} product={product.data} />;
}
