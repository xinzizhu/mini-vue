import { reactive } from '../src/reactive'

describe('reactive',()=>{
    it('happy path',()=>{
        const original = {nums: 1}
        const reactived = reactive(original)
        expect(reactived).not.toBe(original)
        expect(reactived.nums).toBe(1)
    })
})