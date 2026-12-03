interface Row071000SpecificPartyDtoInterface {

    /** 連番 */
    ichirenNo: number;

    /** パーティ名称 */
    partyName: string;

    /** 金額 */
    kingaku: number;

    /** 支払い数 */
    shiharaisu: number;

    /** 開催日 */
    accrualDate: string;

    /** 開催場所 */
    kaisaiBasho: string;

    /** 備考 */
    bikou: string;

}

class Row071000SpecificPartyDto implements Row071000SpecificPartyDtoInterface {

    /** 連番 */
    ichirenNo: number;

    /** パーティ名称 */
    partyName: string;

    /** 金額 */
    kingaku: number;

    /** 支払い数 */
    shiharaisu: number;

    /** 開催日 */
    accrualDate: string;

    /** 開催場所 */
    kaisaiBasho: string;

    /** 備考 */
    bikou: string;

    constructor() {

        const INIT_NUMBER: number = 0;
        const INIT_STRING: string = "";

        this.ichirenNo = INIT_NUMBER;
        this.partyName = INIT_STRING;
        this.kingaku = INIT_NUMBER;
        this.shiharaisu = INIT_NUMBER;
        this.accrualDate = INIT_STRING;
        this.kaisaiBasho = INIT_STRING;
        this.bikou = INIT_STRING;
    }
}

export { type Row071000SpecificPartyDtoInterface, Row071000SpecificPartyDto }
