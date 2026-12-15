// utils/scheduler.js
function runAfterDelay(callback, delay) {
  setTimeout(callback, delay);
}

function runRepeatedly(callback, interval) {
  const intervalId = setInterval(callback, interval);
  return () => clearInterval(intervalId); // 返回一个取消函数
}

export { runAfterDelay, runRepeatedly };
