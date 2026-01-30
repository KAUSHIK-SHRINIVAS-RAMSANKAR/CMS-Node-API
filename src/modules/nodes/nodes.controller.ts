import { Controller, Get, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBody, ApiConsumes, ApiTags } from '@nestjs/swagger';
import 'multer';
import { AppResponse } from '../../shared/app-response.shared';
import { AbstractNodes } from './nodes.abstract';
import { UploadFilesDto } from './nodes.dto';

@Controller(`nodes`)
@ApiTags(`NODES`)
export class NodesController {
  constructor(private readonly _nodesSvc: AbstractNodes) {}

  //#region Get File
  @Post('file')
  @ApiConsumes('multipart/form-data')
  @ApiBody({ type: UploadFilesDto })
  @UseInterceptors(FileInterceptor('file'))
  async getFile(@UploadedFile() file: Express.Multer.File): Promise<AppResponse> {
    return await this._nodesSvc.getFile(file);
  }
  //#endregion get File

  //#region Register Node
  @Get('trigger-start')
  async registerNode():Promise<AppResponse>{
    return await this._nodesSvc.registerNode();
  }
  //#endregion Register Node

  //#region Un Register Node
  @Get('trigger-end')
  async unRegisterNode():Promise<AppResponse>{
    return await this._nodesSvc.unRegisterNode();
  }
  //#endregion Un Register Node
}
