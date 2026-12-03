interface Row070300JournalAndOtherDtoInterface {

    /** 連番 */
    ichirenNo: number;

    /** 事業の種類 */
    jigyoNoShurui: string;

    /** 金額 */
    kingaku: number;

    /** 備考 */
    bikou: string;

}

class Row070300JournalAndOtherDto implements Row070300JournalAndOtherDtoInterface {

    /** 連番 */
    ichirenNo: number;

    /** 事業の種類 */
    jigyoNoShurui: string;

    /** 金額 */
    kingaku: number;

    /** 備考 */
    bikou: string;

    constructor() {

        const INIT_NUMBER: number = 0;
        const INIT_STRING: string = "";

        this.ichirenNo = INIT_NUMBER;
        this.jigyoNoShurui = INIT_STRING;
        this.kingaku = INIT_NUMBER;
        this.bikou = INIT_STRING;
    }
}

export { type Row070300JournalAndOtherDtoInterface, Row070300JournalAndOtherDto }
