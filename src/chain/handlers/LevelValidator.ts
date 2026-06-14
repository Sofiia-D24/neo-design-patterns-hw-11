import { AbstractHandler } from "../AbstractHandler";
import { SystemErrorRecord } from "../../models/DataRecord";

const VALID_LEVELS = ["info", "warning", "critical"];

export class LevelValidator extends AbstractHandler {
  protected process(record: SystemErrorRecord): SystemErrorRecord {
    if (!VALID_LEVELS.includes(record.level)) {
      throw new Error("Invalid level");
    }
    return record;
  }
}
