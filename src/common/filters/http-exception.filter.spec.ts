import { HttpExceptionFilter } from './http-exception.filter.js';
import { HttpException, HttpStatus, ConflictException, ForbiddenException, NotFoundException, UnauthorizedException } from '@nestjs/common';

describe('HttpExceptionFilter', () => {
  let filter: HttpExceptionFilter;

  const mockResponse = {
    status: vi.fn().mockReturnThis(),
    json: vi.fn().mockReturnThis(),
  };

  const mockRequest = {
    url: '/test',
    method: 'GET',
  };

  beforeEach(() => {
    filter = new HttpExceptionFilter();
    vi.clearAllMocks();
  });

  describe('manejo de errores HTTP', () => {
    it('debe devolver 400 Bad Request para errores de validación', () => {
      const exception = new HttpException('Datos inválidos', HttpStatus.BAD_REQUEST);

      filter.catch(exception as any, {
        switchToHttp: () => ({
          getResponse: () => mockResponse,
          getRequest: () => mockRequest,
        }),
      } as any);

      expect(mockResponse.status).toHaveBeenCalledWith(400);
      expect(mockResponse.json).toHaveBeenCalledWith({
        statusCode: 400,
        message: 'Datos inválidos',
      });
    });

    it('debe devolver 401 Unauthorized para errores de autenticación', () => {
      const exception = new UnauthorizedException('No autorizado');

      filter.catch(exception as any, {
        switchToHttp: () => ({
          getResponse: () => mockResponse,
          getRequest: () => mockRequest,
        }),
      } as any);

      expect(mockResponse.status).toHaveBeenCalledWith(401);
      expect(mockResponse.json).toHaveBeenCalledWith({
        statusCode: 401,
        message: 'No autorizado',
      });
    });

    it('debe devolver 403 Forbidden para errores de autorización', () => {
      const exception = new ForbiddenException('No tienes permiso para acceder a este recurso');

      filter.catch(exception as any, {
        switchToHttp: () => ({
          getResponse: () => mockResponse,
          getRequest: () => mockRequest,
        }),
      } as any);

      expect(mockResponse.status).toHaveBeenCalledWith(403);
      expect(mockResponse.json).toHaveBeenCalledWith({
        statusCode: 403,
        message: 'No tienes permiso para acceder a este recurso',
      });
    });

    it('debe devolver 404 Not Found para recursos inexistentes', () => {
      const exception = new NotFoundException('Producto no encontrado');

      filter.catch(exception as any, {
        switchToHttp: () => ({
          getResponse: () => mockResponse,
          getRequest: () => mockRequest,
        }),
      } as any);

      expect(mockResponse.status).toHaveBeenCalledWith(404);
      expect(mockResponse.json).toHaveBeenCalledWith({
        statusCode: 404,
        message: 'Producto no encontrado',
      });
    });

    it('debe devolver 409 Conflict para recursos duplicados', () => {
      const exception = new ConflictException('El email ya está registrado');

      filter.catch(exception as any, {
        switchToHttp: () => ({
          getResponse: () => mockResponse,
          getRequest: () => mockRequest,
        }),
      } as any);

      expect(mockResponse.status).toHaveBeenCalledWith(409);
      expect(mockResponse.json).toHaveBeenCalledWith({
        statusCode: 409,
        message: 'El email ya está registrado',
      });
    });

    it('debe devolver 500 Internal Server Error para errores no controlados', () => {
      const exception = new Error('Algo salió mal');

      filter.catch(exception as any, {
        switchToHttp: () => ({
          getResponse: () => mockResponse,
          getRequest: () => mockRequest,
        }),
      } as any);

      expect(mockResponse.status).toHaveBeenCalledWith(500);
      expect(mockResponse.json).toHaveBeenCalledWith({
        statusCode: 500,
        message: 'Error interno del servidor',
      });
    });
  });

  describe('no expone información sensible', () => {
    it('no debe incluir stack trace en la respuesta', () => {
      const exception = new Error('Error interno con detalles sensibles');

      filter.catch(exception as any, {
        switchToHttp: () => ({
          getResponse: () => mockResponse,
          getRequest: () => mockRequest,
        }),
      } as any);

      const responseBody = mockResponse.json.mock.calls[0][0];
      expect(responseBody).not.toHaveProperty('stack');
      expect(responseBody).not.toHaveProperty('trace');
      expect(responseBody.message).toBe('Error interno del servidor');
    });
  });
});
