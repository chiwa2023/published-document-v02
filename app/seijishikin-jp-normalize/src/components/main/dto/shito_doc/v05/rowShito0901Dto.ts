interface RowShito0901DtoInterface {

    /** 行番号 */
    rowNo: number;

    /** 項目 */
    itemName: string;

    /** 摘要 */
    digest: string;

    /** 金額 */
    amount: number;

    /** 発生日 */
    accrualDate: string;

    /** 領収書が徴しがたかった事情 */
    explainText: string;

}

class RowShito0901Dto implements RowShito0901DtoInterface {

    /** 行番号 */
    rowNo: number;

    /** 項目 */
    itemName: string;

    /** 摘要 */
    digest: string;

    /** 金額 */
    amount: number;

    /** 発生日 */
    accrualDate: string;

    /** 領収書が徴しがたかった事情 */
    explainText: string;

    constructor() {

        const INIT_NUMBER: number = 0;
        const INIT_STRING: string = "";

        this.rowNo = INIT_NUMBER;
        this.itemName = INIT_STRING;
        this.digest = INIT_STRING;
        this.amount = INIT_NUMBER;
        this.accrualDate = INIT_STRING;
        this.explainText = INIT_STRING;
    }
}

export { type RowShito0901DtoInterface, RowShito0901Dto }
