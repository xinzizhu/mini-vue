// services/userService.test.js
import { fetchUser, createUser } from '../src/userService.js';
import axios from 'axios';// 我们将要 mock 这个模块
import { jest, describe, test, expect, afterEach } from '@jest/globals'
jest.resetModules()
    jest.doMock('axios', () => ({
      __esModule: true,
      default: {
        get: jest.fn(() => Promise.resolve({data: 'mock'}))
      }
    }))
    // 动态import，在mock之后加载模块
    const axios = (await import('axios')).default



// 告诉 Jest 模拟整个 axios 模块
// jest.mock() 会被提升到模块顶部，所以它会在所有 import/require 之前执行


describe('UserService', () => {
  // 清理 mock 状态，确保测试独立
  afterEach(() => {
    // jest.clearAllMocks(); // 清除所有 mock 的 .mock 属性 (calls, instances, etc.)
    // jest.resetAllMocks(); // 清除所有 mock，并移除 mock 实现，恢复到 jest.fn()
    jest.restoreAllMocks(); // 恢复所有 mock 到其原始实现 (如果使用 jest.spyOn)
                         // 对于 jest.mock()，resetAllMocks 通常更合适
    axios.get.mockReset(); // 或者单独重置
    axios.post.mockReset();
  });

  describe('fetchUser', () => {
    test('should fetch a user successfully', async () => {
      const mockUserData = { id: 1, name: 'Leanne Graham' };
      // 为 axios.get 提供一个 mock 实现
      axios.get.mockResolvedValue({ data: mockUserData });

      const user = await fetchUser(1);

      expect(user).toEqual(mockUserData);
      // 验证 axios.get 是否以正确的 URL 被调用
      expect(axios.get).toHaveBeenCalledTimes(1);
      expect(axios.get).toHaveBeenCalledWith('https://jsonplaceholder.typicode.com/users/1');
    });

    test('should throw an error if fetching user fails', async () => {
      // 模拟 axios.get 抛出错误
      axios.get.mockRejectedValue(new Error('Network Error'));

      // 期望 fetchUser 抛出我们定义的错误
      await expect(fetchUser(1)).rejects.toThrow('Failed to fetch user 1');
      expect(axios.get).toHaveBeenCalledTimes(1);
      expect(axios.get).toHaveBeenCalledWith('https://jsonplaceholder.typicode.com/users/1');
    });
  });

  describe('createUser', () => {
    test('should create a user successfully', async () => {
      const newUser = { name: 'Test User', email: 'test@example.com' };
      const createdUserResponse = { id: 11, ...newUser };
      axios.post.mockResolvedValue({ data: createdUserResponse });

      const result = await createUser(newUser);

      expect(result).toEqual(createdUserResponse);
      expect(axios.post).toHaveBeenCalledTimes(1);
      expect(axios.post).toHaveBeenCalledWith('https://jsonplaceholder.typicode.com/users', newUser);
    });

    test('should throw an error if creating user fails', async () => {
      const newUser = { name: 'Test User' };
      axios.post.mockRejectedValue(new Error('Server Error'));

      await expect(createUser(newUser)).rejects.toThrow('Failed to create user');
      expect(axios.post).toHaveBeenCalledTimes(1);
      expect(axios.post).toHaveBeenCalledWith('https://jsonplaceholder.typicode.com/users', newUser);
    });
  });
});

// 手动 Mock (`__mocks__` 文件夹)
// 如果需要更复杂的模块 mock，可以在与被 mock 模块同级的 `__mocks__` 目录下创建一个文件。
// 例如，为 `axios` 创建 `__mocks__/axios.js`:
/*
// __mocks__/axios.js
export default {
  get: jest.fn(() => Promise.resolve({ data: {} })),
  post: jest.fn(() => Promise.resolve({ data: {} })),
  // ...其他需要 mock 的方法
};
*/
// 然后在测试文件中，`jest.mock('axios')` 会自动使用这个手动 mock。
