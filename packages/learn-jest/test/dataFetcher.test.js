// services/dataFetcher.test.js
import { fetchDataWithCallback, fetchDataWithPromise } from '../src/datafetacher.js';

describe('Async Data Fetching', () => {
  // 1. 测试回调函数 (不推荐，容易出错，但 Jest 支持)
  // 需要在测试用例中接收一个 `done` 参数，并在异步操作完成时调用它
  describe('fetchDataWithCallback', () => {
    test('should fetch data using callback (success)', (done) => {
      fetchDataWithCallback((error, data) => {
        try {
          expect(error).toBeNull();
          expect(data).toEqual({ user: 'John Doe', id: 1 });
          done(); // 必须调用 done()，否则测试会超时
        } catch (e) {
          done(e); // 如果断言失败，将错误传递给 done
        }
      });
    });

    // 模拟错误情况，需要修改 fetchDataWithCallback 来触发错误
    // test('should handle error using callback', (done) => {
    //   fetchDataWithCallback((error, data) => {
    //     try {
    //       expect(error).toBeInstanceOf(Error);
    //       expect(error.message).toBe('Network error');
    //       expect(data).toBeUndefined();
    //       done();
    //     } catch (e) {
    //       done(e);
    //     }
    //   });
    // });
  });

  // 2. 测试 Promise
  describe('fetchDataWithPromise', () => {
    // 2.1. 使用 return Promise
    test('should fetch data using promise (resolves)', () => {
      // 必须 return Promise
      return fetchDataWithPromise().then(data => {
        expect(data).toHaveProperty('user');
        expect(data).toHaveProperty('id');
      });
    });

    // 2.2. 使用 .resolves/.rejects 匹配器 (更简洁)
    test('should fetch data using promise with .resolves', () => {
      return expect(fetchDataWithPromise()).resolves.toHaveProperty('user');
    });

    // 为了测试 reject，我们需要确保 fetchDataWithPromise 会 reject
    // 这通常通过 mock 来控制，或者多次运行直到它失败（不推荐用于单元测试）
    // 假设我们有一个确定会 reject 的版本：
    const fetchDataThatRejects = () => Promise.reject(new Error('Simulated rejection'));

    test('should handle promise rejection with .rejects', () => {
      return expect(fetchDataThatRejects()).rejects.toThrow('Simulated rejection');
    });

    test('should handle promise rejection with try/catch in then', () => {
      // 确保断言了 reject 的情况，否则 Promise reject 但没有 catch 会导致测试失败
      expect.assertions(1); // 确保至少有一个断言被调用
      return fetchDataThatRejects().catch(e => {
        expect(e.message).toMatch(/rejection/);
      });
    });

    // 3. 使用 async/await (推荐)
    test('should fetch data using async/await (resolves)', async () => {
      try {
        const data = await fetchDataWithPromise();
        expect(data).toHaveProperty('user');
        expect(data).toHaveProperty('id');
      } catch (e) {
        // 如果 fetchDataWithPromise 意外 reject，测试会失败
        // 这个 catch 块可能不会被执行，除非 fetchDataWithPromise 固定 reject
      }
    });

    test('should handle promise rejection using async/await with try/catch', async () => {
      expect.assertions(1); // 确保 catch 块中的断言被执行
      try {
        await fetchDataThatRejects();
      } catch (e) {
        expect(e.message).toBe('Simulated rejection');
      }
    });

    test('should fetch data using async/await with .resolves', async () => {
      await expect(fetchDataWithPromise()).resolves.toHaveProperty('id');
    });

    test('should handle promise rejection using async/await with .rejects', async () => {
      await expect(fetchDataThatRejects()).rejects.toThrow('Simulated rejection');
    });
  });
});
