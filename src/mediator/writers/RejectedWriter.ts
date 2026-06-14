import * as fs from "fs/promises";

export class RejectedWriter {
  private lines: string[] = [];

  write(record: any, error: string): void {
    this.lines.push(JSON.stringify({ record, error }));
  }

  async finalize(): Promise<void> {
    await fs.writeFile("output/rejected.jsonl", this.lines.join("\n"));
  }
}
