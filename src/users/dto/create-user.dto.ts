import { Transform } from 'class-transformer';
import {
	ArrayUnique,
	IsArray,
	IsEmail,
	IsEnum,
	IsNotEmpty,
	IsOptional,
	IsString,
	Length,
} from 'class-validator';
import { UserVibe } from '../schemas/user.schema.js';

export class CreateUserDto {
	@Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
	@IsString()
	@IsNotEmpty()
	fullName!: string;

	@Transform(({ value }) =>
		typeof value === 'string' ? value.trim().toLowerCase() : value,
	)
	@IsEmail()
	email!: string;

	@IsString()
	@Length(8, 72)
	password!: string;

	@IsOptional()
	@IsArray()
	@ArrayUnique()
	@IsEnum(UserVibe, { each: true })
	vibes?: UserVibe[];
}
