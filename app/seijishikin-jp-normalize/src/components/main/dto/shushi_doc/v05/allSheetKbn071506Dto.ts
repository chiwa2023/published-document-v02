import { Sheet071506OtherBusinessExpensesDto, type Sheet071506OtherBusinessExpensesDtoInterface } from './sheet071506OtherBusinessExpensesDto';

interface AllSheetKbn071506DtoInterface {

    /** 様式7の15の6 */
    list: Sheet071506OtherBusinessExpensesDtoInterface[];

}

class AllSheetKbn071506Dto implements AllSheetKbn071506DtoInterface {

    /** 様式7の15の6 */
    list: Sheet071506OtherBusinessExpensesDto[];

    constructor() {
        this.list = [];
    }
}

export { type AllSheetKbn071506DtoInterface, AllSheetKbn071506Dto }
