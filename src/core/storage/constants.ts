import { createTag } from "@/shared/tags";
import z from "zod";

export const StorageTag = createTag("Storage", "All routes related to storage objects");

export const StorageConfig = z.object({
  maxStorageObjectsPerWorkspace: z.int().openapi({
    description: "The maximum amount of storage objects a workspace can hold",
    example: 3,
  }),
  minStorageNameLength: z.int().openapi({
    description: "The minimum number of characters a storage object name must have",
    example: 3,
  }),
  maxStorageNameLength: z.int().openapi({
    description: "The maximum number of characters a storage object name can have",
    example: 64,
  }),
  supportedStorageKinds: z
    .array(z.enum(["S3", "internal"]))
    .openapi({ description: "Supported storage types", example: ["S3", "internal"] }),
});
