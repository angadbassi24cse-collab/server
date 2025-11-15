const app = require('./app');
const { connect, disconnect } = require('./config/database');
const logger = require('./utils/logger');

const PORT = process.env.PORT || 3000;

async function start() {
  try {
    await connect();
    const server = app.listen(PORT, () => {
      logger.info(`Server listening on port ${PORT}`);
    });

    const shutdown = async () => {
      logger.info('Shutting down...');
      server.close(async () => {
        await disconnect();
        process.exit(0);
      });
    };

    process.on('SIGINT', shutdown);
    process.on('SIGTERM', shutdown);
  } catch (err) {
    logger.error('Failed to start server', err);
    process.exit(1);
  }
}

start();
