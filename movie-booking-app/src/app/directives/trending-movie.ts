
import {
  Directive,
  ElementRef,
  Input,
  OnChanges,
  Renderer2
} from '@angular/core';

@Directive({
  selector: '[appTrendingMovie]',
  standalone: true
})
export class TrendingMovie implements OnChanges {

  @Input() appTrendingMovie: number = 0;

  constructor(
    private element: ElementRef,
    private renderer: Renderer2
  ) {}

  ngOnChanges(): void {

    if (this.appTrendingMovie >= 8.5) {

      this.renderer.setStyle(
        this.element.nativeElement,
        'border',
        '3px solid gold'
      );

      this.renderer.setStyle(
        this.element.nativeElement,
        'box-shadow',
        '0 0 12px rgba(255, 193, 7, 0.4)'
      );

    } else {

      this.renderer.removeStyle(
        this.element.nativeElement,
        'border'
      );

      this.renderer.removeStyle(
        this.element.nativeElement,
        'box-shadow'
      );

    }
  }
}
