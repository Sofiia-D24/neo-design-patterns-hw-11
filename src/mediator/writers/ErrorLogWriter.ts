import * as fs from "fs/promises";

export class ErrorLogWriter {
  private lines: string[] = [];

  write(record: any): void {
    this.lines.push(JSON.stringify(record));
  }

  async finalize(): Promise<void> {
    await fs.writeFile("output/errors.jsonl", this.lines.join("\n"));
  }
}
