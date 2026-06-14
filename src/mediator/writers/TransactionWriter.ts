import * as fs from "fs/promises";

export class TransactionWriter {
  private rows: string[] = ["timestamp,amount,currency"];

  write(record: any): void {
    this.rows.push(`${record.timestamp},${record.amount},${record.currency}`);
  }

  async finalize(): Promise<void> {
    await fs.writeFile("output/transactions.csv", this.rows.join("\n"));
  }
}
