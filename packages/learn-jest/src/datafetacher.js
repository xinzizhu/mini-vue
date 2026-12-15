// services/dataFetcher.js
export const fetchDataWithCallback = (callback) => {
  setTimeout(() => {
    const data = { user: 'John Doe', id: 1 };
    callback(null, data); // 模拟成功回调
    // callback(new Error('Network error')); // 模拟错误回调
  }, 100);
};

export const fetchDataWithPromise = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const success = Math.random() > 0.2; // 80% 成功率
      if (success) {
        resolve({ user: 'Jane Doe', id: 2 });
      } else {
        reject(new Error('Failed to fetch data'));
      }
    }, 100);
  });
};

