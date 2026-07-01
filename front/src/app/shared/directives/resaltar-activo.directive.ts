import { Directive, ElementRef, Input, OnChanges, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appResaltarActivo]',
  standalone: true,
})
export class ResaltarActivoDirective implements OnChanges {
  @Input() appResaltarActivo: boolean = true;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnChanges(): void {
    if (this.appResaltarActivo) {
      this.renderer.setStyle(this.el.nativeElement, 'background-color', '#f0fdf4'); // verde suave
    } else {
      this.renderer.setStyle(this.el.nativeElement, 'background-color', '#fff1f2'); // rojo suave
    }
  }
}