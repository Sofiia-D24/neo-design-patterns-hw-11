import { AbstractHandler } from "../AbstractHandler";

export class IpValidator extends AbstractHandler {
  protected process(record: any): any {
    const ipPattern = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/;
    const match = record.ip?.match(ipPattern);
    if (!match) throw new Error("Invalid IP address");

    for (let i = 1; i <= 4; i++) {
      const octet = Number(match[i]);
      if (octet < 0 || octet > 255) throw new Error("Invalid IP address");
    }

    return record;
  }
}
