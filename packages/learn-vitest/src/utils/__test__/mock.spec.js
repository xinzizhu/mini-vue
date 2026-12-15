describe("vi.fn() 创建一个简单的例子",()=>{
    test('mock function basics', () => {
        const getApples = vi.fn()

        // 调用它
        getApples()

        // 检查它是否被调用过
        expect(getApples).toHaveBeenCalled()
        expect(getApples).toHaveBeenCalledTimes(1)

        // 默认情况下，模拟函数返回 undefined
        expect(getApples()).toBeUndefined()
    })
})

describe("vi.fn() 模拟函数的返回值",()=>{
    test('mock return values', () => {
        const getApples = vi.fn()

        // 总是返回这个值
        getApples.mockReturnValue(10)
        expect(getApples()).toBe(10)

        // 仅返回此值一次，然后回退到默认值
        getApples.mockReturnValueOnce(20)
        expect(getApples()).toBe(20) // 20（一次性）
        expect(getApples()).toBe(10) // 回到默认值
    })
})

describe("模拟异步返回",()=>{
    test('mock async return values', async () => {
        const fetchUser = vi.fn()

        fetchUser.mockResolvedValue({ name: 'Alice' })
        const user = await fetchUser()
        expect(user.name).toBe('Alice')

        fetchUser.mockRejectedValue(new Error('Not found'))
        await expect(fetchUser()).rejects.toThrow('Not found')
    })
})

describe("模拟实现",()=>{
    test('mock implementation', () => {
        const returnArguments = vi.fn()

        returnArguments.mockImplementation((arg) => arg)
        expect(returnArguments(100)).toBe(100)
    })
    
    test('mock implementation fast', () => {
        const add = vi.fn((a, b) => a + b)
        expect(add(1, 2)).toBe(3)
    })
})

describe("调用检查",()=>{
    test('inspecting mock calls', () => {
        const greet = vi.fn((...args)=>{
            return args
        })

        greet('Alice')
        greet('Bob', 'Charlie')

        // 调用次数
        expect(greet).toHaveBeenCalledTimes(2)

        // 检查特定参数
        expect(greet).toHaveBeenCalledWith('Alice')
        expect(greet).toHaveBeenCalledWith('Bob', 'Charlie')

        // 按位置检查特定调用的参数
        expect(greet).toHaveBeenNthCalledWith(1, 'Alice')
        expect(greet).toHaveBeenLastCalledWith('Bob', 'Charlie')

        // 访问原始调用数据
        expect(greet.mock.calls).toEqual([
            ['Alice'],
            ['Bob', 'Charlie'],
        ])
        
        // 检查每次调用的结果
        expect(greet.mock.results).toEqual([
            { type: 'return', value: ['Alice'] },
            { type: 'return', value: ['Bob', 'Charlie'] },
        ])
    })
})

describe("监听方法 vi.spyOn",()=>{
    const obj = {
        add:(a,b)=> a+ b
    }
    test("spyOn in method",()=>{
        const spy = vi.spyOn(obj,'add')
        expect(spy).not.toHaveBeenCalled()
        obj.add(1,2)
        expect(spy).toHaveBeenCalled()
        expect(spy).toHaveBeenCalledWith(1,2)
        expect(spy).toHaveBeenCalledTimes(1)
    })

    test("spyOn override",()=>{
        const spy = vi.spyOn(obj,'add')
        spy.mockReturnValueOnce(100)
        expect(obj.add(1,2)).toBe(100)

        spy.mockImplementation((a,b)=> (a+b)*2)
        expect(obj.add(1,2)).toBe(6)
    })
})