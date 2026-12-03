interface Row070400BorrowedMoneyDtoInterface {

    /** 連番 */
    ichirenNo: number;

    /** 借り先 */
    karisaki: string;

    /** 金額 */
    kingaku: number;

    /** 備考 */
    bikou: string;

}

class Row070400BorrowedMoneyDto implements Row070400BorrowedMoneyDtoInterface {

    /** 連番 */
    ichirenNo: number;

    /** 借り先 */
    karisaki: string;

    /** 金額 */
    kingaku: number;

    /** 備考 */
    bikou: string;

    constructor() {

        const INIT_NUMBER: number = 0;
        const INIT_STRING: string = "";

        this.ichirenNo = INIT_NUMBER;
        this.karisaki = INIT_STRING;
        this.kingaku = INIT_NUMBER;
        this.bikou = INIT_STRING;
    }
}

export { type Row070400BorrowedMoneyDtoInterface, Row070400BorrowedMoneyDto }
