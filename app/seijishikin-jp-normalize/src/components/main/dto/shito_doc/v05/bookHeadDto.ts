interface BookHeadDtoInterface {

    /** バージョン番号 */
    version: string;

    /** アプリ名称 */
    apliName: string;

    /** アプリフラグ */
    flgApli: string;

    /** 本部フラグ */
    flgHonbu: string;

}

class BookHeadDto implements BookHeadDtoInterface {

    /** バージョン番号 */
    version: string;

    /** アプリ名称 */
    apliName: string;

    /** アプリフラグ */
    flgApli: string;

    /** 本部フラグ */
    flgHonbu: string;

    constructor() {

        const INIT_STRING: string = "";

        this.version = INIT_STRING;
        this.apliName = INIT_STRING;
        this.flgApli = INIT_STRING;
        this.flgHonbu = INIT_STRING;
    }
}

export { type BookHeadDtoInterface, BookHeadDto }
