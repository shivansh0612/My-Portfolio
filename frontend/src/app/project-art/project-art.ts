import { Component, input } from '@angular/core';
import { Project } from '../portfolio.data';

/** Animated illustrations of what each project does; not screenshots. */
@Component({
  selector: 'app-project-art',
  templateUrl: './project-art.html',
  styleUrl: './project-art.css',
  host: { 'aria-hidden': 'true' },
})
export class ProjectArt {
  readonly kind = input.required<Project['art']>();

  protected readonly roles = [
    { label: 'Commissioner', x: 96, y: 62 },
    { label: 'Principal Secretary', x: 372, y: 52 },
    { label: 'Police station', x: 392, y: 178 },
    { label: 'Trainer', x: 268, y: 286 },
    { label: 'Gym', x: 78, y: 236 },
  ];
  protected readonly bars = [
    [34, 'work'], [8, 'break'], [26, 'work'], [10, 'idle'], [22, 'work'],
  ] as const;
  protected readonly people = [82, 64, 73];
  protected readonly voters = [68, 52, 74, 60];
}
