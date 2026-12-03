import { AllSheetKbn070701Dto, type AllSheetKbn070701DtoInterface } from './allSheetKbn070701Dto';
import { AllSheetKbn070702Dto, type AllSheetKbn070702DtoInterface } from './allSheetKbn070702Dto';
import { AllSheetKbn070703Dto, type AllSheetKbn070703DtoInterface } from './allSheetKbn070703Dto';

interface AllSheet0707DonateDtoInterface {

    /** 様式7の7の1 */
    allSheetKbn070701Dto: AllSheetKbn070701DtoInterface;

    /** 様式7の7の2 */
    allSheetKbn070702Dto: AllSheetKbn070702DtoInterface;

    /** 様式7の7の3 */
    allSheetKbn070703Dto: AllSheetKbn070703DtoInterface;

}

class AllSheet0707DonateDto implements AllSheet0707DonateDtoInterface {

    /** 様式7の7の1 */
    allSheetKbn070701Dto: AllSheetKbn070701Dto;

    /** 様式7の7の2 */
    allSheetKbn070702Dto: AllSheetKbn070702Dto;

    /** 様式7の7の3 */
    allSheetKbn070703Dto: AllSheetKbn070703Dto;

    constructor() {
        this.allSheetKbn070701Dto = new AllSheetKbn070701Dto();
        this.allSheetKbn070702Dto = new AllSheetKbn070702Dto();
        this.allSheetKbn070703Dto = new AllSheetKbn070703Dto();
    }
}

export { type AllSheet0707DonateDtoInterface, AllSheet0707DonateDto }
