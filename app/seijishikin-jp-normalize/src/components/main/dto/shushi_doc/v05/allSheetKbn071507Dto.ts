import { Sheet071507ResearchExpensesDto, type Sheet071507ResearchExpensesDtoInterface } from './sheet071507ResearchExpensesDto';

interface AllSheetKbn071507DtoInterface {

    /** 様式7の15の7 */
    list: Sheet071507ResearchExpensesDtoInterface[];

}

class AllSheetKbn071507Dto implements AllSheetKbn071507DtoInterface {

    /** 様式7の15の7 */
    list: Sheet071507ResearchExpensesDto[];

    constructor() {
        this.list = [];
    }
}

export { type AllSheetKbn071507DtoInterface, AllSheetKbn071507Dto }
