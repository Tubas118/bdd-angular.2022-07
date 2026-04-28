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

  onSubmit(): void {
    this.criteriaSubmitted = this.fg.controls['searchCriteria'].value;
    this.personsService.findPersonById(this.criteriaSubmitted)
      .subscribe(data => {
        this.responseReceived = true;
        this.person = (data)
          ? { ...data, id: this.criteriaSubmitted }
          : undefined;
      });
  }

}
