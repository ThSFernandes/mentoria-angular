import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MenuComponent } from './components/menu/menu.component';
import { AngularLogoComponent } from './components/angular-logo/angular-logo.component';
import { PostComponent } from './components/post/post.component';
import { FooterComponent } from './components/footer/footer.component';
import { PostDetailComponent } from './components/post-detail/post-detail.component';
import { HomeComponent } from './components/home/home.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { NovoPostComponent } from './components/novo-post/novo-post.component';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { NoticiasComponent } from './components/noticias/noticias.component';
import { HasRoleDirective } from './directives/has-role.directive';
import { FiltroPostsComponent } from './components/filtro-posts/filtro-posts.component';
import { ContadorPaiComponent } from './components/contador-pai/contador-pai.component';
import { ContadorFilhoComponent } from './components/contador-filho/contador-filho.component';
import { MensagemEmissorComponent } from './components/mensagem-emissor/mensagem-emissor.component';
import { MensagemReceptorComponent } from './components/mensagem-receptor/mensagem-receptor.component';
import { ExemplosComunicacaoComponent } from './components/exemplos-comunicacao/exemplos-comunicacao.component';
import { NotificacaoPostComponent } from './components/notificacao-post/notificacao-post.component';
import { PostEstatisticasComponent } from './components/post-estatisticas/post-estatisticas.component';
import { EditarPostComponent } from './components/editar-post/editar-post.component';
import { ProfileComponent } from './components/profile/profile.component';
import { DateFormatPipe } from './components/pipes/date-format.pipe';
import { CpfFormatPipe } from './components/pipes/cpf-format.pipe';
import { CpfFormatDirective } from './directives/cpf-format.directive';
import { DateFormatDirective } from './directives/date-format.directive';



@NgModule({
  declarations: [
    AppComponent,
    MenuComponent,
    AngularLogoComponent,
    PostComponent,
    FooterComponent,
    PostDetailComponent,
    HomeComponent,
    NovoPostComponent,
    LoginComponent,
    RegisterComponent,
    NoticiasComponent,
    HasRoleDirective,
    FiltroPostsComponent,
    ContadorPaiComponent,
    ContadorFilhoComponent,
    MensagemEmissorComponent,
    MensagemReceptorComponent,
    ExemplosComunicacaoComponent,
    NotificacaoPostComponent,
    PostEstatisticasComponent,
    EditarPostComponent,
    ProfileComponent,
    DateFormatPipe,
    CpfFormatPipe,
    CpfFormatDirective,
    DateFormatDirective
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
