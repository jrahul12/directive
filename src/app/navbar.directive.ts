import { Directive, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appNavbar]'
})
export class NavbarDirective {

  private isOpen = false;

  constructor(private renderer: Renderer2) { }

  @HostListener('click')
  toggleNavbar() {
    const navbar = document.getElementById('navbarSupportedContent');

    if (!navbar) return;

    this.isOpen = !this.isOpen;

    if (this.isOpen) {
      this.renderer.addClass(navbar, 'show');
    } else {
      this.renderer.removeClass(navbar, 'show');
    }
  }
}
