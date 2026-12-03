interface Sheet070200SummaryIncomeDtoInterface {

    /** 収入総額 */
    shunyuGokei: number;

    /** 前年からの繰越額 */
    zennenKurikoshi: number;

    /** 本年の収入額 */
    honnenShunyu: number;

    /** 支出総額 */
    shishutsuGoukei: number;

    /** 翌年への繰越額 */
    yokunenKurikoshi: number;

    /** 個人の党費または会費を納入金額 */
    kojiFutanGoukei: string;

    /** 党費または会費を納入した員数 */
    kojiFutanSuu: string;

    /** 個人寄付の合計 */
    kojinKifuGoukei: number;

    /** 個人寄付備考 */
    kojinKifuBikou: string;

    /** 特定寄付合計 */
    tokuteiKifuGoukei: number;

    /** うち特定寄付備考 */
    tokuteiKifuBikou: string;

    /** 法人寄付合計 */
    houjinKifuGoukei: number;

    /** 法人寄付備考 */
    houjinKifuBiko: string;

    /** 政治団体寄付合計 */
    seijiDantaiKifuGoukei: number;

    /** 政治団体寄付備考 */
    seijiDantaiKifuBikou: string;

    /** 寄付小計合計 */
    kifuShoukeiGoukei: number;

    /** 寄付小計合計備考 */
    kifuShoukeiBikou: string;

    /** 寄付のうちあっせんによるもの合計 */
    assenGoukei: number;

    /** 寄付のうちあっせんによるもの合計備考 */
    assenBikou: string;

    /** 政党匿名寄付の合計 */
    tokumeiKifuGoukei: number;

    /** 政党匿名寄付の合計備考 */
    tokumeiKifuBikou: string;

    /** 寄付総合計 */
    kifuSoGoukei: number;

    /** 寄付総合計備考 */
    kifuSoGoukeiBikou: string;

}

class Sheet070200SummaryIncomeDto implements Sheet070200SummaryIncomeDtoInterface {

    /** 収入総額 */
    shunyuGokei: number;

    /** 前年からの繰越額 */
    zennenKurikoshi: number;

    /** 本年の収入額 */
    honnenShunyu: number;

    /** 支出総額 */
    shishutsuGoukei: number;

    /** 翌年への繰越額 */
    yokunenKurikoshi: number;

    /** 個人の党費または会費を納入金額 */
    kojiFutanGoukei: string;

    /** 党費または会費を納入した員数 */
    kojiFutanSuu: string;

    /** 個人寄付の合計 */
    kojinKifuGoukei: number;

    /** 個人寄付備考 */
    kojinKifuBikou: string;

    /** 特定寄付合計 */
    tokuteiKifuGoukei: number;

    /** うち特定寄付備考 */
    tokuteiKifuBikou: string;

    /** 法人寄付合計 */
    houjinKifuGoukei: number;

    /** 法人寄付備考 */
    houjinKifuBiko: string;

    /** 政治団体寄付合計 */
    seijiDantaiKifuGoukei: number;

    /** 政治団体寄付備考 */
    seijiDantaiKifuBikou: string;

    /** 寄付小計合計 */
    kifuShoukeiGoukei: number;

    /** 寄付小計合計備考 */
    kifuShoukeiBikou: string;

    /** 寄付のうちあっせんによるもの合計 */
    assenGoukei: number;

    /** 寄付のうちあっせんによるもの合計備考 */
    assenBikou: string;

    /** 政党匿名寄付の合計 */
    tokumeiKifuGoukei: number;

    /** 政党匿名寄付の合計備考 */
    tokumeiKifuBikou: string;

    /** 寄付総合計 */
    kifuSoGoukei: number;

    /** 寄付総合計備考 */
    kifuSoGoukeiBikou: string;

    constructor() {

        const INIT_NUMBER: number = 0;
        const INIT_STRING: string = "";

        this.shunyuGokei = INIT_NUMBER;
        this.zennenKurikoshi = INIT_NUMBER;
        this.honnenShunyu = INIT_NUMBER;
        this.shishutsuGoukei = INIT_NUMBER;
        this.yokunenKurikoshi = INIT_NUMBER;
        this.kojiFutanGoukei = INIT_STRING;
        this.kojiFutanSuu = INIT_STRING;
        this.kojinKifuGoukei = INIT_NUMBER;
        this.kojinKifuBikou = INIT_STRING;
        this.tokuteiKifuGoukei = INIT_NUMBER;
        this.tokuteiKifuBikou = INIT_STRING;
        this.houjinKifuGoukei = INIT_NUMBER;
        this.houjinKifuBiko = INIT_STRING;
        this.seijiDantaiKifuGoukei = INIT_NUMBER;
        this.seijiDantaiKifuBikou = INIT_STRING;
        this.kifuShoukeiGoukei = INIT_NUMBER;
        this.kifuShoukeiBikou = INIT_STRING;
        this.assenGoukei = INIT_NUMBER;
        this.assenBikou = INIT_STRING;
        this.tokumeiKifuGoukei = INIT_NUMBER;
        this.tokumeiKifuBikou = INIT_STRING;
        this.kifuSoGoukei = INIT_NUMBER;
        this.kifuSoGoukeiBikou = INIT_STRING;
    }
}

export { type Sheet070200SummaryIncomeDtoInterface, Sheet070200SummaryIncomeDto }
