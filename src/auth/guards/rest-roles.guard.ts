import {
  Injectable,
  UnauthorizedException,
  ForbiddenException,
} from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";

@Injectable()
export class RestRolesGuard extends AuthGuard("jwt") {
  constructor(private readonly roles: string[]) {
    super();
  }

  handleRequest<TUser extends { role: string }>(
    err: Error | null,
    user: TUser
  ): TUser {
    if (err || !user) {
      throw err || new UnauthorizedException("Invalid or expired token");
    }
    if (!this.roles.includes(user.role)) {
      throw new ForbiddenException("Insufficient permissions");
    }
    return user;
  }
}
