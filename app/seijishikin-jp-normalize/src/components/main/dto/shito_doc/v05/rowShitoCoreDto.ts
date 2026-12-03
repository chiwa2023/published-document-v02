interface RowShitoCoreDtoInterface {

    /** 行番号 */
    rowNo: number;

    /** 取引項目 */
    usageItem: string;

    /** 総支出額 */
    amountAll: number;

    /** 政党交付金空の支出（充当） */
    amountKoufukin: number;

    /** 政党基金からの支出（充当） */
    amountMyFunds: number;

    /** 発生日 */
    accrualDate: string;

    /** 取引相手名称 */
    payeeName: string;

    /** 取引相手住所 */
    address: string;

    /** 備考 */
    bikou: string;

    /** 領収書を徴し難い区分 */
    flgCollectRecipt: number;

}

class RowShitoCoreDto implements RowShitoCoreDtoInterface {

    /** 行番号 */
    rowNo: number;

    /** 取引項目 */
    usageItem: string;

    /** 総支出額 */
    amountAll: number;

    /** 政党交付金空の支出（充当） */
    amountKoufukin: number;

    /** 政党基金からの支出（充当） */
    amountMyFunds: number;

    /** 発生日 */
    accrualDate: string;

    /** 取引相手名称 */
    payeeName: string;

    /** 取引相手住所 */
    address: string;

    /** 備考 */
    bikou: string;

    /** 領収書を徴し難い区分 */
    flgCollectRecipt: number;

    constructor() {

        const INIT_NUMBER: number = 0;
        const INIT_STRING: string = "";

        this.rowNo = INIT_NUMBER;
        this.usageItem = INIT_STRING;
        this.amountAll = INIT_NUMBER;
        this.amountKoufukin = INIT_NUMBER;
        this.amountMyFunds = INIT_NUMBER;
        this.accrualDate = INIT_STRING;
        this.payeeName = INIT_STRING;
        this.address = INIT_STRING;
        this.bikou = INIT_STRING;
        this.flgCollectRecipt = INIT_NUMBER;
    }
}

export { type RowShitoCoreDtoInterface, RowShitoCoreDto }
