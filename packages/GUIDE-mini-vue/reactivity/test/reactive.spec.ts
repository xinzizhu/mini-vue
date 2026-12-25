import { isProxy, isReactive, reactive } from '../src/reactive'

describe('reactive',()=>{
    it('happy path',()=>{
        const original = {nums: 1}
        const reactived = reactive(original)
        expect(reactived).not.toBe(original)
        expect(reactived.nums).toBe(1)
        expect(isReactive(reactived)).toBe(true)
        expect(isReactive(original)).toBe(false)
        expect(isProxy(reactived)).toBe(true)
    })

    it("nested reactive", () => {
        const original = {
            nested: {
                foo: 1,
            },
            array: [{ bar: 2 }],
        };
        const observed = reactive(original);
        expect(isReactive(observed.nested)).toBe(true);
        expect(isReactive(observed.array)).toBe(true);
        expect(isReactive(observed.array[0])).toBe(true);
    });
})