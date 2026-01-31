import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appLowerCase]'
})
export class LowerCaseDirective {

  constructor(private _element: ElementRef,
    private _renderer: Renderer2
  ) { }

  // @HostListener('keyup')
  // value() {
  //   let val: string = (this._renderer.selectRootElement(this._element.nativeElement).value as string).toLowerCase()
  //   console.log(val);
  //   this._renderer.selectRootElement(this._element.nativeElement).value = val
  // }

  @HostListener('keyup', ['$event'])
  onSearch(eve: Event) {
    let val: string = (eve.target as HTMLInputElement).value.toLowerCase()
    console.log(val);
    (eve.target as HTMLInputElement).value = val
  }

  
}
