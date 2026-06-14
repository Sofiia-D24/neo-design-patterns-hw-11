import { AbstractHandler } from "../AbstractHandler";
import { SystemErrorRecord } from "../../models/DataRecord";

export class MessageTrimmer extends AbstractHandler {
  protected process(record: SystemErrorRecord): SystemErrorRecord {
    if (!record.message || typeof record.message !== "string") {
      throw new Error("Missing required field 'message'");
    }
    const message =
      record.message.length > 255
        ? record.message.slice(0, 255)
        : record.message;
    return { ...record, message };
  }
}
