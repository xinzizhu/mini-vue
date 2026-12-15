// setup-teardown.test.js

let sharedResource;

// 在所有测试开始前执行一次
beforeAll(() => {
  console.log('BeforeAll: Initializing shared resource...');
  sharedResource = { data: [], counter: 0 };
});

// 在每个测试开始前执行
beforeEach(() => {
  console.log('BeforeEach: Resetting resource for a new test...');
  sharedResource.data = ['initial item'];
  sharedResource.counter++; // 记录测试执行次数
});

// 在每个测试结束后执行
afterEach(() => {
  console.log('AfterEach: Cleaning up after a test...');
  // 假设这里有一些清理逻辑，比如清空数组
  sharedResource.data = [];
});

// 在所有测试结束后执行一次
afterAll(() => {
  console.log('AfterAll: Releasing shared resource...');
  sharedResource = null; // 释放资源
});

describe('Testing with Setup and Teardown', () => {
  test('first test using shared resource', () => {
    expect(sharedResource.data).toEqual(['initial item']);
    sharedResource.data.push('item from test 1');
    expect(sharedResource.data).toEqual(['initial item', 'item from test 1']);
    expect(sharedResource.counter).toBeGreaterThanOrEqual(1); // counter 会累加
  });

  test('second test using shared resource', () => {
    // 由于 beforeEach，data 会被重置
    expect(sharedResource.data).toEqual(['initial item']);
    sharedResource.data.push('item from test 2');
    expect(sharedResource.data).toEqual(['initial item', 'item from test 2']);
    expect(sharedResource.counter).toBeGreaterThanOrEqual(2);
  });
});

// describe 块可以嵌套，setup/teardown 也有作用域
describe('Scoped Setup and Teardown', () => {
  let scopedResource;

  beforeAll(() => {
    console.log('Scoped BeforeAll');
    scopedResource = 'scoped setup';
  });

  beforeEach(() => {
    console.log('Scoped BeforeEach');
    // 外部的 beforeEach 仍然会执行
  });

  test('test within scoped describe', () => {
    expect(scopedResource).toBe('scoped setup');
    expect(sharedResource.data).toEqual(['initial item']); // 外部 beforeEach 依然生效
  });

  afterAll(() => {
    console.log('Scoped AfterAll');
  });
});

// 测试执行顺序:
// 外部 beforeAll
// 外部 beforeEach
//   测试1
// 外部 afterEach
// 外部 beforeEach
//   测试2
// 外部 afterEach
// 内部 (Scoped) beforeAll
// 外部 beforeEach
// 内部 (Scoped) beforeEach
//   内部测试
// 内部 (Scoped) afterEach (如果定义了)
// 外部 afterEach
// 内部 (Scoped) afterAll
// 外部 afterAll
