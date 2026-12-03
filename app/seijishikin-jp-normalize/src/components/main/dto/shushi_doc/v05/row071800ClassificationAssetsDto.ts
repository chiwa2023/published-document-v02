interface Row071800ClassificationAssetsDtoInterface {

    /** 連番 */
    ichirenNo: number;

    /** 摘要 */
    tekiyou: string;

    /** 金額 */
    kingaku: number;

    /** 発生日 */
    accrualDate: string;

    /** 備考 */
    biko: string;

}

class Row071800ClassificationAssetsDto implements Row071800ClassificationAssetsDtoInterface {

    /** 連番 */
    ichirenNo: number;

    /** 摘要 */
    tekiyou: string;

    /** 金額 */
    kingaku: number;

    /** 発生日 */
    accrualDate: string;

    /** 備考 */
    biko: string;

    constructor() {

        const INIT_NUMBER: number = 0;
        const INIT_STRING: string = "";

        this.ichirenNo = INIT_NUMBER;
        this.tekiyou = INIT_STRING;
        this.kingaku = INIT_NUMBER;
        this.accrualDate = INIT_STRING;
        this.biko = INIT_STRING;
    }
}

export { type Row071800ClassificationAssetsDtoInterface, Row071800ClassificationAssetsDto }
