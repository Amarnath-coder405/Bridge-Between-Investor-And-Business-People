/**
 * @jest-environment jsdom
 */

const { logEvent } = require('./utils.mjs');

describe('logEvent function', () => {
  beforeEach(() => {
    global.fetch = jest.fn(() =>
      Promise.resolve({ json: () => Promise.resolve({ status: 'logged' }) })
    );
    console.log = jest.fn();
  });

  it('logs to console and sends log to backend', async () => {
    await logEvent("Test message");

    expect(console.log).toHaveBeenCalledWith(expect.stringContaining("Test message"));
    expect(fetch).toHaveBeenCalledWith(
      'http://localhost:5000/log',
      expect.objectContaining({
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      })
    );
  });
});
