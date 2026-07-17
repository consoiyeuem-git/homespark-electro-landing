import { defineArrayMember, defineField, defineType } from "sanity";

export const productType = defineType({
  name: "product",
  title: "Product",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "name" }, validation: (rule) => rule.required() }),
    defineField({ name: "sku", type: "string" }),
    defineField({ name: "category", type: "reference", to: [{ type: "category" }] }),
    defineField({ name: "brand", type: "reference", to: [{ type: "brand" }] }),
    defineField({ name: "summary", type: "text" }),
    defineField({
      name: "description",
      type: "array",
      of: [defineArrayMember({ type: "block" })],
    }),
    defineField({ name: "originalPrice", type: "number" }),
    defineField({ name: "salePrice", type: "number" }),
    defineField({ name: "badge", type: "string" }),
    defineField({ name: "stock", type: "number" }),
    defineField({ name: "featured", type: "boolean" }),
    defineField({ name: "bestseller", type: "boolean" }),
    defineField({ name: "isNew", type: "boolean" }),
    defineField({ name: "flashSale", type: "boolean" }),
    defineField({ name: "comboReady", type: "boolean" }),
    defineField({ name: "images", type: "array", of: [defineArrayMember({ type: "image" })] }),
    defineField({ name: "video", type: "file" }),
    defineField({ name: "warrantyMonths", type: "number" }),
    defineField({ name: "shippingNote", type: "text" }),
  ],
});
