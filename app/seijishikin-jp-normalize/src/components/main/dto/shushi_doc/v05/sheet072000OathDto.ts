interface Sheet072000OathDtoInterface {

    /** 領収書の写しの有無 */
    flgReciptCopy: number;

    /** 監査意見書の有無 */
    flgKansaIkensho: number;

    /** 政治資金監査報告書 */
    flgSeijishikinHohkokusho: number;

    /** 宣誓日 */
    dateOath: string;

    /** 政治団体名称 */
    dantaiName20: string;

    /** 会計責任者姓名の姓 */
    kaikeiSekininshaNameLast: string;

    /** 会計責任者姓名の名 */
    kaikeiSekininshaNameFirst: string;

    /** 代表者姓名の姓 */
    daihyoushaKaisanNameLast: string;

    /** 代表者姓名の名 */
    daihyoushaKaisanNameFirst: string;

}

class Sheet072000OathDto implements Sheet072000OathDtoInterface {

    /** 領収書の写しの有無 */
    flgReciptCopy: number;

    /** 監査意見書の有無 */
    flgKansaIkensho: number;

    /** 政治資金監査報告書 */
    flgSeijishikinHohkokusho: number;

    /** 宣誓日 */
    dateOath: string;

    /** 政治団体名称 */
    dantaiName20: string;

    /** 会計責任者姓名の姓 */
    kaikeiSekininshaNameLast: string;

    /** 会計責任者姓名の名 */
    kaikeiSekininshaNameFirst: string;

    /** 代表者姓名の姓 */
    daihyoushaKaisanNameLast: string;

    /** 代表者姓名の名 */
    daihyoushaKaisanNameFirst: string;

    constructor() {

        const INIT_NUMBER: number = 0;
        const INIT_STRING: string = "";

        this.flgReciptCopy = INIT_NUMBER;
        this.flgKansaIkensho = INIT_NUMBER;
        this.flgSeijishikinHohkokusho = INIT_NUMBER;
        this.dateOath = INIT_STRING;
        this.dantaiName20 = INIT_STRING;
        this.kaikeiSekininshaNameLast = INIT_STRING;
        this.kaikeiSekininshaNameFirst = INIT_STRING;
        this.daihyoushaKaisanNameLast = INIT_STRING;
        this.daihyoushaKaisanNameFirst = INIT_STRING;
    }
}

export { type Sheet072000OathDtoInterface, Sheet072000OathDto }
