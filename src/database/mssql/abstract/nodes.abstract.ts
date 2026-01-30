import { AppResponse } from "../../../shared/app-response.shared";

export abstract class AbstractNodesDao {
  abstract updateWorkStatus(nodeId:string, port:string, status:boolean):Promise<AppResponse>
}
