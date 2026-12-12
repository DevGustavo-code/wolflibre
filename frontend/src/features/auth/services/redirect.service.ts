const RETURN_TO_KEY = 'wolflibre.auth.returnTo';

export function sanitizeReturnPath(candidate: string | null | undefined): string {
  if (
    !candidate ||
    !candidate.startsWith('/') ||
    candidate.startsWith('//') ||
    candidate.includes('\\')
  ) {
    return '/profile';
  }

  try {
    const origin = 'https://wolflibre.invalid';
    const resolved = new URL(candidate, origin);
    return resolved.origin === origin
      ? `${resolved.pathname}${resolved.search}${resolved.hash}`
      : '/profile';
  } catch {
    return '/profile';
  }
}

export function saveReturnPath(candidate: string | null | undefined): void {
  sessionStorage.setItem(RETURN_TO_KEY, sanitizeReturnPath(candidate));
}

export function consumeReturnPath(): string {
  const returnPath = sanitizeReturnPath(sessionStorage.getItem(RETURN_TO_KEY));
  sessionStorage.removeItem(RETURN_TO_KEY);
  return returnPath;
}
