import {
  trigger,
  state,
  style,
  transition,
  animate,
  query,
  stagger,
  group,
} from '@angular/animations';

export const searchExpandAnimation = trigger('searchExpand', [
  state(
    'collapsed',
    style({
      width: '48px',
      backgroundColor: 'transparent',
    })
  ),
  state(
    'expanded',
    style({
      width: '100%',
      backgroundColor: 'var(--color-white)',
    })
  ),
  transition('collapsed => expanded', [
    animate('350ms ease-out'),
  ]),
  transition('expanded => collapsed', [
    animate('250ms ease-in'),
  ]),
]);

export const filterPanelAnimation = trigger('filterPanel', [
  state(
    'hidden',
    style({
      height: '0',
      opacity: 0,
      transform: 'translateY(-10px)',
      overflow: 'hidden',
    })
  ),
  state(
    'visible',
    style({
      height: '*',
      opacity: 1,
      transform: 'translateY(0)',
      overflow: 'visible',
    })
  ),
  transition('hidden => visible', [
    animate('300ms 100ms ease-out'), // 100ms delay after search expansion
  ]),
  transition('visible => hidden', [
    animate('200ms ease-in'),
  ]),
]);

export const menuSlideAnimation = trigger('menuSlide', [
  state(
    'visible',
    style({
      transform: 'translateX(0)',
      opacity: 1,
    })
  ),
  state(
    'hidden',
    style({
      transform: 'translateX(-100%)',
      opacity: 0,
    })
  ),
  transition('visible => hidden', [
    animate('350ms ease-out'),
  ]),
  transition('hidden => visible', [
    animate('350ms ease-out'),
  ]),
]);

export const fadeInAnimation = trigger('fadeIn', [
  transition(':enter', [
    style({ opacity: 0 }),
    animate('200ms ease-out', style({ opacity: 1 })),
  ]),
  transition(':leave', [
    animate('150ms ease-in', style({ opacity: 0 })),
  ]),
]);

export const buttonAppearAnimation = trigger('buttonAppear', [
  state(
    'hidden',
    style({
      opacity: 0,
      transform: 'scale(0.8)',
    })
  ),
  state(
    'visible',
    style({
      opacity: 1,
      transform: 'scale(1)',
    })
  ),
  transition('hidden => visible', [
    animate('250ms 200ms ease-out'), // Delay to appear after input expands
  ]),
  transition('visible => hidden', [
    animate('150ms ease-in'),
  ]),
]);
