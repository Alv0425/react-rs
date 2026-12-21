import { isApiErrorResponse } from '../types/type-guards';

const DEFAULT_RETRY_AFTER_SEC = 5;

/**
 * Extracts error message from response object
 *
 * @param response - {@link Response} to inspect
 * @returns A promise that resolves to the error message string
 *
 */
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

/**
 * Parses the HTTP Retry-After response header and returns the delay in seconds
 *
 * @param response - {@link Response}
 * @returns The parsed delay in seconds (positive integer) or `DEFAULT_RETRY_AFTER_SEC` if missing or invalid
 *
 */
export function parseRetryAfter(response: Response): number {
  const retryHeader = response.headers.get('Retry-After');
  const parsed = retryHeader ? Math.trunc(Number(retryHeader)) : NaN;
  return Number.isFinite(parsed) && parsed > 0 ? parsed : DEFAULT_RETRY_AFTER_SEC;
}
