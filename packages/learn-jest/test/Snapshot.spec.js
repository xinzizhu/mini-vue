//快照测试非常适合用于确保 UI 组件的结构或大型对象的序列化形式不会意外改变。

// utils/formatter.test.js
import { createComplexObject } from '../src/Snapshot.js';
import { jest, describe, test, expect, afterEach } from '@jest/globals'

jest.resetModules()

describe('createComplexObject', () => {
  test('should generate a consistent object structure', () => {
    const obj1 = createComplexObject('my-lib', '1.2.3', ['featureA', 'featureC', 'featureB']);
    // 第一次运行时，会在同级目录下生成一个 __snapshots__/formatter.test.js.snap 文件
    // 该文件包含了 obj1 的序列化快照
    expect(obj1).toMatchSnapshot();
  });

  test('should handle different versions and features', () => {
    const obj2 = createComplexObject('another-lib', '2.0.0-beta.1', ['core', 'extended']);
    // 这会生成第二个快照，并追加到 .snap 文件中
    expect(obj2).toMatchSnapshot();
  });

  // 如果你希望快照直接写在测试文件中，可以使用 toMatchInlineSnapshot
  test('inline snapshot example', () => {
    const simpleData = { name: 'Test', value: 42 };
    // 第一次运行时，Prettier (如果配置了) 会自动将快照内容填充到函数参数中
    expect(simpleData).toMatchInlineSnapshot(`
{
  "name": "Test",
  "value": 42,
}
`);
  });

  test('property matchers with snapshots', () => {
    const dynamicData = {
      id: Math.floor(Math.random() * 1000), // 动态变化的值
      name: 'Dynamic Object',
      timestamp: new Date(), // 动态变化的值
      fixedValue: 'always the same'
    };

    // 对于动态变化的值，我们可以使用 expect.any() 或其他属性匹配器
    expect(dynamicData).toMatchSnapshot({
      id: expect.any(Number), // id 只要是数字就行
      timestamp: expect.any(Date), // timestamp 只要是 Date 对象就行
      // createdAt: expect.stringMatching(/\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}.\d{3}Z/), // 更精确的日期格式匹配
    });
    // 快照中，id 和 timestamp 的值会被替换为 "Number" 和 "Date"
    // 在 .snap 文件中会是类似：
    // id: Any<Number>,
    // timestamp: Any<Date>,
  });
});
