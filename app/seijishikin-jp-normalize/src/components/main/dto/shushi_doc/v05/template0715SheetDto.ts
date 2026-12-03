import { AbstractWorksheet, type AbstractWorksheetInterface } from './abstractWorksheet';
import { Row071415OrdinaryExpensesDto, type Row071415OrdinaryExpensesDtoInterface } from './row071415OrdinaryExpensesDto';

interface Template0715SheetDtoInterface extends AbstractWorksheetInterface {

    /** その他の合計 */
    sonotaTotal: string;

    /** シートの費目 */
    himoku: string;

    /** 項目リスト */
    list: Row071415OrdinaryExpensesDtoInterface[];

}

class Template0715SheetDto extends AbstractWorksheet implements Template0715SheetDtoInterface {

    /** その他の合計 */
    sonotaTotal: string;

    /** シートの費目 */
    himoku: string;

    /** 項目リスト */
    list: Row071415OrdinaryExpensesDto[];

    constructor() {
        super();

        const INIT_STRING: string = "";

        this.sonotaTotal = INIT_STRING;
        this.himoku = INIT_STRING;
        this.list = [];
    }
}

export { type Template0715SheetDtoInterface, Template0715SheetDto }
