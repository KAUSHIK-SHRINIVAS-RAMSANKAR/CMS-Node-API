import { AppResponse, createResponse } from '@app/shared/app-response.shared';
import { messageFactory, messages } from '@app/shared/messages.shared';
import { HttpException, HttpStatus } from '@nestjs/common';

const validateHeader = async (header: any, headerToValidate: any): Promise<AppResponse> => {
  const headerMatch = header[headerToValidate.key].includes(headerToValidate['value']);
  if (headerMatch) return createResponse(HttpStatus.OK, messages.S5);

  const message = messageFactory(messages.E10, [headerToValidate['key'], header[headerToValidate['key']]]);
  throw new HttpException(message, HttpStatus.BAD_REQUEST);
};

export { validateHeader };
