import { RowShitoCoreDto, type RowShitoCoreDtoInterface } from './rowShitoCoreDto';

interface Sheet0804DtoInterface {

    /** 費目 */
    himoku: string;

    /** その他合計金額 */
    sonotaAmount: number;

    /** その他交付金合計 */
    sonotaKoufukin: string;

    /** その他政党基金合計 */
    sonotaMyFunds: string;

    /** 全金額合計 */
    amountAll: number;

    /** 交付金金額合計 */
    amountAllKoufukin: number;

    /** 政党基金合計 */
    amountAllMyFunds: number;

    /** 項目リスト */
    list: RowShitoCoreDtoInterface[];

}

class Sheet0804Dto implements Sheet0804DtoInterface {

    /** 費目 */
    himoku: string;

    /** その他合計金額 */
    sonotaAmount: number;

    /** その他交付金合計 */
    sonotaKoufukin: string;

    /** その他政党基金合計 */
    sonotaMyFunds: string;

    /** 全金額合計 */
    amountAll: number;

    /** 交付金金額合計 */
    amountAllKoufukin: number;

    /** 政党基金合計 */
    amountAllMyFunds: number;

    /** 項目リスト */
    list: RowShitoCoreDto[];

    constructor() {

        const INIT_NUMBER: number = 0;
        const INIT_STRING: string = "";

        this.himoku = INIT_STRING;
        this.sonotaAmount = INIT_NUMBER;
        this.sonotaKoufukin = INIT_STRING;
        this.sonotaMyFunds = INIT_STRING;
        this.amountAll = INIT_NUMBER;
        this.amountAllKoufukin = INIT_NUMBER;
        this.amountAllMyFunds = INIT_NUMBER;
        this.list = [];
    }
}

export { type Sheet0804DtoInterface, Sheet0804Dto }
