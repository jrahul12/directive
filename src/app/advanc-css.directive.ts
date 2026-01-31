import { Directive, ElementRef, HostBinding, HostListener, Input, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appAdvancCss]'
})
export class AdvancCssDirective implements OnInit {

  @Input() defaultColor: string = 'pink'
  @Input() hoverColor: string='orange'
  @HostBinding('style.backgroundColor')
  bgColor:string=this.defaultColor
    constructor(private _element: ElementRef,
      private _renderer: Renderer2
    ) { }

  ngOnInit(): void {
    // this._renderer.setStyle(this._element.nativeElement,"color",'black')
    // this._renderer.setStyle(this._element.nativeElement,'backgroundColor','orange')
    this._renderer.addClass(this._element.nativeElement, 'alert')
    // this._renderer.addClass(this._element.nativeElement,'alert-danger')
  }

  @HostListener('mouseover')
  onHover() {
    this.bgColor=this.hoverColor  
    // this._renderer.setStyle(this._element.nativeElement, 'backgroundColor', this.defaultColor)
  }
  @HostListener('mouseleave')
  onOut() {
    this.bgColor=this.defaultColor
    // this._renderer.setStyle(this._element.nativeElement, 'backgroundColor', 'transparent')
  }

}
