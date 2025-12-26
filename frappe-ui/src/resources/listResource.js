// Minimal stub for frappe-ui `listResource` used by CRM sockets in overrides app.
// This disables realtime list logic, but keeps the build working.
// If you need full behaviour, copy the real implementation from the
// frappe-ui package used by CRM into this file later.

export function listResource(options = {}) {
  return {
    options,
    // very small fake API so callers don't explode
    connect() {},
    disconnect() {},
    subscribe() {},
    unsubscribe() {},
  }
}

export default listResource;
