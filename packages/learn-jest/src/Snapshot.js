// utils/formatter.js
function createComplexObject(name, version, features) {
  return {
    packageName: name,
    versionDetails: {
      major: parseInt(version.split('.')[0], 10),
      minor: parseInt(version.split('.')[1], 10),
      patch: parseInt(version.split('.')[2], 10),
      full: version,
    },
    featureList: features.sort(),
    createdAt: new Date('2025-01-15T10:00:00.000Z'), // 固定日期以保证快照一致性
    metadata: {
      stable: version.includes('beta') === false,
      tags: ['utility', 'formatter']
    }
  };
}

export { createComplexObject };
