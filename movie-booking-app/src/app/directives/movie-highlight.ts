
import {
  Directive,
  ElementRef,
  HostListener
} from '@angular/core';

@Directive({
  selector: '[appMovieHighlight]',
  standalone: true
})
export class MovieHighlight {

  private originalBackground: string;

  constructor(private element: ElementRef) {

    this.originalBackground =
      this.element.nativeElement.style.backgroundColor;

  }

  @HostListener('mouseenter')
  onMouseEnter(): void {

    this.element.nativeElement.style.backgroundColor =
      '#fff3cd';

  }

  @HostListener('mouseleave')
  onMouseLeave(): void {

    this.element.nativeElement.style.backgroundColor =
      this.originalBackground;

  }
}
