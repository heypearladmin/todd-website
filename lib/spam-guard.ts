/**
 * Shared server-side spam checks for public lead forms: an invisible
 * honeypot field and a submission-time trap. Both signals are sent by the
 * client but verified independently here — the server is the gatekeeper,
 * not a client-side flag.
 */

const MIN_SUBMIT_MS = 2000; // reject submissions faster than ~2s (bots)
const MAX_SUBMIT_MS = 6 * 60 * 60 * 1000; // reject submissions older than 6h (stale/replayed)

export function isSpamSubmission(body: { website?: unknown; formLoadedAt?: unknown }): boolean {
  // Honeypot: real users never fill this in.
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return true;
  }

  // Time-trap: the client sends when the form mounted; the server computes
  // elapsed time independently rather than trusting any client-side check.
  const loadedAt = body.formLoadedAt;
  if (typeof loadedAt !== "number" || !Number.isFinite(loadedAt)) {
    return true;
  }
  const elapsed = Date.now() - loadedAt;
  if (elapsed < MIN_SUBMIT_MS || elapsed > MAX_SUBMIT_MS) {
    return true;
  }

  return false;
}
