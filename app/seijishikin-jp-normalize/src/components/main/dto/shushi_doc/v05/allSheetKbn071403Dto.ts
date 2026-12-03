import { Sheet071403OfficeExpensesDto, type Sheet071403OfficeExpensesDtoInterface } from './sheet071403OfficeExpensesDto';

interface AllSheetKbn071403DtoInterface {

    /** 様式7の14の3 */
    sheet071403OfficeExpensesDto: Sheet071403OfficeExpensesDtoInterface;

}

class AllSheetKbn071403Dto implements AllSheetKbn071403DtoInterface {

    /** 様式7の14の3 */
    sheet071403OfficeExpensesDto: Sheet071403OfficeExpensesDto;

    constructor() {
        this.sheet071403OfficeExpensesDto = new Sheet071403OfficeExpensesDto();
    }
}

export { type AllSheetKbn071403DtoInterface, AllSheetKbn071403Dto }
