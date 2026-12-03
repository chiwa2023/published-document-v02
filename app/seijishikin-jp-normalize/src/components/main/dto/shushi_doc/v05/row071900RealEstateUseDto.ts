interface Row071900RealEstateUseDtoInterface {

    /** 連番 */
    ichirenNo: number;

    /** 摘要 */
    tekiyou: string;

    /** 用途 */
    youto: string;

    /** 使用者と代表者との関係 */
    kankeiShiyousha: string;

    /** 使用の用途 */
    shiyouYouto: string;

    /** 使用面積 */
    shiyouMenseki: string;

    /** 使用価格 */
    shiyouKakaku: number;

}

class Row071900RealEstateUseDto implements Row071900RealEstateUseDtoInterface {

    /** 連番 */
    ichirenNo: number;

    /** 摘要 */
    tekiyou: string;

    /** 用途 */
    youto: string;

    /** 使用者と代表者との関係 */
    kankeiShiyousha: string;

    /** 使用の用途 */
    shiyouYouto: string;

    /** 使用面積 */
    shiyouMenseki: string;

    /** 使用価格 */
    shiyouKakaku: number;

    constructor() {

        const INIT_NUMBER: number = 0;
        const INIT_STRING: string = "";

        this.ichirenNo = INIT_NUMBER;
        this.tekiyou = INIT_STRING;
        this.youto = INIT_STRING;
        this.kankeiShiyousha = INIT_STRING;
        this.shiyouYouto = INIT_STRING;
        this.shiyouMenseki = INIT_STRING;
        this.shiyouKakaku = INIT_NUMBER;
    }
}

export { type Row071900RealEstateUseDtoInterface, Row071900RealEstateUseDto }
