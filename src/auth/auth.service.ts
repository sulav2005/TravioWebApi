import { Injectable } from '@nestjs/common';
import { hash } from 'bcryptjs';

@Injectable()
export class AuthService {
	hashPassword(password: string): Promise<string> {
		return hash(password, 10);
	}
}
