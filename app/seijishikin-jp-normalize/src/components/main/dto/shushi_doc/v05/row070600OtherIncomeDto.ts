interface Row070600OtherIncomeDtoInterface {

    /** 連番 */
    ichirenNo: number;

    /** 摘要 */
    tekiyou: string;

    /** 金額 */
    kingaku: number;

    /** 備考 */
    bikou: string;

}

class Row070600OtherIncomeDto implements Row070600OtherIncomeDtoInterface {

    /** 連番 */
    ichirenNo: number;

    /** 摘要 */
    tekiyou: string;

    /** 金額 */
    kingaku: number;

    /** 備考 */
    bikou: string;

    constructor() {

        const INIT_NUMBER: number = 0;
        const INIT_STRING: string = "";

        this.ichirenNo = INIT_NUMBER;
        this.tekiyou = INIT_STRING;
        this.kingaku = INIT_NUMBER;
        this.bikou = INIT_STRING;
    }
}

export { type Row070600OtherIncomeDtoInterface, Row070600OtherIncomeDto }
