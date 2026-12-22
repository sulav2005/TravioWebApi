import { ConflictException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AuthService } from '../auth/auth.service.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { User } from './schemas/user.schema.js';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<User>,
    private readonly authService: AuthService,
  ) {}

  async register(createUserDto: CreateUserDto) {
    const existingUser = await this.userModel.findOne({ email: createUserDto.email });
    if (existingUser) {
      throw new ConflictException('An account with this email already exists');
    }

    const user = new this.userModel({
      fullName: createUserDto.fullName,
      email: createUserDto.email,
      password: await this.authService.hashPassword(createUserDto.password),
      vibes: createUserDto.vibes,
    });
    const savedUser = await user.save();
    const { password: _password, ...userWithoutPassword } = savedUser.toObject();
    return userWithoutPassword;
  }
}
