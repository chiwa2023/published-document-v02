import { AllSheetKbn071101Dto, type AllSheetKbn071101DtoInterface } from './allSheetKbn071101Dto';
import { AllSheetKbn071102Dto, type AllSheetKbn071102DtoInterface } from './allSheetKbn071102Dto';
import { AllSheetKbn071103Dto, type AllSheetKbn071103DtoInterface } from './allSheetKbn071103Dto';

interface AllSheet0711ConsiderationPartyDtoInterface {

    /** 様式7の11の1 */
    allSheetKbn071101Dto: AllSheetKbn071101DtoInterface;

    /** 様式7の11の2 */
    allSheetKbn071102Dto: AllSheetKbn071102DtoInterface;

    /** 様式7の11の3 */
    allSheetKbn071103Dto: AllSheetKbn071103DtoInterface;

}

class AllSheet0711ConsiderationPartyDto implements AllSheet0711ConsiderationPartyDtoInterface {

    /** 様式7の11の1 */
    allSheetKbn071101Dto: AllSheetKbn071101Dto;

    /** 様式7の11の2 */
    allSheetKbn071102Dto: AllSheetKbn071102Dto;

    /** 様式7の11の3 */
    allSheetKbn071103Dto: AllSheetKbn071103Dto;

    constructor() {
        this.allSheetKbn071101Dto = new AllSheetKbn071101Dto();
        this.allSheetKbn071102Dto = new AllSheetKbn071102Dto();
        this.allSheetKbn071103Dto = new AllSheetKbn071103Dto();
    }
}

export { type AllSheet0711ConsiderationPartyDtoInterface, AllSheet0711ConsiderationPartyDto }
