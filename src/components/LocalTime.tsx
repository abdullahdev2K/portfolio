'use client';

import * as React from 'react';

const formatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Karachi',
  hour: '2-digit',
  minute: '2-digit',
});

function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, 1000);
  return () => clearInterval(timer);
}

export function LocalTime() {
  // The page is prerendered, so the server has no meaningful time to show.
  const time = React.useSyncExternalStore(
    subscribe,
    () => formatter.format(new Date()),
    () => '--:--',
  );
  return <time>{time}</time>;
}
