import { ApiProperty } from '@nestjs/swagger';

//#region Upload File
class UploadFilesDto {
  @ApiProperty({ type: 'string', format: 'binary' })
  file: any;
}
//#endregion Upload File

export { UploadFilesDto };
