import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { provideHttpClient, withInterceptorsFromDi, withXhr } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { ProfileComponent } from './profile/profile.component';
import { SharedModule } from './shared/shared.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FooterComponent } from './footer/footer.component';
import { TerminalComponent } from './terminal/terminal.component';

@NgModule({ declarations: [
        AppComponent,
        ProfileComponent,
        FooterComponent,
        TerminalComponent
    ],
    bootstrap: [AppComponent], imports: [BrowserModule,
        FormsModule,
        SharedModule,
        BrowserAnimationsModule], providers: [provideHttpClient(withXhr(), withInterceptorsFromDi())] })
export class AppModule { }
