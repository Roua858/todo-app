import { Directive, ElementRef, HostListener, inject } from '@angular/core';

// 3e partie : une ombre apparaît quand la souris passe sur la tâche
@Directive({ selector: '[app-todo]' })
export class TodoDirective {
  private el: ElementRef<HTMLElement> = inject(ElementRef);   // l'élément HTML qui porte la directive

  setShadow(shadow: string): void {
    this.el.nativeElement.style.boxShadow = shadow;
  }

  @HostListener('mouseenter') onMouseEnter(): void {
    this.setShadow('5px 5px 10px 2px rgba(0,0,0,.5)');
  }

  @HostListener('mouseleave') onMouseLeave(): void {
    this.setShadow('none');
  }
}
