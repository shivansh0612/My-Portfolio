import { Directive, ElementRef, inject } from '@angular/core';

/** Tilts a card towards the mouse and moves its spotlight. Styles are in styles.css. */
@Directive({
  selector: '[appTilt]',
  host: { class: 'tilt', '(pointermove)': 'move($event)', '(pointerleave)': 'reset()' },
})
export class Tilt {
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  protected move(event: PointerEvent): void {
    if (event.pointerType !== 'mouse') return;
    const box = this.element.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    this.set({ '--rx': `${(0.5 - y) * 5}deg`, '--ry': `${(x - 0.5) * 5}deg`, '--sx': `${x * 100}%`, '--sy': `${y * 100}%` });
  }

  protected reset(): void {
    this.set({ '--rx': '0deg', '--ry': '0deg' });
  }

  private set(values: Record<string, string>): void {
    for (const [name, value] of Object.entries(values)) this.element.style.setProperty(name, value);
  }
}
