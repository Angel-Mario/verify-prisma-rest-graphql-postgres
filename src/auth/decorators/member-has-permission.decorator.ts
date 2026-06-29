import { SetMetadata } from "@nestjs/common";

export const MEMBER_PERMISSIONS_KEY = "auth:memberPermissions";

export interface MemberPermissionCheck {
  permissions: Record<string, string[]>;
}

export const MemberHasPermission = (check: MemberPermissionCheck) =>
  SetMetadata(MEMBER_PERMISSIONS_KEY, check);
