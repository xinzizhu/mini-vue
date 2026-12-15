import { add } from '../src/add.js'

describe('add',()=>{
    test('加法', () => {
        expect(add(1, 2)).toBe(3)
    })
})