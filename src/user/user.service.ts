import { Injectable } from '@nestjs/common';

@Injectable()
export class UserService {
  getUserByEmail(email: string) {
    // Dummy implementation, replace with actual logic
    return { email };
  }
}
