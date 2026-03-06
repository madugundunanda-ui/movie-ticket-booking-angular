import { Directive, ElementRef, Input, OnChanges, Renderer2 } from '@angular/core';

// Highlights sold-out shows
@Directive({
  selector: '[appSoldOut]',
  standalone: true
})
export class SoldOutDirective implements OnChanges {
  @Input() appSoldOut: boolean = false;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnChanges(): void {
    if (this.appSoldOut) {
      this.renderer.addClass(this.el.nativeElement, 'sold-out');
      this.renderer.setStyle(this.el.nativeElement, 'opacity', '0.5');
      this.renderer.setStyle(this.el.nativeElement, 'cursor', 'not-allowed');
    } else {
      this.renderer.removeClass(this.el.nativeElement, 'sold-out');
      this.renderer.removeStyle(this.el.nativeElement, 'opacity');
      this.renderer.removeStyle(this.el.nativeElement, 'cursor');
    }
  }
}

// Highlights premium theatres
@Directive({
  selector: '[appPremium]',
  standalone: true
})
export class PremiumDirective implements OnChanges {
  @Input() appPremium: boolean = false;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnChanges(): void {
    if (this.appPremium) {
      this.renderer.addClass(this.el.nativeElement, 'premium-badge');
    } else {
      this.renderer.removeClass(this.el.nativeElement, 'premium-badge');
    }
  }
}

// Highlight seats on hover
@Directive({
  selector: '[appSeatHighlight]',
  standalone: true,
  host: {
    '(mouseenter)': 'onMouseEnter()',
    '(mouseleave)': 'onMouseLeave()'
  }
})
export class SeatHighlightDirective {
  @Input() seatStatus: string = 'available';

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  onMouseEnter(): void {
    if (this.seatStatus === 'available') {
      this.renderer.addClass(this.el.nativeElement, 'seat-hover');
    }
  }

  onMouseLeave(): void {
    this.renderer.removeClass(this.el.nativeElement, 'seat-hover');
  }
}
