import { CalendarDays, MapPin } from 'lucide-react';
import Link from 'next/link';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import type { Event } from '@/content/schemas';
import { getEventStatus, getStatusLabel } from '@/features/events/lib/event-status';
import { formatDateTime, toDateTimeAttribute } from '@/lib/utils/format-date';

export interface EventCardProps {
  event: Event;
  /** Heading level, so the card fits the surrounding outline without skipping. */
  headingLevel?: 'h3' | 'h4';
}

/**
 * Event card.
 *
 * The whole card is clickable via a stretched link on the title — this keeps
 * exactly ONE link in the tab order (a card wrapped in <a> with nested links
 * is a keyboard-navigation trap) while giving a large pointer target.
 *
 * TODO(@gdgpce/events-pod, M4): add the cover image via next/image once real
 * event artwork exists. Intentionally omitted rather than shipping a
 * placeholder image that would hurt LCP for no benefit.
 */
export function EventCard({ event, headingLevel: Heading = 'h3' }: EventCardProps) {
  const status = getEventStatus(event);

  return (
    <Card interactive className="relative flex flex-col">
      <CardHeader>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={status === 'past' ? 'neutral' : 'accent'}>{getStatusLabel(status)}</Badge>
          <Badge variant="outline">{event.venue.mode}</Badge>
        </div>

        <Heading className="text-heading-md text-fg">
          <Link
            href={`/events/${event.slug}`}
            // Stretches the hit area over the whole card without nesting links.
            className="hover:text-accent after:absolute after:inset-0 after:rounded-lg"
          >
            {event.title}
          </Link>
        </Heading>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-4">
        <p className="text-body-sm text-fg-muted">{event.summary}</p>

        {/* A <dl> may contain ONLY <dt>, <dd>, or a <div> wrapping just those.
            Icons previously sat as direct children between <dt> and <dd>,
            which axe flags (definition-list / dlitem) and which breaks the
            term–description association for screen readers. Icons now live
            inside the <dd> they decorate. */}
        <dl className="text-body-sm text-fg-subtle mt-auto flex flex-col gap-2">
          <dt className="sr-only">Date and time</dt>
          <dd className="flex items-center gap-2">
            <CalendarDays className="size-4 shrink-0" aria-hidden="true" />
            <time dateTime={toDateTimeAttribute(event.startsAt)}>
              {formatDateTime(event.startsAt, event.timezone)}
            </time>
          </dd>

          <dt className="sr-only">Venue</dt>
          <dd className="flex items-center gap-2">
            <MapPin className="size-4 shrink-0" aria-hidden="true" />
            {event.venue.name}
          </dd>
        </dl>
      </CardContent>
    </Card>
  );
}
