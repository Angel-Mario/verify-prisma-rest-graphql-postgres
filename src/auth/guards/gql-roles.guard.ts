import {
  ExecutionContext,
  Injectable,
  UnauthorizedException,
  ForbiddenException,
} from "@nestjs/common";
import { GqlExecutionContext } from "@nestjs/graphql";
import { AuthGuard } from "@nestjs/passport";

@Injectable()
export class GqlRolesGuard extends AuthGuard("jwt") {
  constructor(private readonly roles: string[]) {
    super();
  }

  getRequest(context: ExecutionContext) {
    const ctx = GqlExecutionContext.create(context);
    return ctx.getContext().req;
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
