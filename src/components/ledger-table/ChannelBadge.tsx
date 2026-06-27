interface ChannelBadgeProps {
  channel: string;
  variant: 'mobile' | 'desktop';
}

export function ChannelBadge({ channel, variant }: ChannelBadgeProps) {
  if (channel) {
    return (
      <span className="inline-block rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-800 dark:bg-blue-900 dark:text-blue-200">
        {channel}
      </span>
    );
  }

  const className = variant === 'desktop'
    ? 'inline-block rounded-full bg-amber-200 px-2 py-0.5 text-xs font-semibold text-amber-900 dark:bg-amber-900 dark:text-amber-200'
    : 'inline-block rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800 dark:bg-amber-950 dark:text-amber-200';

  return <span className={className}>未安排</span>;
}
