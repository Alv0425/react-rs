import { isApiErrorResponse } from '../types/type-guards';

const DEFAULT_RETRY_AFTER_SEC = 5;

export async function getErrorResponse(response: Response): Promise<string> {
  let errorMessage = `Error: ${response.status}`;
  try {
    const errorBody: unknown = await response.json();
    if (isApiErrorResponse(errorBody) && errorBody.error) {
      errorMessage = errorBody.error;
    }
  } catch {}

  return errorMessage;
}
export const isAbortError = (error: unknown): boolean =>
  error instanceof Error && (error.name === 'AbortError' || error.message.includes('aborted'));

export function parseRetryAfter(response: Response): number {
  const retryHeader = response.headers.get('Retry-After');
  const parsed = retryHeader ? Math.trunc(Number(retryHeader)) : NaN;
  return Number.isFinite(parsed) && parsed > 0 ? parsed : DEFAULT_RETRY_AFTER_SEC;
}
