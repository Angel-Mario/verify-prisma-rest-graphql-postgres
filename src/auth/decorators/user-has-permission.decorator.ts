import { SetMetadata } from "@nestjs/common";

export const USER_PERMISSIONS_KEY = "auth:userPermissions";

export interface UserPermissionCheck {
  permission?: Record<string, string[]>;
  permissions?: Record<string, string[]>;
  role?: string;
  userId?: string;
}

export const UserHasPermission = (check: UserPermissionCheck) =>
  SetMetadata(USER_PERMISSIONS_KEY, check);
