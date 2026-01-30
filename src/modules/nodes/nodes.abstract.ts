import { AppResponse } from "../../shared/app-response.shared";

export abstract class AbstractNodes {
 abstract getFile(file: Express.Multer.File): Promise<AppResponse>;
 abstract registerNode():Promise<AppResponse>
 abstract unRegisterNode():Promise<AppResponse>

}
