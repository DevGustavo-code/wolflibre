export function getInitials(name: string | null | undefined): string {
  const words = name?.trim().split(/\s+/u).filter(Boolean) ?? [];
  if (words.length === 0) return '?';
  const first = words[0] ?? '';
  const selected =
    words.length === 1 ? first.slice(0, 2) : `${first[0] ?? ''}${words.at(-1)?.[0] ?? ''}`;
  return selected.toLocaleUpperCase('pt-BR');
}
