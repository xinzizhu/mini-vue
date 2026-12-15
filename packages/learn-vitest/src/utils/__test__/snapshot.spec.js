describe("snapshot", () => {
    function generateGreeting(name) {
        return {
            message: `Hello, ${name}!`,
            timestamp: null,
            version: 2,
        }
    }
    test('generates a greeting', () => {
        expect(generateGreeting('Alice')).toMatchInlineSnapshot(`
          {
            "message": "Hello, Alice!",
            "timestamp": null,
            "version": 2,
          }
        `)
    })

    test('Handling dynamic values', () => {
        const g = generateGreeting('Alice')
        g.timestamp = new Date().toISOString()
        expect(g).toMatchInlineSnapshot({
            timestamp: expect.any(String),
        }, `
          {
            "message": "Hello, Alice!",
            "timestamp": Any<String>,
            "version": 2,
          }
        `)
    })

    test("error inline snapshot",()=>{
        expect(() => parse('')).toThrowErrorMatchingInlineSnapshot(`[ReferenceError: parse is not defined]`)
    })
})