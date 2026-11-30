import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Body,
  Param,
  UseGuards,
  Request,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { Request as ExpressRequest } from 'express';
import { AuthenticatedRequest } from '../auth/auth.controller.js';
import { ProductsService } from './products.service.js';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';

interface AuthenticatedRequestWithUser extends ExpressRequest {
  user: {
    userId: string;
  };
}

@Controller('products')
@UseGuards(JwtAuthGuard)
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  async create(
    @Body() dto: CreateProductDto,
    @Request() req: AuthenticatedRequestWithUser,
  ) {
    return this.productsService.create(dto, req.user.userId);
  }

  @Get()
  async findAll(@Request() req: AuthenticatedRequestWithUser) {
    return this.productsService.findAll(req.user.userId);
  }

  @Get(':id')
  async findOne(
    @Param('id') id: string,
    @Request() req: AuthenticatedRequestWithUser,
  ) {
    return this.productsService.findOne(id, req.user.userId);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateProductDto,
    @Request() req: AuthenticatedRequestWithUser,
  ) {
    return this.productsService.update(id, dto, req.user.userId);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async delete(
    @Param('id') id: string,
    @Request() req: AuthenticatedRequestWithUser,
  ) {
    await this.productsService.delete(id, req.user.userId);
  }
}
