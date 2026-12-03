interface Sheet071700SummaryTableOfAssetsDtoInterface {

    /** 土地報告フラグ */
    flgTochi: number;

    /** 備考土地 */
    bikouTochi: string;

    /** 建物報告フラグ */
    flgTatemono: number;

    /** 備考建物 */
    bikouTatemono: string;

    /** 借地件報告フラグ */
    flgShakuchiken: number;

    /** 備考借地権 */
    bikouShakuchiken: string;

    /** 動産報告フラグ */
    flgDohsan: number;

    /** 動産借入 */
    bikouDohsan: string;

    /** 預金報告フラグ */
    flgYokin: number;

    /** 備考預金 */
    bikouYokin: string;

    /** 信託報告フラグ */
    flgShintaku: number;

    /** 備考信託 */
    bikouShintaku: string;

    /** 証券報告フラグ */
    flgShouken: number;

    /** 備考証券 */
    bikouShouken: string;

    /** 出資報告フラグ */
    flgShusshi: number;

    /** 備考出資 */
    bikouShusshi: string;

    /** 貸付報告フラグ */
    flgKashitsuke: number;

    /** 備考貸付 */
    bikouKashitsuke: string;

    /** 敷金報告フラグ */
    flgShikikin: number;

    /** 備考敷金 */
    bikouShikikin: string;

    /** 施設利用報告フラグ */
    flgShisetsuRiyou: number;

    /** 備考施設利用 */
    bikouShisetsuRiyou: string;

    /** 借入報告フラグ */
    flgKairiire: number;

    /** 備考借入 */
    bikouKariire: string;

}

class Sheet071700SummaryTableOfAssetsDto implements Sheet071700SummaryTableOfAssetsDtoInterface {

    /** 土地報告フラグ */
    flgTochi: number;

    /** 備考土地 */
    bikouTochi: string;

    /** 建物報告フラグ */
    flgTatemono: number;

    /** 備考建物 */
    bikouTatemono: string;

    /** 借地件報告フラグ */
    flgShakuchiken: number;

    /** 備考借地権 */
    bikouShakuchiken: string;

    /** 動産報告フラグ */
    flgDohsan: number;

    /** 動産借入 */
    bikouDohsan: string;

    /** 預金報告フラグ */
    flgYokin: number;

    /** 備考預金 */
    bikouYokin: string;

    /** 信託報告フラグ */
    flgShintaku: number;

    /** 備考信託 */
    bikouShintaku: string;

    /** 証券報告フラグ */
    flgShouken: number;

    /** 備考証券 */
    bikouShouken: string;

    /** 出資報告フラグ */
    flgShusshi: number;

    /** 備考出資 */
    bikouShusshi: string;

    /** 貸付報告フラグ */
    flgKashitsuke: number;

    /** 備考貸付 */
    bikouKashitsuke: string;

    /** 敷金報告フラグ */
    flgShikikin: number;

    /** 備考敷金 */
    bikouShikikin: string;

    /** 施設利用報告フラグ */
    flgShisetsuRiyou: number;

    /** 備考施設利用 */
    bikouShisetsuRiyou: string;

    /** 借入報告フラグ */
    flgKairiire: number;

    /** 備考借入 */
    bikouKariire: string;

    constructor() {

        const INIT_NUMBER: number = 0;
        const INIT_STRING: string = "";

        this.flgTochi = INIT_NUMBER;
        this.bikouTochi = INIT_STRING;
        this.flgTatemono = INIT_NUMBER;
        this.bikouTatemono = INIT_STRING;
        this.flgShakuchiken = INIT_NUMBER;
        this.bikouShakuchiken = INIT_STRING;
        this.flgDohsan = INIT_NUMBER;
        this.bikouDohsan = INIT_STRING;
        this.flgYokin = INIT_NUMBER;
        this.bikouYokin = INIT_STRING;
        this.flgShintaku = INIT_NUMBER;
        this.bikouShintaku = INIT_STRING;
        this.flgShouken = INIT_NUMBER;
        this.bikouShouken = INIT_STRING;
        this.flgShusshi = INIT_NUMBER;
        this.bikouShusshi = INIT_STRING;
        this.flgKashitsuke = INIT_NUMBER;
        this.bikouKashitsuke = INIT_STRING;
        this.flgShikikin = INIT_NUMBER;
        this.bikouShikikin = INIT_STRING;
        this.flgShisetsuRiyou = INIT_NUMBER;
        this.bikouShisetsuRiyou = INIT_STRING;
        this.flgKairiire = INIT_NUMBER;
        this.bikouKariire = INIT_STRING;
    }
}

export { type Sheet071700SummaryTableOfAssetsDtoInterface, Sheet071700SummaryTableOfAssetsDto }
