import { EntityData } from "./entity-data.model";

export class FileRequest {
    entityType?: string;
    operationType?: string;
    status?: string;
    token?: string;
    data?: EntityData;
}