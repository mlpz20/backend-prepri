import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { JwtAuthGuard } from './guards/jwt-auth.guard.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
import { ConflictException, UnauthorizedException } from '@nestjs/common';

describe('AuthController', () => {
  let controller: AuthController;
  let authService: AuthService;

  const mockAuthService = {
    register: vi.fn(),
    login: vi.fn(),
    getProfile: vi.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: mockAuthService,
        },
      ],
    })
      .overrideGuard(JwtAuthGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = module.get<AuthController>(AuthController);
    authService = module.get<AuthService>(AuthService);
    vi.clearAllMocks();
  });

  describe('register', () => {
    it('debe registrar un usuario y devolver 201 Created', async () => {
      const dto: RegisterDto = { email: 'new@example.com', password: 'password123' };
      const expectedResult = { id: 'user-id', email: 'new@example.com', createdAt: new Date() };
      (mockAuthService.register as any).mockResolvedValue(expectedResult);

      const result = await controller.register(dto);

      expect(mockAuthService.register).toHaveBeenCalledWith(dto);
      expect(result).toEqual(expectedResult);
    });

    it('debe propagar error 409 cuando el email ya existe', async () => {
      const dto: RegisterDto = { email: 'existing@example.com', password: 'password123' };
      (mockAuthService.register as any).mockRejectedValue(new ConflictException('Email ya registrado'));

      await expect(controller.register(dto)).rejects.toThrow(ConflictException);
      await expect(controller.register(dto)).rejects.toThrow('Email ya registrado');
    });
  });

  describe('login', () => {
    it('debe iniciar sesión exitosamente y devolver token', async () => {
      const dto: LoginDto = { email: 'test@example.com', password: 'password123' };
      const expectedResult = { access_token: 'mock-jwt-token' };
      (mockAuthService.login as any).mockResolvedValue(expectedResult);

      const result = await controller.login(dto);

      expect(mockAuthService.login).toHaveBeenCalledWith(dto);
      expect(result).toEqual(expectedResult);
    });

    it('debe rechazar credenciales incorrectas con 401 Unauthorized', async () => {
      const dto: LoginDto = { email: 'test@example.com', password: 'wrong-password' };
      (mockAuthService.login as any).mockRejectedValue(new UnauthorizedException('Credenciales inválidas'));

      await expect(controller.login(dto)).rejects.toThrow(UnauthorizedException);
      await expect(controller.login(dto)).rejects.toThrow('Credenciales inválidas');
    });
  });

  describe('getProfile', () => {
    it('debe devolver el perfil del usuario autenticado', async () => {
      const req = { user: { userId: 'user-id' } };
      const expectedResult = { id: 'user-id', email: 'test@example.com', createdAt: new Date() };
      (mockAuthService.getProfile as any).mockResolvedValue(expectedResult);

      const result = await controller.getProfile(req as any);

      expect(mockAuthService.getProfile).toHaveBeenCalledWith('user-id');
      expect(result).toEqual(expectedResult);
    });
  });
});
