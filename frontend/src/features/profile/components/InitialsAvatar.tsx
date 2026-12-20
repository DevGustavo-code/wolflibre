import { getInitials } from '../utils/initials';

export function InitialsAvatar({ name }: { name: string | null | undefined }) {
  return (
    <span
      className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary text-xl font-bold text-primary-foreground"
      aria-label={`Avatar de ${name || 'usuário'}`}
    >
      {getInitials(name)}
    </span>
  );
}
