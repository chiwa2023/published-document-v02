interface RowShito0802DtoInterface {

    /** 行番号 */
    rowNo: number;

    /** 項目名称 */
    itemName: string;

    /** 発生日 */
    accrualDate: string;

    /** 金額 */
    amount: number;

}

class RowShito0802Dto implements RowShito0802DtoInterface {

    /** 行番号 */
    rowNo: number;

    /** 項目名称 */
    itemName: string;

    /** 発生日 */
    accrualDate: string;

    /** 金額 */
    amount: number;

    constructor() {

        const INIT_NUMBER: number = 0;
        const INIT_STRING: string = "";

        this.rowNo = INIT_NUMBER;
        this.itemName = INIT_STRING;
        this.accrualDate = INIT_STRING;
        this.amount = INIT_NUMBER;
    }
}

export { type RowShito0802DtoInterface, RowShito0802Dto }
