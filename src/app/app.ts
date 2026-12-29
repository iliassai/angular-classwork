import { Component, signal } from '@angular/core';
import { Ctalogue } from './ctalogue/ctalogue';
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { Aside } from './aside/aside';
import { UserForm } from './user-form/user-form';
import { PersonList } from './person-list/person-list';

class BasePage {}

class StoreLayout extends BasePage {}

@Component({
  imports: [Header, Footer, Aside, Ctalogue, UserForm, PersonList],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App extends StoreLayout {
  name = signal('');
}
