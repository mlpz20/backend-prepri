import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service.js';
import { JwtAuthService } from './services/jwt.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
import { ConflictException, UnauthorizedException, NotFoundException } from '@nestjs/common';

import { hash, compare } from './utils/bcrypt.util.js';

vi.mock('./utils/bcrypt.util.js', () => ({
  hash: vi.fn().mockResolvedValue('hashed-password'),
  compare: vi.fn().mockResolvedValue(true),
}));

const mockJwtAuthService = {
  generateToken: vi.fn().mockReturnValue('mock-jwt-token'),
};

describe('AuthService', () => {
  let service: AuthService;
  let prisma: PrismaService;

  const mockUser = {
    id: '550e8400-e29b-41d4-a716-446655440000',
    email: 'test@example.com',
    passwordHash: 'hashed-password',
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: PrismaService,
          useValue: {
            user: {
              findUnique: vi.fn(),
              create: vi.fn(),
            },
          },
        },
        {
          provide: JwtAuthService,
          useValue: mockJwtAuthService,
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    prisma = module.get<PrismaService>(PrismaService);
    vi.clearAllMocks();
  });

  describe('register', () => {
    it('debe registrar un usuario exitosamente', async () => {
      const dto: RegisterDto = { email: 'test@example.com', password: 'password123' };
      (prisma.user.findUnique as any).mockResolvedValue(null);
      (prisma.user.create as any).mockResolvedValue({
        id: mockUser.id,
        email: mockUser.email,
        createdAt: mockUser.createdAt,
      });

      const result = await service.register(dto);

      expect(prisma.user.findUnique).toHaveBeenCalledWith({ where: { email: dto.email } });
      expect(prisma.user.create).toHaveBeenCalledWith({
        data: { email: dto.email, passwordHash: 'hashed-password' },
        select: { id: true, email: true, createdAt: true },
      });
      expect(result).toEqual({ id: mockUser.id, email: mockUser.email, createdAt: mockUser.createdAt });
    });

    it('debe rechazar email duplicado con 409 Conflict', async () => {
      const dto: RegisterDto = { email: 'test@example.com', password: 'password123' };
      (prisma.user.findUnique as any).mockResolvedValue(mockUser);

      await expect(service.register(dto)).rejects.toThrow(ConflictException);
      await expect(service.register(dto)).rejects.toThrow('Email ya registrado');
    });
  });

  describe('login', () => {
    it('debe iniciar sesión exitosamente y devolver token JWT', async () => {
      const dto: LoginDto = { email: 'test@example.com', password: 'password123' };
      (prisma.user.findUnique as any).mockResolvedValue(mockUser);

      const result = await service.login(dto);

      expect(prisma.user.findUnique).toHaveBeenCalledWith({ where: { email: dto.email } });
      expect(result).toEqual({ access_token: 'mock-jwt-token' });
    });

    it('debe rechazar credenciales incorrectas con 401 Unauthorized', async () => {
      const dto: LoginDto = { email: 'test@example.com', password: 'wrong-password' };
      (prisma.user.findUnique as any).mockResolvedValue(null);

      await expect(service.login(dto)).rejects.toThrow(UnauthorizedException);
      await expect(service.login(dto)).rejects.toThrow('Credenciales inválidas');
    });

    it('debe rechazar contraseña incorrecta con 401 Unauthorized', async () => {
      const dto: LoginDto = { email: 'test@example.com', password: 'wrong-password' };
      (prisma.user.findUnique as any).mockResolvedValue(mockUser);
      vi.mocked(compare).mockResolvedValue(false);

      await expect(service.login(dto)).rejects.toThrow(UnauthorizedException);
      await expect(service.login(dto)).rejects.toThrow('Credenciales inválidas');
    });
  });

  describe('getProfile', () => {
    it('debe devolver el perfil del usuario autenticado', async () => {
      const userId = mockUser.id;
      (prisma.user.findUnique as any).mockResolvedValue({
        id: mockUser.id,
        email: mockUser.email,
        createdAt: mockUser.createdAt,
      });

      const result = await service.getProfile(userId);

      expect(prisma.user.findUnique).toHaveBeenCalledWith({
        where: { id: userId },
        select: { id: true, email: true, createdAt: true },
      });
      expect(result).toEqual({ id: mockUser.id, email: mockUser.email, createdAt: mockUser.createdAt });
    });

    it('debe rechazar usuario no encontrado con 404 NotFound', async () => {
      (prisma.user.findUnique as any).mockResolvedValue(null);

      await expect(service.getProfile('nonexistent-id')).rejects.toThrow(NotFoundException);
      await expect(service.getProfile('nonexistent-id')).rejects.toThrow('Usuario no encontrado');
    });
  });
});
