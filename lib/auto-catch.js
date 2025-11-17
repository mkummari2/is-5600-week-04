module.exports = function autoCatch(handlers) {
  const wrapped = {};
  Object.keys(handlers).forEach(key => {
    const fn = handlers[key];
    wrapped[key] = function (...args) {
      const maybe = fn(...args);
      if (maybe && maybe.catch) {
        maybe.catch(err => {
          const next = args[2];
          if (typeof next === 'function') return next(err);
          console.error('Unhandled promise rejection', err);
        });
      }
    };
  });
  return wrapped;
};
