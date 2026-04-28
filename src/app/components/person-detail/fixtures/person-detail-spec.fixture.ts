import { BaseSpecFixture } from "src/app/utils-for-test/base-spec-fixture";
import { PersonDetailComponent } from "../person-detail.component";
import { DomGetterByTestId } from "src/app/utils-for-test/dom-utils.spec";

export class PersonDetailSpecFixture extends BaseSpecFixture<PersonDetailComponent> {

  readonly searchCriteria = new DomGetterByTestId(this.fixture, 'searchCriteriaElem');

  readonly searchButton = new  DomGetterByTestId(this.fixture, 'searchButtonElem');

  readonly personDetailsPanel = new  DomGetterByTestId(this.fixture, 'personDetailsElim');

  readonly firstname = new  DomGetterByTestId(this.fixture, 'firstnameElem');

  readonly lastname = new  DomGetterByTestId(this.fixture, 'lastnameElem');

  readonly matchedPersonsList = new  DomGetterByTestId(this.fixture, 'matchedPersonsListElem');

  readonly personNotFoundMessage = new  DomGetterByTestId(this.fixture, 'personNotFoundMessageElem');

}
