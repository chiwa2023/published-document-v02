interface Sheet080200WithdrawalItemsDtoInterface {

    /** 支出項目 */
    shishutsuKoumoku: string;

    /** 摘要 */
    tekiyou: string;

    /** 団体名称 */
    dantaiName0820: string;

}

class Sheet080200WithdrawalItemsDto implements Sheet080200WithdrawalItemsDtoInterface {

    /** 支出項目 */
    shishutsuKoumoku: string;

    /** 摘要 */
    tekiyou: string;

    /** 団体名称 */
    dantaiName0820: string;

    constructor() {

        const INIT_STRING: string = "";

        this.shishutsuKoumoku = INIT_STRING;
        this.tekiyou = INIT_STRING;
        this.dantaiName0820 = INIT_STRING;
    }
}

export { type Sheet080200WithdrawalItemsDtoInterface, Sheet080200WithdrawalItemsDto }
