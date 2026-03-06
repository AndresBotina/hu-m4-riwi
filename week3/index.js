import connectDB from './config/db.js';
import { runQueries, runUpdates, runDeletes, runAggregations } from './scripts/operaciones.js';

const main = async () => {
    // 1. Connect to the database
    await connectDB();

    try {
        // Execute modular operations
        await runQueries();
        await runUpdates();
        await runDeletes();
        await runAggregations();

        console.log('\nAll operations completed successfully.');
        process.exit();
    } catch (error) {
        console.error('Execution error:', error.message);
        process.exit(1);
    }
};

main();
