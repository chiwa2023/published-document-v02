interface Row070500RelatedToGrantsDtoInterface {

    /** 連番 */
    ichirenNo: number;

    /** 本部支部の名称 */
    honbuShibuName: string;

    /** 金額 */
    kingaku: number;

    /** 発生日 */
    accrualDate: string;

    /** 事務所の住所 */
    jimushoJuusho: string;

    /** 備考 */
    bikou: string;

}

class Row070500RelatedToGrantsDto implements Row070500RelatedToGrantsDtoInterface {

    /** 連番 */
    ichirenNo: number;

    /** 本部支部の名称 */
    honbuShibuName: string;

    /** 金額 */
    kingaku: number;

    /** 発生日 */
    accrualDate: string;

    /** 事務所の住所 */
    jimushoJuusho: string;

    /** 備考 */
    bikou: string;

    constructor() {

        const INIT_NUMBER: number = 0;
        const INIT_STRING: string = "";

        this.ichirenNo = INIT_NUMBER;
        this.honbuShibuName = INIT_STRING;
        this.kingaku = INIT_NUMBER;
        this.accrualDate = INIT_STRING;
        this.jimushoJuusho = INIT_STRING;
        this.bikou = INIT_STRING;
    }
}

export { type Row070500RelatedToGrantsDtoInterface, Row070500RelatedToGrantsDto }
