// utils/logger.js
const logger = {
  log: (message) => {
    console.log(`LOG: ${message}`);
    // 假设这里还有其他逻辑，比如写入文件
  },
  error: (message) => {
    console.error(`ERROR: ${message}`);
  },
  getTimestamp: () => new Date().toISOString(),
  logWithTimestamp: (message) => {
    const timestamp = logger.getTimestamp(); // 调用同一对象的另一个方法
    logger.log(`[${timestamp}] ${message}`);
  }
}
export { logger };
