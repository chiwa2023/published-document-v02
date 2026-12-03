interface RowShito0806DtoInterface {

    /** 行番号 */
    rowNo: number;

    /** 発生日 */
    accrualDate: string;

    /** 金額 */
    amount: number;

    /** 備考 */
    bikou: string;

}

class RowShito0806Dto implements RowShito0806DtoInterface {

    /** 行番号 */
    rowNo: number;

    /** 発生日 */
    accrualDate: string;

    /** 金額 */
    amount: number;

    /** 備考 */
    bikou: string;

    constructor() {

        const INIT_NUMBER: number = 0;
        const INIT_STRING: string = "";

        this.rowNo = INIT_NUMBER;
        this.accrualDate = INIT_STRING;
        this.amount = INIT_NUMBER;
        this.bikou = INIT_STRING;
    }
}

export { type RowShito0806DtoInterface, RowShito0806Dto }
