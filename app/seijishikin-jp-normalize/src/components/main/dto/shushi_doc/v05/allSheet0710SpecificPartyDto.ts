import { Sheet071000SpecificPartyDto, type Sheet071000SpecificPartyDtoInterface } from './sheet071000SpecificPartyDto';

interface AllSheet0710SpecificPartyDtoInterface {

    /** 様式7の10 */
    sheet071000SpecificPartyDto: Sheet071000SpecificPartyDtoInterface;

}

class AllSheet0710SpecificPartyDto implements AllSheet0710SpecificPartyDtoInterface {

    /** 様式7の10 */
    sheet071000SpecificPartyDto: Sheet071000SpecificPartyDto;

    constructor() {
        this.sheet071000SpecificPartyDto = new Sheet071000SpecificPartyDto();
    }
}

export { type AllSheet0710SpecificPartyDtoInterface, AllSheet0710SpecificPartyDto }
