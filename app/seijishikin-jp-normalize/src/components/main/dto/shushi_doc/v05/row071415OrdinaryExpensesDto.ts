interface Row071415OrdinaryExpensesDtoInterface {

    /** 連番 */
    ichirenNo: number;

    /** 支出の目的 */
    mokuteki: string;

    /** 金額 */
    kingaku: number;

    /** 発生日 */
    accrualDate: string;

    /** 支出の相手先名称 */
    name: string;

    /** 支出の相手先住所 */
    jusho: string;

    /** 備考 */
    bikou: string;

    /** 領収書を徴しがたかったフラグ */
    flgRyoushuusho: number;

    /** 交付金に係る支出フラグ */
    flgKouufukin: number;

}

class Row071415OrdinaryExpensesDto implements Row071415OrdinaryExpensesDtoInterface {

    /** 連番 */
    ichirenNo: number;

    /** 支出の目的 */
    mokuteki: string;

    /** 金額 */
    kingaku: number;

    /** 発生日 */
    accrualDate: string;

    /** 支出の相手先名称 */
    name: string;

    /** 支出の相手先住所 */
    jusho: string;

    /** 備考 */
    bikou: string;

    /** 領収書を徴しがたかったフラグ */
    flgRyoushuusho: number;

    /** 交付金に係る支出フラグ */
    flgKouufukin: number;

    constructor() {

        const INIT_NUMBER: number = 0;
        const INIT_STRING: string = "";

        this.ichirenNo = INIT_NUMBER;
        this.mokuteki = INIT_STRING;
        this.kingaku = INIT_NUMBER;
        this.accrualDate = INIT_STRING;
        this.name = INIT_STRING;
        this.jusho = INIT_STRING;
        this.bikou = INIT_STRING;
        this.flgRyoushuusho = INIT_NUMBER;
        this.flgKouufukin = INIT_NUMBER;
    }
}

export { type Row071415OrdinaryExpensesDtoInterface, Row071415OrdinaryExpensesDto }
