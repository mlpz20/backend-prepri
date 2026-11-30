import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();

    let status: number;
    let message: string;

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const exceptionResponse = exception.getResponse();

      if (typeof exceptionResponse === 'string') {
        message = exceptionResponse;
      } else if (typeof exceptionResponse === 'object' && exceptionResponse !== null) {
        const responseObj = exceptionResponse as Record<string, unknown>;
        message =
          (responseObj['message'] as string) ||
          (responseObj['error'] as string) ||
          'Error no controlado';
      } else {
        message = 'Error no controlado';
      }
    } else if (
      typeof exception === 'object' &&
      exception !== null &&
      'statusCode' in exception &&
      'message' in exception
    ) {
      const exceptionObj = exception as Record<string, unknown>;
      status = (exceptionObj['statusCode'] as number) || HttpStatus.INTERNAL_SERVER_ERROR;
      message = (exceptionObj['message'] as string) || 'Error no controlado';
    } else {
      status = HttpStatus.INTERNAL_SERVER_ERROR;
      message = 'Error interno del servidor';
      this.logger.error(exception);
    }

    response.status(status).json({
      statusCode: status,
      message,
    });
  }
}
