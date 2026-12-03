import { Sheet071502ElectionRelatedExpensesDto, type Sheet071502ElectionRelatedExpensesDtoInterface } from './sheet071502ElectionRelatedExpensesDto';

interface AllSheetKbn071502DtoInterface {

    /** 様式7の15の2 */
    list: Sheet071502ElectionRelatedExpensesDtoInterface[];

}

class AllSheetKbn071502Dto implements AllSheetKbn071502DtoInterface {

    /** 様式7の15の2 */
    list: Sheet071502ElectionRelatedExpensesDto[];

    constructor() {
        this.list = [];
    }
}

export { type AllSheetKbn071502DtoInterface, AllSheetKbn071502Dto }
