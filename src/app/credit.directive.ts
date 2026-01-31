import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appCredit]'
})
export class CreditDirective {

  constructor(private _element: ElementRef,
    private _renderer: Renderer2
  ) { }

  @HostListener('keyup',['$event'])
  onSearch(eve:Event){
    let input=eve.target as HTMLInputElement
    let val=input.value.replace(/\s+/g,'')
    if (val.length>16) {
      val=val.substring(0,16)
    }
    console.log(val);
  }

}
