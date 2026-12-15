describe("tobe",()=>{
    // 底层调用Object.is 判断恒等，在内存中是同一个对象
    it("number",()=>{
        expect(1 + 1).toBe(2)
    })
    it("string",()=>{
        expect("hello").toBe("hello")
    })
    it("boolean",()=>{
        expect(true).toBe(true)
    })
})

describe("toEqual",()=>{
    // 递归地比较对象或数组的每个字段或元素
    it("array",()=>{
        expect([1,2,3]).toEqual([1,2,3])
    })
    it("object",()=>{
        expect({name:"hello"}).toEqual({name:"hello"})
    })
})

describe("toStrictEqual",()=>{
    // 检查 undefined 属性、区分稀疏数组和 undefined 值，
    // 以及验证对象是否具有相同的类型（不仅仅是相同的结构）
    it("ignore undefined",()=>{
        // toEqual 忽略 undefined 属性
        expect({ a: 1 }).toEqual({ a: 1, b: undefined })
    })
    it("capture undefined",()=>{
        // toStrictEqual 会捕获它们
        expect({ a: 1 }).not.toStrictEqual({ a: 1, b: undefined })
    })
  // toEqual 不检查对象类型
  class User {
    constructor(name) {
      this.name = name
    }
  }
  it("check object type",()=>{
    expect(new User('Alice')).toEqual({ name: 'Alice' })
    expect(new User('Alice')).not.toStrictEqual({ name: 'Alice' })
  })
})

describe("true or false",()=>{
    test('null checks', () => {
        const n = null

        expect(n).toBeNull()
        expect(n).toBeDefined()
        expect(n).toBeFalsy()
        expect(n).not.toBeTruthy()
        expect(n).not.toBeUndefined()
        })

    test('zero', () => {
        const z = 0

        expect(z).toBeDefined() // 通过：0 已定义
        expect(z).toBeFalsy() // 通过：0 是假值
        expect(z).not.toBeNull() // 通过：0 不是 null
    })
})

describe("number releated matcher",()=>{
    test('number comparisons', () => {
        const value = 2 + 2

        expect(value).toBeGreaterThan(3)
        expect(value).toBeGreaterThanOrEqual(3.5)
        expect(value).toBeLessThan(5)
        expect(value).toBeLessThanOrEqual(4.5)

        // 对于精确相等，toBe 和 toEqual 对数字的效果相同
        expect(value).toBe(4)
        expect(value).toEqual(4)
    })

    test('adding floating point numbers', () => {
        const value = 0.1 + 0.2

        // 由于浮点数舍入，这不会通过
        // expect(value).toBe(0.3)

        // 这个可以
        expect(value).toBeCloseTo(0.3)
    })
})

describe("string regular tomatch ",()=>{
    test('there is no I in team', () => {
        expect('team').not.toMatch(/I/)
    })

    test('version string matches semver format', () => {
        expect('vitest@1.0.0').toMatch(/vitest@\d+\.\d+\.\d+/)
    })
})

describe("数组和可迭代对象",()=>{
    test('the shopping list has milk in it', () => {
        const shoppingList = ['milk', 'bread', 'eggs', 'butter']

        expect(shoppingList).toContain('milk')
        expect(new Set(shoppingList)).toContain('milk')
    })
})

describe("检查对象的重要属性，而非全部检查",()=>{
    test('user has expected fields', () => {
        const user = {
            id: 1,
            name: 'Alice',
            email: 'alice@example.com',
            createdAt: '2024-01-01'
        }

        // 这里我们只关心 name 和 email
        expect(user).toMatchObject({
            name: 'Alice',
            email: 'alice@example.com',
        })
    })

    test('object has property', () => {
        const user = {
            name: 'Alice',
            address: { city: 'Paris', zip: '75001' }
        }

        expect(user).toHaveProperty('name')
        expect(user).toHaveProperty('name', 'Alice')
        expect(user).toHaveProperty('address.city', 'Paris')
        expect(user).toHaveProperty('address.zip')
    })
})

describe("非对称匹配器",()=>{
    // 最常用的非对称匹配器有：
    // expect.any(Constructor) 匹配使用给定构造函数创建的任何值（例如 Number、String、Array）
    // expect.stringContaining(str) 匹配包含给定子字符串的字符串
    // expect.stringMatching(regex) 根据正则表达式匹配字符串
    // expect.arrayContaining(arr) 匹配包含预期数组中所有项的数组（顺序无关紧要，允许额外项）
    // expect.objectContaining(obj) 匹配至少包含指定属性的对象
    test('user has the right shape', () => {
        const user = {
            id: 1,
            name: 'Alice',
            email: 'alice@example.com',
            roles: ['viewer'],
        }

        expect(user).toEqual({
            id: expect.any(Number),
            name: 'Alice',
            email: expect.stringContaining('@'),
            roles: expect.arrayContaining(['viewer']),
        })
    })
})

describe("错误",()=>{
    function compileCode(code) {
        if (code === '') {
            throw new Error('Cannot compile empty string')
        }
        return code
    }

    test('compiling an empty string throws', () => {
        // 检查它是否抛出异常
        expect(() => compileCode('')).toThrow()

        // 检查错误信息
        expect(() => compileCode('')).toThrow('Cannot compile empty string')

        // 使用正则表达式检查错误信息
        expect(() => compileCode('')).toThrow(/empty string/)
    })
})

describe("软断言",()=>{
    //通常，失败的断言会立即停止测试。软断言会记录失败，让测试继续运行
        test('check multiple fields', () => {
        const user = { name: 'Alice', age: 30, role: 'admin' }

        expect.soft(user.name).toBe('Alice')
        //expect.soft(user.age).toBe(25) // 这个会失败，但执行会继续
        expect.soft(user.role).toBe('admin')
        // 测试报告将显示 age 不匹配
    })
})