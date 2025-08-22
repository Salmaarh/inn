import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http'; 
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

// Components
import { AuthComponent } from './auth/auth.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { UserinterfaceComponent } from './userinterface/userinterface.component';
import { WebservicesComponent } from './webservice/webservice.component';
import { HistoriqueComponent } from './historique/historique.component';
import { RapportsComponent } from './rapports/rapports.component';
import { LogsComponent } from './logs/logs.component';
import { ProfileComponent } from './profile/profile.component';
import { NavbarComponent } from './navbar/navbar.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { TsComponent } from './ts/ts.component';
import { EspaceMessagerieComponent } from './espace-messagerie/espace-messagerie.component';
import { ScriptsComponent } from './scripts/scripts.component';
import { ListTeamComponent } from './list-team/list-team.component';
import { FileComponent } from './file/file.component';
import { TestExecutionComponent } from './test-execution/test-execution.component';
import { ScenariosComponent } from './scenarios/scenario.component';

@NgModule({
  declarations: [
    AppComponent,
    AuthComponent,
    DashboardComponent,
    UserinterfaceComponent,
    WebservicesComponent,
    HistoriqueComponent,
    RapportsComponent,
    LogsComponent,
    ProfileComponent,
    NavbarComponent,
    ScenariosComponent,
    SidebarComponent,
    TsComponent,
    EspaceMessagerieComponent,
    ScriptsComponent,
    TestExecutionComponent,
    ListTeamComponent,
    FileComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    NgbModule,
    HttpClientModule
  ],
  providers: [], // pas besoin de provideClientHydration ni provideHttpClient ici
  bootstrap: [AppComponent]
})
export class AppModule { }
