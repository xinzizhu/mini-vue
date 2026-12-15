// utils/scheduler.test.js
import { runAfterDelay, runRepeatedly } from '../src/scheduler';
import { jest, describe, test, expect, afterEach, beforeEach } from '@jest/globals'

describe('Scheduler with Timers', () => {
  // 告诉 Jest 使用伪造的定时器
  beforeEach(() => {
    jest.useFakeTimers();
  });

  // 清理伪造的定时器，恢复真实定时器
  afterEach(() => {
    jest.clearAllTimers(); // 清除所有挂起的定时器
    jest.useRealTimers(); // 必须调用，否则会影响其他测试套件
  });

  describe('runAfterDelay', () => {
    test('should execute callback after specified delay', () => {
      const mockCallback = jest.fn();
      const delay = 1000; // 1秒

      runAfterDelay(mockCallback, delay);

      // 此时，回调尚未执行
      expect(mockCallback).not.toHaveBeenCalled();

      // 快进时间，使所有定时器执行
      // jest.runAllTimers();

      // 或者只快进到下一个定时器
      // jest.runOnlyPendingTimers();

      // 或者快进指定的时间
      jest.advanceTimersByTime(delay - 1); // 快进 999ms
      expect(mockCallback).not.toHaveBeenCalled();

      jest.advanceTimersByTime(1); // 再快进 1ms
      expect(mockCallback).toHaveBeenCalledTimes(1);
    });
  });

  describe('runRepeatedly', () => {
    test('should execute callback repeatedly at specified interval', () => {
      const mockCallback = jest.fn();
      const interval = 500; // 0.5秒

      const cancel = runRepeatedly(mockCallback, interval);

      expect(mockCallback).not.toHaveBeenCalled();

      jest.advanceTimersByTime(interval);
      expect(mockCallback).toHaveBeenCalledTimes(1);

      jest.advanceTimersByTime(interval);
      expect(mockCallback).toHaveBeenCalledTimes(2);

      jest.advanceTimersByTime(interval * 3); // 快进 3 个间隔
      expect(mockCallback).toHaveBeenCalledTimes(5); // 之前2次 + 新的3次

      cancel(); // 取消 interval

      jest.advanceTimersByTime(interval * 2); // 即使时间再流逝
      expect(mockCallback).toHaveBeenCalledTimes(5); // 回调也不再执行
    });
  });
});
