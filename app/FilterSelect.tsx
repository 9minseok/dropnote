'use client';

import type { ComponentProps } from 'react';

export default function FilterSelect(props: ComponentProps<'select'>) {
 return <select {...props}
  onPointerDown={event => { event.currentTarget.dataset.pointerFocus = 'true'; }}
  onKeyDown={event => { delete event.currentTarget.dataset.pointerFocus; }}
  onBlur={event => { delete event.currentTarget.dataset.pointerFocus; }}
 />;
}
