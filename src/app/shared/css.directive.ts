import { Directive, ElementRef, Input, OnInit, Renderer2 } from "@angular/core";



@Directive({
    selector: '[css]'
})

export class cssDirective implements OnInit{

    @Input()getclass:string='alert-info'

    constructor(private _element: ElementRef,
        private _ele:Renderer2
    ) { }

    ngOnInit(): void {
        // this._element.nativeElement.style.color='red'
        this._element.nativeElement.classList.add('alert')
        this._element.nativeElement.classList.add(this.getclass)
        this._ele.setStyle(this._element.nativeElement,'color','black')
        
        
    }
}