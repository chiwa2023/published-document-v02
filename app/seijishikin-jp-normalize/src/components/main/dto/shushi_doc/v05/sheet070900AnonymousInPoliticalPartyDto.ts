import { AbstractWorksheet, type AbstractWorksheetInterface } from './abstractWorksheet';
import { Row070900AnonymousIPartyDto, type Row070900AnonymousIPartyDtoInterface } from './row070900AnonymousIPartyDto';

interface Sheet070900AnonymousInPoliticalPartyDtoInterface extends AbstractWorksheetInterface {

    /** 項目リスト */
    list: Row070900AnonymousIPartyDtoInterface[];

}

class Sheet070900AnonymousInPoliticalPartyDto extends AbstractWorksheet implements Sheet070900AnonymousInPoliticalPartyDtoInterface {

    /** 項目リスト */
    list: Row070900AnonymousIPartyDto[];

    constructor() {
        super();

        this.list = [];
    }
}

export { type Sheet070900AnonymousInPoliticalPartyDtoInterface, Sheet070900AnonymousInPoliticalPartyDto }
