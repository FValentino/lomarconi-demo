import { createMigrationDataSource } from "../src/lib/data-source";
import { argv } from "process";

async function run() {
  const cmd = argv[2];
  let dataSource: ReturnType<typeof createMigrationDataSource> | undefined;

  try {
    if (cmd !== "migrate" && cmd !== "revert" && cmd !== "show" && !(cmd === "generate" && argv[3])) {
      console.error("Usage: tsx scripts/db.ts [generate <name>|migrate|revert|show]");
      process.exitCode = 1;
      return;
    }

    dataSource = await createMigrationDataSource().initialize();
    if (cmd === "generate" && argv[3]) {
      await dataSource.runMigrations();
    } else if (cmd === "migrate") {
      await dataSource.runMigrations();
    } else if (cmd === "revert") {
      await dataSource.undoLastMigration();
    } else if (cmd === "show") {
      const migrations = await dataSource.showMigrations();
      console.log(migrations);
    }
  } catch (e) {
    console.error(e);
    process.exitCode = 1;
  } finally {
    if (dataSource?.isInitialized) await dataSource.destroy();
  }
}

run();
