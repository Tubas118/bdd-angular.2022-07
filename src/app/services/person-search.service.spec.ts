import { TestBed } from '@angular/core/testing';

import { PersonSearchService } from './person-search.service';
import { HttpClientModule } from '@angular/common/http';
import { PersonsService } from 'target/generated-sources/openapi';

describe('PersonSearchService', () => {
  let service: PersonSearchService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        HttpClientModule
      ],
      providers: [
        PersonsService
      ]
    });
    service = TestBed.inject(PersonSearchService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
