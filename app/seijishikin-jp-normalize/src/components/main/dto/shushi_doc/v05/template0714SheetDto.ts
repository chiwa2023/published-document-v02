import { AbstractWorksheet, type AbstractWorksheetInterface } from './abstractWorksheet';
import { Row071415OrdinaryExpensesDto, type Row071415OrdinaryExpensesDtoInterface } from './row071415OrdinaryExpensesDto';

interface Template0714SheetDtoInterface extends AbstractWorksheetInterface {

    /** その他の合計 */
    sonotaTotal: string;

    /** 項目リスト */
    list: Row071415OrdinaryExpensesDtoInterface[];

}

class Template0714SheetDto extends AbstractWorksheet implements Template0714SheetDtoInterface {

    /** その他の合計 */
    sonotaTotal: string;

    /** 項目リスト */
    list: Row071415OrdinaryExpensesDto[];

    constructor() {
        super();

        const INIT_STRING: string = "";

        this.sonotaTotal = INIT_STRING;
        this.list = [];
    }
}

export { type Template0714SheetDtoInterface, Template0714SheetDto }
