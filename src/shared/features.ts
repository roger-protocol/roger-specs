import { AuthConfig } from "@/core/auth";
import { ProjectsConfig } from "@/core/projects";
import z from "zod";
import { EnvironmentsConfig } from "@/core/environments";
import { TargetsConfig } from "@/core/targets/constants";
import { CredentialsConfig } from "@/core/credentials";
import { StorageConfig } from "@/core/storage";
import { DeploymentsConfig } from "@/core/deployments";

/**
 * A registry containing all features configuration schemas used by the feature route to generate the final API response schema.
 *
 * Each entry maps a feature identifier (e.g. "core:auth") to the feature's configuration zod schema.
 * - **Core features:** Each configuration entry must have a default value (e.g. `maxUsernameLength: z.int()...default(32)`)
 * - **Optional features:** Every optional feature configuration schema must be marked as optional using the .optional() method
 *
 * Each configuration entry must be clearly documented using the .openapi() method (refer to the "Writing Schemas" section of the "Writing Routes for OpenAPI" guide)
 *
 * @example
 * export const FeatureRegistry: Record<string, z.ZodType> = {
 *   "core:auth": z.object({
 *     Length: z
 *       .int()
 *       .positive()
 *       .default(32)
 *       .openapi({ description: "The maximum length of a username", example: 32 }),
 *   }),
 *   scheduling: z
 *     .object({
 *       maxScheduledTasks: z
 *         .int()
 *         .positive()
 *         .openapi({
 *           description: "The maximum amount of tasks under a workspace that can be scheduled simultaneously",
 *           example: 3,
 *         }),
 *     })
 *     .optional(),
 * };
 */

export const FeatureRegistry = {
  "core:auth": AuthConfig,
  "core:projects": ProjectsConfig,
  "core:environments": EnvironmentsConfig,
  "core:targets": TargetsConfig,
  "core:credentials": CredentialsConfig,
  "core:storage": StorageConfig,
  "core:deployments": DeploymentsConfig,
} satisfies Record<string, z.ZodType>;
