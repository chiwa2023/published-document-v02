import { Sheet071504AdvertisingExpensesDto, type Sheet071504AdvertisingExpensesDtoInterface } from './sheet071504AdvertisingExpensesDto';

interface AllSheetKbn071504DtoInterface {

    /** 様式7の15の4 */
    list: Sheet071504AdvertisingExpensesDtoInterface[];

}

class AllSheetKbn071504Dto implements AllSheetKbn071504DtoInterface {

    /** 様式7の15の4 */
    list: Sheet071504AdvertisingExpensesDto[];

    constructor() {
        this.list = [];
    }
}

export { type AllSheetKbn071504DtoInterface, AllSheetKbn071504Dto }
