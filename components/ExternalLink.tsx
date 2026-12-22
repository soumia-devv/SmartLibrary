
import { Link } from 'expo-router';
import type { ComponentProps } from 'react';

type Props = Omit<ComponentProps<typeof Link>, 'href'> & {
  href: string;
};

export function ExternalLink({ href, ...props }: Props) {
  return (
    <Link
      href={href as any}
      target="_blank"
      {...props}
    />
  );
}
