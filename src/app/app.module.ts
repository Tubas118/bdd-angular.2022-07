import { HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { PersonDetailComponent } from './components/person-detail/person-detail.component';
import { BASE_PATH } from 'target/generated-sources/openapi';
import { environment } from 'src/environments/environment';
import { PersonSelectorComponent } from './components/person-selector/person-selector.component';

@NgModule({
  declarations: [
    AppComponent,
    PersonDetailComponent,
    PersonSelectorComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    HttpClientModule,
    ReactiveFormsModule
  ],
  providers: [
    { provide: BASE_PATH, useValue: environment?.apiBasePath }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }

