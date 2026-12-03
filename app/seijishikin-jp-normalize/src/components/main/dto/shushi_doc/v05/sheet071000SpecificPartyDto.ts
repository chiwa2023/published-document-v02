import { AbstractWorksheet, type AbstractWorksheetInterface } from './abstractWorksheet';
import { Row071000SpecificPartyDto, type Row071000SpecificPartyDtoInterface } from './row071000SpecificPartyDto';

interface Sheet071000SpecificPartyDtoInterface extends AbstractWorksheetInterface {

    /** 項目リスト */
    list: Row071000SpecificPartyDtoInterface[];

}

class Sheet071000SpecificPartyDto extends AbstractWorksheet implements Sheet071000SpecificPartyDtoInterface {

    /** 項目リスト */
    list: Row071000SpecificPartyDto[];

    constructor() {
        super();

        this.list = [];
    }
}

export { type Sheet071000SpecificPartyDtoInterface, Sheet071000SpecificPartyDto }
