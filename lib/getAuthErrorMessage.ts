import { isAxiosError } from 'axios';

export function getAuthErrorMessage(
  error: unknown,
  messages: Record<number, string>,
  fallback: string
): string {
  if (isAxiosError(error) && error.response) {
    return messages[error.response.status] ?? fallback;
  }
  return fallback;
}
