import { DataRecord } from "../models/DataRecord";
import { AccessLogWriter } from "./writers/AccessLogWriter";
import { TransactionWriter } from "./writers/TransactionWriter";
import { ErrorLogWriter } from "./writers/ErrorLogWriter";
import { RejectedWriter } from "./writers/RejectedWriter";
import * as fs from "fs/promises";

export class ProcessingMediator {
  private accessLogWriter = new AccessLogWriter();
  private transactionWriter = new TransactionWriter();
  private errorLogWriter = new ErrorLogWriter();
  private rejectedWriter = new RejectedWriter();

  private successCount = 0;
  private rejectedCount = 0;

  onSuccess(record: DataRecord): void {
    this.successCount++;
    switch (record.type) {
      case "access_log":
        this.accessLogWriter.write(record);
        break;
      case "transaction":
        this.transactionWriter.write(record);
        break;
      case "system_error":
        this.errorLogWriter.write(record);
        break;
    }
  }

  onRejected(original: any, error: string): void {
    this.rejectedCount++;
    this.rejectedWriter.write(original, error);
  }

  getStats() {
    return {
      successCount: this.successCount,
      rejectedCount: this.rejectedCount,
    };
  }

  async finalize(): Promise<void> {
    await fs.mkdir("output", { recursive: true });
    await this.accessLogWriter.finalize();
    await this.transactionWriter.finalize();
    await this.errorLogWriter.finalize();
    await this.rejectedWriter.finalize();
  }
}
