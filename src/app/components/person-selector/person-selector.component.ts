import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Person } from 'target/generated-sources/openapi';

@Component({
  selector: 'app-person-selector',
  templateUrl: './person-selector.component.html',
  styleUrls: ['./person-selector.component.scss']
})
export class PersonSelectorComponent implements OnInit {

  @Input()
  personMatches: Person[] | undefined;

  @Output()
  personSelectedEvent = new EventEmitter<Person>();
  
  constructor() { }

  ngOnInit(): void { }
  
  onMatchPerson(selectedPerson: Person) {
    this.personSelectedEvent.emit(selectedPerson);
  }

}
