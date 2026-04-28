import { Injectable } from '@angular/core';
import { catchError, Observable, of, take } from 'rxjs';
import { Person, PersonsService } from 'target/generated-sources/openapi';

@Injectable({
  providedIn: 'root'
})
export class PersonSearchService {

  constructor(private personsService: PersonsService) { }
  
  findPersonById(personId: string): Observable<Person | undefined> {
    return this.personsService.getPerson(personId)
      .pipe(
        take(1),
        catchError(error => {
          console.error(error);
          return of(undefined);
        })
      );
  }

}
