// utils/logger.test.js
import {logger} from '../src/logger';
import { jest, describe, test, expect, afterEach } from '@jest/globals'

describe('Logger Module', () => {
  let logSpy, errorSpy, getTimestampSpy;

  beforeEach(() => {
    // 创建 spy，监视 logger.log 和 logger.error
    // 注意：spyOn 会修改原始对象，所以最好在 afterEach 中 restore
    logSpy = jest.spyOn(logger, 'log');
    errorSpy = jest.spyOn(logger, 'error');
    getTimestampSpy = jest.spyOn(logger, 'getTimestamp');
  });

  afterEach(() => {
    // 恢复原始实现，移除 spy
    // logSpy.mockRestore();
    // errorSpy.mockRestore();
    // getTimestampSpy.mockRestore();
    // 或者一次性恢复所有 spy
    jest.restoreAllMocks();
  });

  test('log method should be called with correct message', () => {
    logger.log('Test message');
    expect(logSpy).toHaveBeenCalledTimes(1);
    expect(logSpy).toHaveBeenCalledWith('Test message');
  });

  test('error method should be called with correct message', () => {
    logger.error('Test error');
    expect(errorSpy).toHaveBeenCalledTimes(1);
    expect(errorSpy).toHaveBeenCalledWith('Test error');
  });

  test('logWithTimestamp should call getTimestamp and log', () => {
    const fakeTimestamp = '2025-01-01T00:00:00.000Z';
    // 我们可以 mock spy 的实现
    getTimestampSpy.mockReturnValue(fakeTimestamp);

    logger.logWithTimestamp('Timed message');

    expect(getTimestampSpy).toHaveBeenCalledTimes(1);
    expect(logSpy).toHaveBeenCalledTimes(1);
    expect(logSpy).toHaveBeenCalledWith(`[${fakeTimestamp}] Timed message`);
  });

  test('spy can also mock implementation completely', () => {
    logSpy.mockImplementation(() => {
      // console.log('Mocked implementation for log');
      // 不做任何实际的 console.log 输出
    });

    const originalConsoleLog = console.log;
    console.log = jest.fn(); // 进一步 mock console.log 本身，防止测试输出干扰

    logger.log('This will use mocked log');
    expect(logSpy).toHaveBeenCalledWith('This will use mocked log');
    expect(console.log).not.toHaveBeenCalled(); // 确认原始 console.log 未被调用

    console.log = originalConsoleLog; // 恢复 console.log
  });
});
