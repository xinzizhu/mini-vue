// utils/callbacks.test.js
import { processItems } from '../src/callback.js';
import { jest, describe, test, expect } from '@jest/globals'

describe('processItems with mock callback', () => {
  test('callback should be called for each item', () => {
    const mockCallback = jest.fn(); // 创建一个 mock 函数
    const items = ['a', 'b', 'c'];

    processItems(items, mockCallback);

    // 断言 mockCallback 被调用的次数
    expect(mockCallback.mock.calls.length).toBe(3);
    // expect(mockCallback).toHaveBeenCalledTimes(3); // 更简洁的写法

    // 断言 mockCallback 第一次被调用时的参数
    expect(mockCallback.mock.calls[0][0]).toBe('A');
    // expect(mockCallback).toHaveBeenNthCalledWith(1, 'A'); // 更简洁

    // 断言 mockCallback 第二次被调用时的参数
    expect(mockCallback.mock.calls[1][0]).toBe('B');
    // expect(mockCallback).toHaveBeenNthCalledWith(2, 'B');

    // 断言 mockCallback 最后一次被调用时的参数
    // expect(mockCallback).toHaveBeenLastCalledWith('C');

    // 检查所有调用参数
    expect(mockCallback.mock.calls).toEqual([['A'], ['B'], ['C']]);
  });

  test('mock function can have a mock implementation', () => {
    const mockFn = jest.fn(x => x * 2); // 提供一个模拟实现
    expect(mockFn(5)).toBe(10);
    expect(mockFn).toHaveBeenCalledWith(5);
  });

  test('mock function can mock return values', () => {
    const mockFn = jest.fn();
    mockFn
      .mockReturnValueOnce(10) // 第一次调用返回 10
      .mockReturnValueOnce('hello') // 第二次调用返回 'hello'
      .mockReturnValue(true); // 后续所有调用返回 true

    expect(mockFn()).toBe(10);
    expect(mockFn()).toBe('hello');
    expect(mockFn()).toBe(true);
    expect(mockFn()).toBe(true);

    expect(mockFn).toHaveBeenCalledTimes(4);
  });

  test('mock function can mock resolved values for promises', async () => {
    const mockAsyncFn = jest.fn();
    mockAsyncFn.mockResolvedValue('resolved data'); // 模拟 Promise resolve

    const result = await mockAsyncFn();
    expect(result).toBe('resolved data');
    expect(mockAsyncFn).toHaveBeenCalled();
  });

  test('mock function can mock rejected values for promises', async () => {
    const mockAsyncFn = jest.fn();
    mockAsyncFn.mockRejectedValue(new Error('Async error')); // 模拟 Promise reject

    try {
      await mockAsyncFn();
    } catch (e) {
      expect(e.message).toBe('Async error');
    }
    expect(mockAsyncFn).toHaveBeenCalled();
  });
});
