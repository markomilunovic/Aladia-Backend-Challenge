import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import type { Response } from 'express';

type UnknownRecord = Record<string, unknown>;

function isRecord(v: unknown): v is UnknownRecord {
  return typeof v === 'object' && v !== null;
}

function asNumber(v: unknown): number | undefined {
  return typeof v === 'number' ? v : undefined;
}

function asString(v: unknown): string | undefined {
  return typeof v === 'string' ? v : undefined;
}

@Catch()
export class HttpExceptionMapperFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const res = ctx.getResponse<Response>();

    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const body = exception.getResponse();
      res.status(status).json(body);
      return;
    }

    if (isRecord(exception)) {
      const status =
        asNumber(exception['status']) ??
        (isRecord(exception['response'])
          ? asNumber(exception['response']['statusCode'])
          : undefined) ??
        asNumber(exception['statusCode']) ??
        HttpStatus.INTERNAL_SERVER_ERROR;

      const responseObj = isRecord(exception['response'])
        ? exception['response']
        : undefined;

      if (responseObj) {
        res.status(status).json(responseObj);
        return;
      }

      const message = asString(exception['message']) ?? 'Internal server error';

      res.status(status).json({
        statusCode: status,
        message,
      });
      return;
    }

    res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      statusCode: 500,
      message: 'Internal server error',
    });
  }
}
