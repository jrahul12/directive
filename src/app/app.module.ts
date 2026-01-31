import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { cssDirective } from './shared/css.directive';
import { FirstComponent } from './shared/component/first/first.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SecondComponent } from './shared/component/second/second.component';
import { AdvancCssDirective } from './advanc-css.directive';
import { CreditDirective } from './credit.directive';
import { LowerCaseDirective } from './lower-case.directive';
import { LowerComponent } from './shared/component/lower/lower.component';
import { CreditComponent } from './shared/component/credit/credit.component';
import { NavbarComponent } from './shared/component/navbar/navbar.component';
import { NavbarDirective } from './navbar.directive';
import { AppRoutingModule } from './app-routing.module';

@NgModule({
  declarations: [
    AppComponent,
    cssDirective,
    FirstComponent,
    SecondComponent,
    AdvancCssDirective,
    CreditDirective,
    LowerCaseDirective,
    LowerComponent,
    CreditComponent,
    NavbarComponent,
    NavbarDirective
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    ReactiveFormsModule,
    FormsModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
