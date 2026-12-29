import { Component } from '@angular/core';
import { Person } from '../person/person';

@Component({
  imports: [Person],
  selector: 'app-person-list',
  styleUrl: './person-list.css',
  templateUrl: './person-list.html',
})

export class PersonList {
  persons = [
    { name: 'Driss', email: 'driss@mail.com', age: 23 },
    { name: 'Iliass', email: 'iliass@mail.com', age: 24 },
    { name: 'Saad', email: 'saad@mail.com', age: 22 },
  ];
}
