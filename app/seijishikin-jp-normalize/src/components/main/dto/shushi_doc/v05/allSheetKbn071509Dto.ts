import { Sheet071509OtherExpensesDto, type Sheet071509OtherExpensesDtoInterface } from './sheet071509OtherExpensesDto';

interface AllSheetKbn071509DtoInterface {

    /** 様式7の15の9 */
    list: Sheet071509OtherExpensesDtoInterface[];

}

class AllSheetKbn071509Dto implements AllSheetKbn071509DtoInterface {

    /** 様式7の15の9 */
    list: Sheet071509OtherExpensesDto[];

    constructor() {
        this.list = [];
    }
}

export { type AllSheetKbn071509DtoInterface, AllSheetKbn071509Dto }
