interface Row071600ExpendituresGrantsDtoInterface {

    /** 連番 */
    ichirenNo: number;

    /** 支出項目 */
    shishutsuKoumoku: string;

    /** 金額 */
    kingaku: number;

    /** 発生日 */
    accrualDate: string;

    /** 本部支部への交付金支出の相手先名称 */
    honShibuName: string;

    /** 支出の相手先住所 */
    jusho: string;

    /** 備考 */
    biko: string;

}

class Row071600ExpendituresGrantsDto implements Row071600ExpendituresGrantsDtoInterface {

    /** 連番 */
    ichirenNo: number;

    /** 支出項目 */
    shishutsuKoumoku: string;

    /** 金額 */
    kingaku: number;

    /** 発生日 */
    accrualDate: string;

    /** 本部支部への交付金支出の相手先名称 */
    honShibuName: string;

    /** 支出の相手先住所 */
    jusho: string;

    /** 備考 */
    biko: string;

    constructor() {

        const INIT_NUMBER: number = 0;
        const INIT_STRING: string = "";

        this.ichirenNo = INIT_NUMBER;
        this.shishutsuKoumoku = INIT_STRING;
        this.kingaku = INIT_NUMBER;
        this.accrualDate = INIT_STRING;
        this.honShibuName = INIT_STRING;
        this.jusho = INIT_STRING;
        this.biko = INIT_STRING;
    }
}

export { type Row071600ExpendituresGrantsDtoInterface, Row071600ExpendituresGrantsDto }
