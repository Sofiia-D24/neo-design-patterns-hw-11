import * as fs from "fs/promises";
import { buildAccessLogChain } from "./chain/chains/AccessLogChain";
import { buildTransactionChain } from "./chain/chains/TransactionChain";
import { buildSystemErrorChain } from "./chain/chains/SystemErrorChain";
import { ProcessingMediator } from "./mediator/ProcessingMediator";
import { AbstractHandler } from "./chain/AbstractHandler";

const handlerMap: Record<string, () => AbstractHandler> = {
  access_log: buildAccessLogChain,
  transaction: buildTransactionChain,
  system_error: buildSystemErrorChain,
};

async function main(): Promise<void> {
  const raw = await fs.readFile("src/data/records.json", "utf-8");
  const records: any[] = JSON.parse(raw);

  const mediator = new ProcessingMediator();

  for (const record of records) {
    const buildChain = handlerMap[record.type];

    if (!buildChain) {
      mediator.onRejected(record, `Unknown type '${record.type}'`);
      continue;
    }

    try {
      const chain = buildChain();
      const processed = chain.handle(record);
      mediator.onSuccess(processed);
    } catch (error) {
      mediator.onRejected(record, (error as Error).message);
    }
  }

  await mediator.finalize();

  const stats = mediator.getStats();
  console.log(`[INFO] Завантажено записів: ${records.length}`);
  console.log(`[INFO] Успішно оброблено: ${stats.successCount}`);
  console.log(`[WARN] Відхилено з помилками: ${stats.rejectedCount}`);
  console.log("[INFO] Звіт збережено у директорії output/");
}

main();
