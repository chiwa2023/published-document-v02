interface Row070711DonateDtoInterface {

    /** 連番 */
    ichirenNo: number;

    /** 寄付者の名前 */
    kifusha: string;

    /** 金額 */
    kingaku: number;

    /** 発生日 */
    accrualDate: string;

    /** 住所 */
    jusho: string;

    /** 職業 */
    shokugyou: string;

    /** 備考 */
    bikou: string;

    /** 通し番号 */
    tohshibangou: number;

    /** 税額控除フラグ */
    flgZeigakuKohjo: number;

    /** 行区分 */
    gyoukubun: number;

}

class Row070711DonateDto implements Row070711DonateDtoInterface {

    /** 連番 */
    ichirenNo: number;

    /** 寄付者の名前 */
    kifusha: string;

    /** 金額 */
    kingaku: number;

    /** 発生日 */
    accrualDate: string;

    /** 住所 */
    jusho: string;

    /** 職業 */
    shokugyou: string;

    /** 備考 */
    bikou: string;

    /** 通し番号 */
    tohshibangou: number;

    /** 税額控除フラグ */
    flgZeigakuKohjo: number;

    /** 行区分 */
    gyoukubun: number;

    constructor() {

        const INIT_NUMBER: number = 0;
        const INIT_STRING: string = "";

        this.ichirenNo = INIT_NUMBER;
        this.kifusha = INIT_STRING;
        this.kingaku = INIT_NUMBER;
        this.accrualDate = INIT_STRING;
        this.jusho = INIT_STRING;
        this.shokugyou = INIT_STRING;
        this.bikou = INIT_STRING;
        this.tohshibangou = INIT_NUMBER;
        this.flgZeigakuKohjo = INIT_NUMBER;
        this.gyoukubun = INIT_NUMBER;
    }
}

export { type Row070711DonateDtoInterface, Row070711DonateDto }
