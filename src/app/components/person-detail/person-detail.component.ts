import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { PersonSearchService } from 'src/app/services/person-search.service';
import { Person } from 'target/generated-sources/openapi';

@Component({
  selector: 'app-person-detail',
  templateUrl: './person-detail.component.html',
  styleUrls: ['./person-detail.component.scss']
})
export class PersonDetailComponent implements OnInit {

  fg: FormGroup;

  criteriaSubmitted!: string;

  responseReceived!: boolean;

  person: Person | undefined;

  personMatches: Person[] | undefined;

  constructor(private personsService: PersonSearchService,
              formBuilder: FormBuilder) {

    this.fg = formBuilder.group({
      searchCriteria: ''
    });
  }

  ngOnInit(): void {
    this.person = undefined;
    this.responseReceived = false;
  }

  get multiplePersonMatchesExist(): boolean {
    return this.personMatches?.length > 1;
  }

  onSubmit(): void {
    this.criteriaSubmitted = this.fg.controls['searchCriteria'].value;
    if (this.criteriaSubmitted?.length > 0) {
      this.responseReceived = false;
    }
    this.personsService.findPersonByCriteria(this.criteriaSubmitted)
      .subscribe({
        next: (data) => {
          console.log(`Results from submitting "${this.criteriaSubmitted}": "${JSON.stringify(data)}`);
          this.processSearchResults(data);
        },
        error: (err) => {
          console.error("Bad times!", err);
          this.resetPersonValues(true);
        }
      });
  }

  onPersonSelected(selectedPerson: Person) {
    this.person = selectedPerson;
  }


  private resetPersonValues(responseReceived: boolean): void {
    this.responseReceived = responseReceived;
    this.person = undefined;
    this.personMatches = undefined;
  }

  private processSearchResults(data: (Person | null)[] | null | undefined): void {
    const numElements = data?.length;
    this.resetPersonValues(true);

    if (numElements === 1) {
      this.person = data[0];
    }
    else if (numElements > 1) {
      this.personMatches = data;
    }
  }

}
