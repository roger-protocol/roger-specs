import { apiRegistry, createResponseObject } from "@/shared/openapi";
import { CredentialsTag } from "../constants";
import z from "zod";
import { ProjectId } from "@/core/projects";
import { OAuth2, ForbiddenError, UnauthorizedError } from "@/core/auth/constants";
import { ApiKeyCredential, APIKeySecrets, Credential } from "../schemas/credential.schema";
import { ErrorResponse, InvalidRequestError, NotFoundError, ServerError } from "@/shared/errors";
import { CredentialId } from "../schemas/ids.schemas";

// List Credentials
export const ListCredentialsURLParams = z.object({
  projectId: ProjectId,
});
export const ListCredentialsResponseBody = z.array(Credential);

apiRegistry.registerPath({
  method: "get",
  path: "/projects/{projectId}/credentials",
  operationId: "listCredentials",
  summary: "List every Credentials",
  description: "List every credentials linked to one project",
  tags: [CredentialsTag],
  request: { params: ListCredentialsURLParams },
  security: [{ [OAuth2]: [] }],
  responses: {
    200: createResponseObject("Successfully listed credentials", ListCredentialsResponseBody),
    400: InvalidRequestError,
    401: UnauthorizedError,
    403: ForbiddenError,
    404: NotFoundError,
    500: ServerError,
  },
});

// Create Credential
export const CreateCredentialURLParams = z.object({
  projectId: ProjectId,
});
const CreateCredentialBodyApiKey = ApiKeyCredential.pick({ name: true, kind: true })
  .extend(APIKeySecrets.shape)
  .openapi("APIKeyInfos", { title: "API Key" });
export const CreateCredentialRequestBody = z
  .discriminatedUnion("kind", [CreateCredentialBodyApiKey])
  .openapi("CreateCredentialRequestBody");

apiRegistry.registerPath({
  method: "post",
  path: "/projects/{projectId}/credentials",
  operationId: "createCredential",
  summary: "Create a Credential",
  description: "Link a new Roblox credential to a project",
  tags: [CredentialsTag],
  request: {
    params: CreateCredentialURLParams,
    body: {
      required: true,
      content: { "application/json": { schema: CreateCredentialRequestBody } },
    },
  },
  security: [{ [OAuth2]: [] }],
  responses: {
    200: createResponseObject("Successfully created credential", Credential),
    400: createResponseObject(
      "Invalid request or invalid credentials: Possible error codes: `invalid_request`, `invalid_credentials`, `insufficient_permissions`",
      ErrorResponse,
    ),
    401: UnauthorizedError,
    403: ForbiddenError,
    404: NotFoundError,
    422: createResponseObject(
      "The project has hit the max credential limit. Possible error codes: `max_credentials_exceeded`",
      ErrorResponse,
    ),
    500: ServerError,
  },
});

// Rename Credential
export const RenameCredentialURLParams = z.object({
  projectId: ProjectId,
  credentialId: CredentialId,
});
export const RenameCredentialBody = ApiKeyCredential.pick({ name: true });

apiRegistry.registerPath({
  method: "put",
  path: "/projects/{projectId}/credentials/{credentialId}",
  operationId: "renameCredential",
  summary: "Rename a Credential",
  description: "Rename an existing credential",
  tags: [CredentialsTag],
  request: {
    params: RenameCredentialURLParams,
    body: { required: true, content: { "application/json": { schema: RenameCredentialBody } } },
  },
  security: [{ [OAuth2]: [] }],
  responses: {
    200: createResponseObject("Successfully renamed credential", Credential),
    400: InvalidRequestError,
    401: UnauthorizedError,
    403: ForbiddenError,
    404: NotFoundError,
    500: ServerError,
  },
});

// Rotate Credential
export const RotateCredentialURLParams = z.object({
  projectId: ProjectId,
  credentialId: CredentialId,
});
const RotateCredentialBodyApiKey = z
  .object({ kind: z.literal("api-key") })
  .extend(APIKeySecrets.shape)
  .openapi("APIKeySecret", { title: "API Key" });
export const RotateCredentialBody = z
  .discriminatedUnion("kind", [RotateCredentialBodyApiKey])
  .openapi("RotateCredentialRequestBody");

apiRegistry.registerPath({
  method: "post",
  path: "/projects/{projectId}/credentials/{credentialId}/rotate",
  operationId: "rotateCredential",
  summary: "Rotate a Credential",
  description: "Rotate an existing credential",
  tags: [CredentialsTag],
  request: {
    params: RotateCredentialURLParams,
    body: { required: true, content: { "application/json": { schema: RotateCredentialBody } } },
  },
  security: [{ [OAuth2]: [] }],
  responses: {
    200: createResponseObject("Successfully rotated credential", Credential),
    400: createResponseObject(
      "Invalid request or invalid credentials: Possible error codes: `invalid_request`, `invalid_credentials`, `insufficient_permissions`",
      ErrorResponse,
    ),
    401: UnauthorizedError,
    403: ForbiddenError,
    404: NotFoundError,
    500: ServerError,
  },
});

// Delete Credential
export const DeleteCredentialURLParams = z.object({
  projectId: ProjectId,
  credentialId: CredentialId,
});

apiRegistry.registerPath({
  method: "delete",
  path: "/projects/{projectId}/credentials/{credentialId}",
  operationId: "deleteCredential",
  summary: "Delete a Credential",
  description:
    "Delete a credential from a project. Note: The credential must not be linked to any active environments before deleting",
  tags: [CredentialsTag],
  request: { params: DeleteCredentialURLParams },
  security: [{ [OAuth2]: [] }],
  responses: {
    200: createResponseObject("Successfully deleted credential", Credential),
    400: InvalidRequestError,
    401: UnauthorizedError,
    403: ForbiddenError,
    404: NotFoundError,
    409: createResponseObject(
      "The target credential is still linked to one or more environments. Possible error codes: `credential_in_use`",
      ErrorResponse,
    ),
    500: ServerError,
  },
});

// Introspect Credential
export const IntrospectCredentialURLParams = z.object({
  projectId: ProjectId,
  credentialId: CredentialId,
});

apiRegistry.registerPath({
  method: "post",
  path: "/project/{projectId}/credentials/{credentialId}/introspect",
  operationId: "introspectCredential",
  summary: "Introspect Credential",
  description: "Refresh the status and status message of the credential",
  tags: [CredentialsTag],
  request: { params: IntrospectCredentialURLParams },
  security: [{ [OAuth2]: [] }],
  responses: {
    200: createResponseObject("Successfully introspected credential", Credential),
    400: InvalidRequestError,
    401: UnauthorizedError,
    403: ForbiddenError,
    404: NotFoundError,
    500: ServerError,
  },
});
