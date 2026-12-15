const fetchUser = (id) => {
    return new Promise((resolve, reject) => {
        if (id === 1) {
            resolve({ id, name: 'Alice' })
        } else {
            reject(new Error('User not found'))
        }
    })
}

describe("async / await",()=>{
    it("should fetch user by id",async()=>{
        const user = await fetchUser(1)
        expect(user).toBeDefined({ id: 1, name: 'Alice' })
    })
}) 

describe("Resolves 与 Rejects",()=>{
    test('resolves to Alice', async () => {
        await expect(fetchUser(1)).resolves.toMatchObject({ name: 'Alice' })
    })

    test('rejects with an error', async () => {
        await expect(fetchUser(2)).rejects.toThrow('User not found')
    })
})
