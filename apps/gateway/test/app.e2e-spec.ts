import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';

import { GatewayModule } from '../src/gateway.module';
import { NetworkingService } from '../src/networking/networking.service';
import type { Response } from 'supertest';

describe('Gateway Auth (e2e) - register', () => {
  let app: INestApplication;

  const networkingServiceMock = {
    register: jest.fn(),
    login: jest.fn(),
    listUsers: jest.fn(),
    health: jest.fn(),
  };

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [GatewayModule],
    })
      .overrideProvider(NetworkingService)
      .useValue(networkingServiceMock)
      .compile();

    app = moduleFixture.createNestApplication();

    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );

    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('POST /auth/register should register user via auth microservice and return UserRto', async () => {
    const fakeUser = {
      id: 'user_123',
      email: 'marko@test.com',
    };

    networkingServiceMock.register.mockResolvedValueOnce(fakeUser);

    const payload = {
      email: 'marko@test.com',
      password: 'StrongPass123!',
    };

    const server = app.getHttpServer() as Parameters<typeof request>[0];

    const res: Response = await request(server)
      .post('/auth/register')
      .send(payload)
      .expect(201);

    expect(res.body).toEqual(fakeUser);

    expect(networkingServiceMock.register).toHaveBeenCalledTimes(1);
    expect(networkingServiceMock.register).toHaveBeenCalledWith(payload);
  });
});
