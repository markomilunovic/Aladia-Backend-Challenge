import { ApiProperty } from '@nestjs/swagger';

export class UserRto {
  @ApiProperty({
    example: '665f2c1c9b1e8a0012a4e9d1',
    description: 'Unique user identifier',
  })
  id: string;

  @ApiProperty({
    example: 'john.doe@example.com',
    description: 'User email address',
  })
  email: string;

  @ApiProperty({
    example: '2024-06-01T12:34:56.789Z',
    description: 'User creation timestamp',
    format: 'date-time',
  })
  createdAt: Date;

  @ApiProperty({
    example: '2024-06-01T12:34:56.789Z',
    description: 'Last update timestamp',
    format: 'date-time',
  })
  updatedAt: Date;
}
