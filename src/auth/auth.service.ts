import { Injectable } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import { UserService } from 'src/user/user.service';

@Injectable()
export class AuthService {
  constructor(private readonly userService: UserService) {}
  register(registerDto: RegisterDto) {
    /**
     * 1. Check email already exists? (Use UserService)
     * 2. Hash The Password (Use bcrypt)
     * 3. Create User (Use UserService)
     * 4. Generate JWT Token (Use JwtService)
     5. Return the user and token
     * 
     */

    const user = this.userService.getUserByEmail(registerDto.email);

    return user;
  }
}
