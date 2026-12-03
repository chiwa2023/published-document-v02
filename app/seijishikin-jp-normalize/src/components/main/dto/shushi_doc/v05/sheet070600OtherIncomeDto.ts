import { AbstractWorksheet, type AbstractWorksheetInterface } from './abstractWorksheet';
import { Row070600OtherIncomeDto, type Row070600OtherIncomeDtoInterface } from './row070600OtherIncomeDto';

interface Sheet070600OtherIncomeDtoInterface extends AbstractWorksheetInterface {

    /** 基準額未満の合計 */
    mimanTotal: string;

    /** 項目リスト */
    list: Row070600OtherIncomeDtoInterface[];

}

class Sheet070600OtherIncomeDto extends AbstractWorksheet implements Sheet070600OtherIncomeDtoInterface {

    /** 基準額未満の合計 */
    mimanTotal: string;

    /** 項目リスト */
    list: Row070600OtherIncomeDto[];

    constructor() {
        super();

        const INIT_STRING: string = "";

        this.mimanTotal = INIT_STRING;
        this.list = [];
    }
}

export { type Sheet070600OtherIncomeDtoInterface, Sheet070600OtherIncomeDto }
