// Mock for CSS modules: returns the class name (key) for any property access.
// Use in Jest moduleNameMapper for .css / .module.css so tests don't need identity-obj-proxy.
module.exports = new Proxy(
  {},
  {
    get(_, key) {
      return key;
    },
  },
);
