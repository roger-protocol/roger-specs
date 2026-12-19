import { apiRegistry, createResponseObject } from "@/shared/openapi";
import { OAuth2, ForbiddenError, UnauthorizedError } from "@/core/auth/constants";
import z from "zod";
import { ProjectId } from "../../projects/schemas/ids.schemas";
import { ErrorResponse, InvalidRequestError, NotFoundError, ServerError } from "@/shared/errors";
import { DeploymentsTag } from "../constants";

export const UploadArtifactURLParams = z.object({
  projectId: ProjectId,
});
export const Artifact = z.file().openapi({
  type: "string",
  format: "binary",
  description: "Raw binary .rbxl place artifact",
});
export const UploadArtifactResponseBody = z.object({
  hash: z
    .string()
    .openapi({ description: "The hash of the uploaded artifact computed by the node" }),
  already_stored: z
    .boolean()
    .openapi({ description: "Whether or not the file was already stored on the server" }),
});

apiRegistry.registerPath({
  method: "post",
  path: "/projects/{projectId}/artifacts",
  operationId: "uploadArtifact",
  summary: "Upload an Artifact",
  description: "Upload an artifact to the node",
  tags: [DeploymentsTag],
  request: {
    params: UploadArtifactURLParams,
    body: { required: true, content: { "application/octet-stream": { schema: Artifact } } },
  },
  security: [{ [OAuth2]: [] }],
  responses: {
    200: createResponseObject("Successfully uploaded file", UploadArtifactResponseBody),
    400: InvalidRequestError,
    401: UnauthorizedError,
    403: ForbiddenError,
    404: NotFoundError,
    413: createResponseObject(
      "The uploaded artifact exceeds the maximum allowed file size. Possible error codes: `file_too_large`",
      ErrorResponse,
    ),
    500: ServerError,
  },
});
