import { DOCUMENT } from '@angular/common';
import { Component, inject, signal } from '@angular/core';

@Component({
  selector: 'app-theme-picker',
  template: `
    <div role="group" aria-label="Colour theme">
      @for (theme of themes; track theme.id) {
        <button type="button" [attr.aria-label]="theme.label" [title]="theme.label"
          [attr.aria-pressed]="current() === theme.id" (click)="choose(theme.id, $event)">
          <span [style.background]="'linear-gradient(135deg, ' + theme.a + ' 50%, ' + theme.b + ' 50%)'"></span>
        </button>
      }
    </div>
  `,
  styles: `
    div { display: flex; }
    button { width: 34px; height: 44px; padding: 0; border: 0; background: none; display: grid; place-items: center; cursor: pointer; }
    span { width: 20px; height: 20px; border-radius: 50%; border: 2px solid var(--bg); outline: 2px solid transparent; transition: transform .2s, outline-color .2s; }
    button:hover span { transform: scale(1.15); }
    [aria-pressed='true'] span { outline-color: var(--ink); }
  `,
})
export class ThemePicker {
  private readonly root = inject(DOCUMENT).documentElement;

  /** Colours for each id are defined in styles.css. */
  protected readonly themes = [
    { id: 'ocean', label: 'Ocean', a: '#6db1ff', b: '#ff7a59' },
    { id: 'sunset', label: 'Sunset', a: '#ff8a5c', b: '#ffd166' },
    { id: 'mint', label: 'Mint', a: '#3fe0b0', b: '#ffe066' },
    { id: 'light', label: 'Light', a: '#1f5fe0', b: '#ffffff' },
  ];
  protected readonly current = signal(this.root.dataset['theme'] ?? 'ocean');

  protected choose(id: string, event: MouseEvent): void {
    if (id === this.current()) return;
    this.apply(id, event.currentTarget as HTMLElement);
    this.current.set(id);
    try {
      localStorage.setItem('theme', id);
    } catch {
      // Storage can be blocked; the theme still applies to this visit.
    }
  }

  /** The new theme spreads out in a circle from the button, where the browser supports it. */
  private apply(id: string, button: HTMLElement): void {
    const update = () => void (this.root.dataset['theme'] = id);
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return update();

    const box = button.getBoundingClientRect();
    this.root.style.setProperty('--from-x', `${box.left + box.width / 2}px`);
    this.root.style.setProperty('--from-y', `${box.top + box.height / 2}px`);
    document.startViewTransition(update);
  }
}
