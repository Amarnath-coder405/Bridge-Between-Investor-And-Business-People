// utils.mjs

export function logEvent(message) {
  const timestamp = new Date().toISOString();
  const event = `[${timestamp}] ${message}`;
  console.log(event);

  fetch('http://localhost:5000/log', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ event }),
  }).catch(err => console.error("Logging failed:", err));
}
