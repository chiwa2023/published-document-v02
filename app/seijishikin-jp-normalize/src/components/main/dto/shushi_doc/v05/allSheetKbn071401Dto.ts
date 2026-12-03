import { Sheet071401UtilityCostsDto, type Sheet071401UtilityCostsDtoInterface } from './sheet071401UtilityCostsDto';

interface AllSheetKbn071401DtoInterface {

    /** 様式7の14の1 */
    sheet071401UtilityCostsDto: Sheet071401UtilityCostsDtoInterface;

}

class AllSheetKbn071401Dto implements AllSheetKbn071401DtoInterface {

    /** 様式7の14の1 */
    sheet071401UtilityCostsDto: Sheet071401UtilityCostsDto;

    constructor() {
        this.sheet071401UtilityCostsDto = new Sheet071401UtilityCostsDto();
    }
}

export { type AllSheetKbn071401DtoInterface, AllSheetKbn071401Dto }
