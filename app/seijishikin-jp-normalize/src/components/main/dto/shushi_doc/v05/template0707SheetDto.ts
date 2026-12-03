import { AbstractWorksheet, type AbstractWorksheetInterface } from './abstractWorksheet';
import { Row070711DonateDto, type Row070711DonateDtoInterface } from './row070711DonateDto';

interface Template0707SheetDtoInterface extends AbstractWorksheetInterface {

    /** その他の合計 */
    sonotaTotal: string;

    /** 項目リスト */
    list: Row070711DonateDtoInterface[];

}

class Template0707SheetDto extends AbstractWorksheet implements Template0707SheetDtoInterface {

    /** その他の合計 */
    sonotaTotal: string;

    /** 項目リスト */
    list: Row070711DonateDto[];

    constructor() {
        super();

        const INIT_STRING: string = "";

        this.sonotaTotal = INIT_STRING;
        this.list = [];
    }
}

export { type Template0707SheetDtoInterface, Template0707SheetDto }
