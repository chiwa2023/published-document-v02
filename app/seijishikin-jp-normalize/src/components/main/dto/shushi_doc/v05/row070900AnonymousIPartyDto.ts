interface Row070900AnonymousIPartyDtoInterface {

    /** 連番 */
    ichirenNo: number;

    /** 場所 */
    basho: string;

    /** 金額 */
    kingaku: number;

    /** 発生日 */
    accrualDate: string;

    /** 備考 */
    bikou: string;

}

class Row070900AnonymousIPartyDto implements Row070900AnonymousIPartyDtoInterface {

    /** 連番 */
    ichirenNo: number;

    /** 場所 */
    basho: string;

    /** 金額 */
    kingaku: number;

    /** 発生日 */
    accrualDate: string;

    /** 備考 */
    bikou: string;

    constructor() {

        const INIT_NUMBER: number = 0;
        const INIT_STRING: string = "";

        this.ichirenNo = INIT_NUMBER;
        this.basho = INIT_STRING;
        this.kingaku = INIT_NUMBER;
        this.accrualDate = INIT_STRING;
        this.bikou = INIT_STRING;
    }
}

export { type Row070900AnonymousIPartyDtoInterface, Row070900AnonymousIPartyDto }
