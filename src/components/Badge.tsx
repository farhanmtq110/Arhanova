interface BadgeProps {
  text: string;
  variant: 'new' | 'discount' | 'out-of-stock' | 'category';
}

export function Badge({ text, variant }: BadgeProps) {
  return <span className={`badge badge-${variant}`}>{text}</span>;
}