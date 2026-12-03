interface SitoUmuFlgDtoInterface {

    /** データ存在の有無一覧テキスト */
    umuStatusText: string;

}

class SitoUmuFlgDto implements SitoUmuFlgDtoInterface {

    /** データ存在の有無一覧テキスト */
    umuStatusText: string;

    constructor() {

        const INIT_STRING: string = "";

        this.umuStatusText = INIT_STRING;
    }
}

export { type SitoUmuFlgDtoInterface, SitoUmuFlgDto }
