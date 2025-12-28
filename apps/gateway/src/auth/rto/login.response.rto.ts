import { ApiProperty } from '@nestjs/swagger';

export class LoginResponseRto {
  @ApiProperty({
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    description: 'JWT access token returned after a successful authentication.',
  })
  accessToken: string;
}
