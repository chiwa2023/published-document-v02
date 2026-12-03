interface Row080000DifficultCollectReceiptDtoInterface {

    /** 連番 */
    ichirenNo: number;

    /** 項目 */
    koumoku: string;

    /** 摘要 */
    tekiyou: string;

    /** 金額 */
    kingaku: number;

    /** 発生日 */
    accrualDate: string;

    /** 事情 */
    jijyou: string;

}

class Row080000DifficultCollectReceiptDto implements Row080000DifficultCollectReceiptDtoInterface {

    /** 連番 */
    ichirenNo: number;

    /** 項目 */
    koumoku: string;

    /** 摘要 */
    tekiyou: string;

    /** 金額 */
    kingaku: number;

    /** 発生日 */
    accrualDate: string;

    /** 事情 */
    jijyou: string;

    constructor() {

        const INIT_NUMBER: number = 0;
        const INIT_STRING: string = "";

        this.ichirenNo = INIT_NUMBER;
        this.koumoku = INIT_STRING;
        this.tekiyou = INIT_STRING;
        this.kingaku = INIT_NUMBER;
        this.accrualDate = INIT_STRING;
        this.jijyou = INIT_STRING;
    }
}

export { type Row080000DifficultCollectReceiptDtoInterface, Row080000DifficultCollectReceiptDto }
