type ReadOptions = { useCdn: boolean; signal: AbortSignal };

const connectionCodes = new Set([
  "ENOTFOUND", "EAI_AGAIN", "ETIMEDOUT", "ECONNRESET", "ECONNREFUSED",
  "ENETUNREACH", "EHOSTUNREACH", "UND_ERR_CONNECT_TIMEOUT", "UND_ERR_SOCKET",
]);

function temporaryFailure(error: unknown): string | undefined {
  if (!error || typeof error !== "object") return;
  // Next.js uses thrown signals to switch no-store routes to dynamic rendering.
  if ("digest" in error && error.digest === "DYNAMIC_SERVER_USAGE") return;
  // Node may expose a DNS error directly or wrap it in TypeError.cause.
  const cause = "cause" in error ? error.cause : undefined;
  for (const detail of [cause, error]) {
    if (detail && typeof detail === "object" && "code" in detail &&
        typeof detail.code === "string" && connectionCodes.has(detail.code)) {
      return detail.code;
    }
  }
  if ("isNetworkError" in error && error.isNetworkError === true) return "network error";
  if ("statusCode" in error && typeof error.statusCode === "number" && error.statusCode >= 500) {
    return `HTTP ${error.statusCode}`;
  }
}

// undefined means unavailable. A successful query can legitimately return null or [].
export async function readPublished<T>(
  label: string,
  read: (options: ReadOptions) => Promise<T>,
): Promise<T | undefined> {
  for (const useCdn of [true, false]) {
    const signal = AbortSignal.timeout(4000);
    try {
      return await read({ useCdn, signal });
    } catch (error) {
      const reason = signal.aborted ? "timeout" : temporaryFailure(error);
      if (!reason) throw error;
      console.warn(`[Sanity] ${label}: ${useCdn ? "CDN" : "API"} ${reason}`);
    }
  }
}
