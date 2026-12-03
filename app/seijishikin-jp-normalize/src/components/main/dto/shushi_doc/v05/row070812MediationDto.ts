interface Row070812MediationDtoInterface {

    /** 連番 */
    ichirenNo: number;

    /** 名前 */
    name: string;

    /** 金額 */
    kingaku: number;

    /** 発生日 */
    accrualDate: string;

    /** 斡旋の期間 */
    periodMediate: string;

    /** 住所 */
    juusho: string;

    /** 職業 */
    shokugyou: string;

    /** 備考 */
    bikou: string;

    /** 通し番号 */
    tohshibangou: number;

    /** 行区分 */
    gyoukubun: number;

}

class Row070812MediationDto implements Row070812MediationDtoInterface {

    /** 連番 */
    ichirenNo: number;

    /** 名前 */
    name: string;

    /** 金額 */
    kingaku: number;

    /** 発生日 */
    accrualDate: string;

    /** 斡旋の期間 */
    periodMediate: string;

    /** 住所 */
    juusho: string;

    /** 職業 */
    shokugyou: string;

    /** 備考 */
    bikou: string;

    /** 通し番号 */
    tohshibangou: number;

    /** 行区分 */
    gyoukubun: number;

    constructor() {

        const INIT_NUMBER: number = 0;
        const INIT_STRING: string = "";

        this.ichirenNo = INIT_NUMBER;
        this.name = INIT_STRING;
        this.kingaku = INIT_NUMBER;
        this.accrualDate = INIT_STRING;
        this.periodMediate = INIT_STRING;
        this.juusho = INIT_STRING;
        this.shokugyou = INIT_STRING;
        this.bikou = INIT_STRING;
        this.tohshibangou = INIT_NUMBER;
        this.gyoukubun = INIT_NUMBER;
    }
}

export { type Row070812MediationDtoInterface, Row070812MediationDto }
