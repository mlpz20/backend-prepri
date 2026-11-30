import { Test, TestingModule } from '@nestjs/testing';
import { ProductsService } from './products.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
import { ConflictException, ForbiddenException, NotFoundException } from '@nestjs/common';

describe('ProductsService', () => {
  let service: ProductsService;
  let prisma: PrismaService;

  const mockUserId = '550e8400-e29b-41d4-a716-446655440000';
  const mockProductWithUser = {
    id: 'prod-001',
    name: 'Producto Test',
    sku: 'SKU-001',
    description: 'Descripción de prueba',
    price: 99.99,
    stock: 10,
    userId: mockUserId,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  const mockProductResponse = {
    id: 'prod-001',
    name: 'Producto Test',
    sku: 'SKU-001',
    description: 'Descripción de prueba',
    price: 99.99,
    stock: 10,
    createdAt: mockProductWithUser.createdAt,
    updatedAt: mockProductWithUser.updatedAt,
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductsService,
        {
          provide: PrismaService,
          useValue: {
            product: {
              findUnique: vi.fn(),
              findMany: vi.fn(),
              create: vi.fn(),
              update: vi.fn(),
              delete: vi.fn(),
            },
          },
        },
      ],
    }).compile();

    service = module.get<ProductsService>(ProductsService);
    prisma = module.get<PrismaService>(PrismaService);
    vi.clearAllMocks();
  });

  describe('create', () => {
    it('debe crear un producto asociado al usuario autenticado', async () => {
      const dto: CreateProductDto = {
        name: 'Producto Test',
        sku: 'SKU-001',
        description: 'Descripción',
        price: 99.99,
        stock: 10,
      };
      (prisma.product.findUnique as any).mockResolvedValue(null);
      (prisma.product.create as any).mockResolvedValue(mockProductWithUser);

      const result = await service.create(dto, mockUserId);

      expect(prisma.product.findUnique).toHaveBeenCalledWith({ where: { sku: dto.sku } });
      expect(prisma.product.create).toHaveBeenCalledWith({
        data: { ...dto, userId: mockUserId },
      });
      expect(result).toEqual(mockProductResponse);
    });

    it('debe rechazar SKU duplicado con 409 Conflict', async () => {
      const dto: CreateProductDto = {
        name: 'Producto Duplicado',
        sku: 'SKU-001',
        price: 50.00,
        stock: 5,
      };
      (prisma.product.findUnique as any).mockResolvedValue(mockProductWithUser);

      await expect(service.create(dto, mockUserId)).rejects.toThrow(ConflictException);
      await expect(service.create(dto, mockUserId)).rejects.toThrow('El SKU ya está registrado');
    });
  });

  describe('findAll', () => {
    it('debe devolver solo productos del usuario autenticado', async () => {
      const products = [mockProductWithUser];
      (prisma.product.findMany as any).mockResolvedValue(products);

      const result = await service.findAll(mockUserId);

      expect(prisma.product.findMany).toHaveBeenCalledWith({
        where: { userId: mockUserId },
        orderBy: { createdAt: 'desc' },
      });
      expect(result).toEqual([mockProductResponse]);
    });
  });

  describe('findOne', () => {
    it('debe devolver un producto si pertenece al usuario autenticado', async () => {
      (prisma.product.findUnique as any).mockResolvedValue(mockProductWithUser);

      const result = await service.findOne(mockProductWithUser.id, mockUserId);

      expect(prisma.product.findUnique).toHaveBeenCalledWith({ where: { id: mockProductWithUser.id } });
      expect(result).toEqual(mockProductResponse);
    });

    it('debe rechazar con 404 si el producto no existe', async () => {
      (prisma.product.findUnique as any).mockResolvedValue(null);

      await expect(service.findOne('nonexistent-id', mockUserId)).rejects.toThrow(NotFoundException);
      await expect(service.findOne('nonexistent-id', mockUserId)).rejects.toThrow('Producto no encontrado');
    });

    it('debe rechazar con 403 si el producto no pertenece al usuario', async () => {
      const productoDeOtroUsuario = { ...mockProductWithUser, userId: 'other-user-id' };
      (prisma.product.findUnique as any).mockResolvedValue(productoDeOtroUsuario);

      await expect(service.findOne(mockProductWithUser.id, mockUserId)).rejects.toThrow(ForbiddenException);
      await expect(service.findOne(mockProductWithUser.id, mockUserId)).rejects.toThrow('No tienes permiso para acceder a este producto');
    });
  });

  describe('update', () => {
    it('debe actualizar un producto si pertenece al usuario autenticado', async () => {
      const dto: UpdateProductDto = { name: 'Producto Actualizado' };
      const updatedProduct = { ...mockProductWithUser, name: 'Producto Actualizado' };
      const updatedProductResponse = { ...mockProductResponse, name: 'Producto Actualizado' };
      (prisma.product.findUnique as any).mockResolvedValue(mockProductWithUser);
      (prisma.product.update as any).mockResolvedValue(updatedProduct);

      const result = await service.update(mockProductWithUser.id, dto, mockUserId);

      expect(prisma.product.update).toHaveBeenCalledWith({
        where: { id: mockProductWithUser.id },
        data: { name: 'Producto Actualizado', sku: undefined, description: undefined, price: undefined, stock: undefined },
      });
      expect(result).toEqual(updatedProductResponse);
    });

    it('debe rechazar con 403 si el producto no pertenece al usuario', async () => {
      const dto: UpdateProductDto = { name: 'Intento Hackeo' };
      const productoDeOtroUsuario = { ...mockProductWithUser, userId: 'other-user-id' };
      (prisma.product.findUnique as any).mockResolvedValue(productoDeOtroUsuario);

      await expect(service.update(mockProductWithUser.id, dto, mockUserId)).rejects.toThrow(ForbiddenException);
      await expect(service.update(mockProductWithUser.id, dto, mockUserId)).rejects.toThrow('No tienes permiso para modificar este producto');
    });
  });

  describe('delete', () => {
    it('debe eliminar un producto si pertenece al usuario autenticado', async () => {
      (prisma.product.findUnique as any).mockResolvedValue(mockProductWithUser);
      (prisma.product.delete as any).mockResolvedValue(mockProductWithUser);

      await service.delete(mockProductWithUser.id, mockUserId);

      expect(prisma.product.delete).toHaveBeenCalledWith({ where: { id: mockProductWithUser.id } });
    });

    it('debe rechazar con 403 si el producto no pertenece al usuario', async () => {
      const productoDeOtroUsuario = { ...mockProductWithUser, userId: 'other-user-id' };
      (prisma.product.findUnique as any).mockResolvedValue(productoDeOtroUsuario);

      await expect(service.delete(mockProductWithUser.id, mockUserId)).rejects.toThrow(ForbiddenException);
      await expect(service.delete(mockProductWithUser.id, mockUserId)).rejects.toThrow('No tienes permiso para eliminar este producto');
    });
  });
});
