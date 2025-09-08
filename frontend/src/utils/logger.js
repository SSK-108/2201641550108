
const logStore = [];

export function logEvent(eventType, details) {
  const logEntry = {
    timestamp: new Date().toISOString(),
    eventType,
    details,
  };
  logStore.push(logEntry);
}

export function getLogs() {
  return logStore;
}