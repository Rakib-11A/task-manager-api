import * as jwt from 'jsonwebtoken';
import { config } from '../config/env';
import { ITokenPayload } from '../interfaces/auth.interface';

export class JwtUtil {
    static generateToken(payload: ITokenPayload): string {
        const secret: jwt.Secret = config.jwt.secret;
        const options: jwt.SignOptions = {
            expiresIn: config.jwt.expiresIn as jwt.SignOptions['expiresIn']
        };

        return jwt.sign(payload as string | object | Buffer, secret, options);
    }

    static verifyToken(token: string): ITokenPayload {
        const secret: jwt.Secret = config.jwt.secret;
        return jwt.verify(token, secret) as ITokenPayload;
    }
}