// utils/callbacks.js
export function processItems(items, callback) {
  items.forEach(item => {
    // 假设对每个 item 做一些处理
    const processedItem = item.toUpperCase();
    callback(processedItem);
  });
}

