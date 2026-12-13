import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

@Injectable()
export class AiAuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const clientKey = request.headers['x-api-key'];
    const validKey = process.env.APP_CLIENT_KEY;

    if (!validKey || !clientKey || clientKey !== validKey) {
      throw new UnauthorizedException('Akses ditolak: token autentikasi endpoint AI tidak valid');
    }

    return true;
  }
}