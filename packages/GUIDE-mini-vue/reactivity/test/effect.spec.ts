import { reactive } from '../src/reactive'
import { effect, stop } from '../src/effect'
describe("effect", () => {
    it("happy path", () => {
        const user = reactive({
            age: 10,
        });

        let nextAge;
        effect(() => {
            nextAge = user.age + 1;
        });

        expect(nextAge).toBe(11);
        // update
        user.age++;
        expect(nextAge).toBe(12);
    });

    //runner的作用是，手动触发fn的执行
    it("should return runner when call effect", () => {
        // 1. effect(fn) → function (runner) → fn → return
        let foo = 10;
        const runner = effect(() => {
            foo++;
            return "foo";
        });

        expect(foo).toBe(11);
        const r = runner();
        expect(foo).toBe(12);
        expect(r).toBe("foo");
    });

    // scheduler的作用是，在依赖变化时，不再执行fn，而是执行scheduler
    it("scheduler", () => {
        let dummy;
        let run: any;
        const scheduler = vi.fn(() => {
            run = runner;
        });
        const obj = reactive({ foo: 1 });
        const runner = effect(
            () => {
                dummy = obj.foo;
            },
            { scheduler }
        );

        expect(scheduler).not.toHaveBeenCalled();
        expect(dummy).toBe(1);
        // should be called on first trigger
        obj.foo++;
        expect(scheduler).toHaveBeenCalledTimes(1);
        // should not run yet
        expect(dummy).toBe(1);
        // manually run
        run();
        // should have run
        expect(dummy).toBe(2);
    });

    // stop的作用是，将effect设置为inactive状态，后续依赖变化时，不会执行fn
    it("stop", () => {
        let dummy;
        const obj = reactive({ prop: 1 });
        const runner = effect(() => {
            dummy = obj.prop;
        });
        obj.prop = 2;
        expect(dummy).toBe(2);
        stop(runner);
        // obj.prop = 3;
        ++obj.prop
        expect(dummy).toBe(2);

        // stopped effect should still be manually callable
        runner();
        expect(dummy).toBe(3);
        obj.prop = 4;
        expect(dummy).not.toBe(4);
        expect(dummy).toBe(3);
    });

    // onStop的作用是，在effect被stop时，调用onStop函数
    it("onStop", () => {
        const obj = reactive({
            foo: 1,
        });
        const onStop = vi.fn();
        let dummy;
        const runner = effect(
            () => {
                dummy = obj.foo;
            },
            {
                onStop,
            }
        );

        stop(runner);
        expect(onStop).toHaveBeenCalledTimes(1);
    });

});