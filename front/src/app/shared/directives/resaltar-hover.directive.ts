import { Directive, ElementRef, HostListener, Input, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appResaltarHover]',
  standalone: true,
})
export class ResaltarHoverDirective {
  @Input() appResaltarHover: string = '#f0f9ff'; // color por defecto, se puede personalizar

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  @HostListener('mouseenter') onMouseEnter() {
    this.renderer.setStyle(this.el.nativeElement, 'background-color', this.appResaltarHover);
    this.renderer.setStyle(this.el.nativeElement, 'transition', 'background-color 0.2s ease');
    this.renderer.setStyle(this.el.nativeElement, 'cursor', 'pointer');
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.renderer.removeStyle(this.el.nativeElement, 'background-color');
  }
}