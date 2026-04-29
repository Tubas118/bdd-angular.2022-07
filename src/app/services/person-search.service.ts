import { HttpStatusCode } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, forkJoin, map, Observable, of, take } from 'rxjs';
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

  findPersonByCriteria(criteria: string): Observable<Array<Person | null> | null | undefined> {
    return this.personsService.fuzzySearchPersons(criteria, 'response')
    .pipe(
      map(data => {
        return (HttpStatusCode.Ok === data?.status)
          ? data?.body
          : undefined;
      })
    )
  }

}
