import { vi } from 'vitest'

test('timer', () => {
  vi.useFakeTimers() // 开启假计时器
  const cb = vi.fn()
  setTimeout(cb, 1000)
  vi.runAllTimers() // 一次性跑完所有定时器，不用真等1s
  expect(cb).toHaveBeenCalled()
  vi.useRealTimers() // 恢复真实定时器
})
