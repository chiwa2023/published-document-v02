import { AllSheetKbn071401Dto, type AllSheetKbn071401DtoInterface } from './allSheetKbn071401Dto';
import { AllSheetKbn071402Dto, type AllSheetKbn071402DtoInterface } from './allSheetKbn071402Dto';
import { AllSheetKbn071403Dto, type AllSheetKbn071403DtoInterface } from './allSheetKbn071403Dto';

interface AllSheet0714ConstsDtoInterface {

    /** 様式7の14の1 */
    allSheetKbn071401Dto: AllSheetKbn071401DtoInterface;

    /** 様式7の14の2 */
    allSheetKbn071402Dto: AllSheetKbn071402DtoInterface;

    /** 様式7の14の3 */
    allSheetKbn071403Dto: AllSheetKbn071403DtoInterface;

}

class AllSheet0714ConstsDto implements AllSheet0714ConstsDtoInterface {

    /** 様式7の14の1 */
    allSheetKbn071401Dto: AllSheetKbn071401Dto;

    /** 様式7の14の2 */
    allSheetKbn071402Dto: AllSheetKbn071402Dto;

    /** 様式7の14の3 */
    allSheetKbn071403Dto: AllSheetKbn071403Dto;

    constructor() {
        this.allSheetKbn071401Dto = new AllSheetKbn071401Dto();
        this.allSheetKbn071402Dto = new AllSheetKbn071402Dto();
        this.allSheetKbn071403Dto = new AllSheetKbn071403Dto();
    }
}

export { type AllSheet0714ConstsDtoInterface, AllSheet0714ConstsDto }
