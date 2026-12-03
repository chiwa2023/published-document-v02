import { AllSheetKbn070801Dto, type AllSheetKbn070801DtoInterface } from './allSheetKbn070801Dto';
import { AllSheetKbn070802Dto, type AllSheetKbn070802DtoInterface } from './allSheetKbn070802Dto';
import { AllSheetKbn070803Dto, type AllSheetKbn070803DtoInterface } from './allSheetKbn070803Dto';

interface AllSheet0708MediationDtoInterface {

    /** 様式7の8の1 */
    allSheetKbn070801Dto: AllSheetKbn070801DtoInterface;

    /** 様式7の8の1 */
    allSheetKbn070802Dto: AllSheetKbn070802DtoInterface;

    /** 様式7の8の1 */
    allSheetKbn070803Dto: AllSheetKbn070803DtoInterface;

}

class AllSheet0708MediationDto implements AllSheet0708MediationDtoInterface {

    /** 様式7の8の1 */
    allSheetKbn070801Dto: AllSheetKbn070801Dto;

    /** 様式7の8の1 */
    allSheetKbn070802Dto: AllSheetKbn070802Dto;

    /** 様式7の8の1 */
    allSheetKbn070803Dto: AllSheetKbn070803Dto;

    constructor() {
        this.allSheetKbn070801Dto = new AllSheetKbn070801Dto();
        this.allSheetKbn070802Dto = new AllSheetKbn070802Dto();
        this.allSheetKbn070803Dto = new AllSheetKbn070803Dto();
    }
}

export { type AllSheet0708MediationDtoInterface, AllSheet0708MediationDto }
