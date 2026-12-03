interface AllBookHeaderDtoInterface {

    /** バージョン番号 */
    version: string;

    /** アプリ名称 */
    appName: string;

    /** ファイルフォーマット名称 */
    fileFormatNo: string;

    /** 告示フラグ */
    flgKokuji: string;

    /** 帳簿アプリバージョン */
    chouboAppVer: string;

}

class AllBookHeaderDto implements AllBookHeaderDtoInterface {

    /** バージョン番号 */
    version: string;

    /** アプリ名称 */
    appName: string;

    /** ファイルフォーマット名称 */
    fileFormatNo: string;

    /** 告示フラグ */
    flgKokuji: string;

    /** 帳簿アプリバージョン */
    chouboAppVer: string;

    constructor() {

        const INIT_STRING: string = "";

        this.version = "20191220";
        this.appName = "収支報告書作成ソフト〔収支報告書作成ソフト〕";
        this.fileFormatNo = INIT_STRING;
        this.flgKokuji = INIT_STRING;
        this.chouboAppVer = "20150701";
    }
}

export { type AllBookHeaderDtoInterface, AllBookHeaderDto }
