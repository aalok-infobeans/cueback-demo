const consoleWarn = jest.spyOn(console, 'warn').mockImplementation(() => {});
const consoleLog = jest.spyOn(console, 'log').mockImplementation(() => {});
const consoleDebug = jest.spyOn(console, 'debug').mockImplementation(() => {});
const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});

Object.defineProperty(global, 'console', {
  value: {
    warn: consoleWarn,
    log: consoleLog,
    debug: consoleDebug,
    error: consoleError,
  },
});
