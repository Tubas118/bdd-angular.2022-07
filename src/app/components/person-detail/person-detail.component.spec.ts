import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { Person, PersonsService } from 'target/generated-sources/openapi';

import { of } from 'rxjs';

import { TestMinModule } from 'src/modules/test-min.modules';
import { PersonDetailSpecFixture } from './fixtures/person-detail-spec.fixture';
import { PersonDetailComponent } from './person-detail.component';
import { PersonSearchService } from 'src/app/services/person-search.service';

describe('PersonDetailComponent', () => {
  let component: PersonDetailComponent;
  let fixture: ComponentFixture<PersonDetailComponent>;
  let personServiceSpy: jasmine.SpyObj<PersonsService>;
  let elements: PersonDetailSpecFixture;

  beforeEach(async () => {
    const spy = jasmine.createSpyObj('PersonService', ['getPerson','fuzzySearchPersons']);
    await TestBed.configureTestingModule({
      declarations: [
        PersonDetailComponent
      ],
      imports: [
        TestMinModule
      ],
      providers: [
        { provide: PersonsService, useValue: spy },
        PersonSearchService
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PersonDetailComponent);
    elements = new PersonDetailSpecFixture(fixture);
    personServiceSpy = TestBed.inject(PersonsService) as jasmine.SpyObj<PersonsService>;
    component = fixture.componentInstance;
  });

  it('AC-1.1: should display person details on rest get call after submitting personId', fakeAsync(() => {
    // Given
    expect(component).toBeTruthy();
    const mockPerson: Person = {
      id: 'mock-id',
      firstname: 'mock-first',
      lastname: 'mock-last'
    };
    personServiceSpy.getPerson.and.returnValue(of(mockPerson) as any);

    // // And
    // personServiceSpy.fuzzySearchPersons.and.returnValue(of(mockPerson));

    // When
    component.fg.controls['searchCriteria'].setValue(mockPerson.id);
    fixture.detectChanges();
    tick();

    component.onSubmit();
    fixture.detectChanges();
    tick();

    // Then
    expect(component.person).toBeTruthy();
    expect(component.person?.firstname).toEqual(mockPerson.firstname);
    expect(component.person?.lastname).toEqual(mockPerson.lastname);

    // -- and
    expect(elements.personDetailsPanel.nativeElement).toBeTruthy();
    expect(elements.firstname.nativeElement.textContent?.trim()).toEqual(component?.person?.firstname);
    expect(elements.lastname.nativeElement.textContent?.trim()).toEqual(component?.person?.lastname);
    expect(elements.personNotFoundMessage.nativeElement).toBeFalsy();
  }));

  [undefined, null].forEach((mockPerson) => {

    it(`AC-1.2: should display not found message when person: ${mockPerson}`, fakeAsync(() => {
      // Given
      personServiceSpy.getPerson.and.returnValue(of(mockPerson) as any);
      fixture.detectChanges();
      tick();

      // When
      component.fg.controls['searchCriteria'].setValue('some-id');
      fixture.detectChanges();
      tick();

      component.onSubmit();
      fixture.detectChanges();
      tick();

      // Then
      expect(elements.personDetailsPanel.nativeElement).toBeFalsy();
      expect(elements.firstname.nativeElement).toBeFalsy();
      expect(elements.lastname.nativeElement).toBeFalsy();
      expect(elements.personNotFoundMessage.nativeElement).toBeTruthy();
    }));
  });
});
