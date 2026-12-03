interface RowShito0805DtoInterface {

    /** 行番号 */
    rowNo: number;

    /** 支部名称 */
    sibuName: string;

    /** 金額 */
    amount: number;

    /** 発生日 */
    accrualDate: string;

    /** 目的 */
    purpose: string;

    /** 備考 */
    bikou: string;

    /** 行区分 */
    rowKbn: number;

}

class RowShito0805Dto implements RowShito0805DtoInterface {

    /** 行番号 */
    rowNo: number;

    /** 支部名称 */
    sibuName: string;

    /** 金額 */
    amount: number;

    /** 発生日 */
    accrualDate: string;

    /** 目的 */
    purpose: string;

    /** 備考 */
    bikou: string;

    /** 行区分 */
    rowKbn: number;

    constructor() {

        const INIT_NUMBER: number = 0;
        const INIT_STRING: string = "";

        this.rowNo = INIT_NUMBER;
        this.sibuName = INIT_STRING;
        this.amount = INIT_NUMBER;
        this.accrualDate = INIT_STRING;
        this.purpose = INIT_STRING;
        this.bikou = INIT_STRING;
        this.rowKbn = INIT_NUMBER;
    }
}

export { type RowShito0805DtoInterface, RowShito0805Dto }
