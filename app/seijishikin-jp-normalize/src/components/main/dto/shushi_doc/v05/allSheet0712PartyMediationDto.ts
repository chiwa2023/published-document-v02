import { AllSheetKbn071201Dto, type AllSheetKbn071201DtoInterface } from './allSheetKbn071201Dto';
import { AllSheetKbn071202Dto, type AllSheetKbn071202DtoInterface } from './allSheetKbn071202Dto';
import { AllSheetKbn071203Dto, type AllSheetKbn071203DtoInterface } from './allSheetKbn071203Dto';

interface AllSheet0712PartyMediationDtoInterface {

    /** 様式7の12の1 */
    allSheetKbn071201Dto: AllSheetKbn071201DtoInterface;

    /** 様式7の12の2 */
    allSheetKbn071202Dto: AllSheetKbn071202DtoInterface;

    /** 様式7の12の3 */
    allSheetKbn071203Dto: AllSheetKbn071203DtoInterface;

}

class AllSheet0712PartyMediationDto implements AllSheet0712PartyMediationDtoInterface {

    /** 様式7の12の1 */
    allSheetKbn071201Dto: AllSheetKbn071201Dto;

    /** 様式7の12の2 */
    allSheetKbn071202Dto: AllSheetKbn071202Dto;

    /** 様式7の12の3 */
    allSheetKbn071203Dto: AllSheetKbn071203Dto;

    constructor() {
        this.allSheetKbn071201Dto = new AllSheetKbn071201Dto();
        this.allSheetKbn071202Dto = new AllSheetKbn071202Dto();
        this.allSheetKbn071203Dto = new AllSheetKbn071203Dto();
    }
}

export { type AllSheet0712PartyMediationDtoInterface, AllSheet0712PartyMediationDto }
