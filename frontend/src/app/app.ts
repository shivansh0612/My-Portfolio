import { Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { Contact } from './contact/contact';
import { Reveal } from './motion/reveal';
import { Tilt } from './motion/tilt';
import { BUILDS, EDUCATION, JOBS, MARQUEE, PROFILE, PROJECTS, SKILLS } from './portfolio.data';
import { ProjectArt } from './project-art/project-art';
import { ThemePicker } from './theme-picker/theme-picker';

@Component({
  selector: 'app-root',
  imports: [Contact, ProjectArt, Reveal, ThemePicker, Tilt],
  templateUrl: './app.html',
})
export class App {
  protected readonly profile = PROFILE;
  protected readonly builds = BUILDS;
  protected readonly marquee = MARQUEE;
  protected readonly projects = PROJECTS;
  protected readonly jobs = JOBS;
  protected readonly education = EDUCATION;
  protected readonly skills = SKILLS;
  protected readonly nameLines = PROFILE.name.split(' ').map((word) => [...word]);
  protected readonly links = [
    { id: 'work', label: 'Work' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' },
  ];
  protected readonly active = signal('');
  protected readonly year = new Date().getFullYear();

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      // Marks the menu link of whichever section crosses the middle of the screen.
      const observer = new IntersectionObserver(
        (entries) => {
          for (const { isIntersecting, target } of entries) {
            if (isIntersecting) this.active.set(target.id);
            else if (this.active() === target.id) this.active.set('');
          }
        },
        { rootMargin: '-50% 0px -50% 0px' },
      );
      for (const { id } of this.links) observer.observe(document.getElementById(id)!);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  /** Shifts the hero picture's layers slightly with the pointer. */
  protected follow(event: PointerEvent, stage: HTMLElement): void {
    if (event.pointerType !== 'mouse') return;
    stage.style.setProperty('--mx', (event.clientX / innerWidth - 0.5).toFixed(3));
    stage.style.setProperty('--my', (event.clientY / innerHeight - 0.5).toFixed(3));
  }
}
