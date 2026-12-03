import { AbstractWorksheet, type AbstractWorksheetInterface } from './abstractWorksheet';
import { Row070711DonateDto, type Row070711DonateDtoInterface } from './row070711DonateDto';

interface Template0711SheetDtoInterface extends AbstractWorksheetInterface {

    /** パーティ名称 */
    partyName: string;

    /** 通し番号 */
    sortNo: string;

    /** 項目リスト */
    list: Row070711DonateDtoInterface[];

}

class Template0711SheetDto extends AbstractWorksheet implements Template0711SheetDtoInterface {

    /** パーティ名称 */
    partyName: string;

    /** 通し番号 */
    sortNo: string;

    /** 項目リスト */
    list: Row070711DonateDto[];

    constructor() {
        super();

        const INIT_STRING: string = "";

        this.partyName = INIT_STRING;
        this.sortNo = INIT_STRING;
        this.list = [];
    }
}

export { type Template0711SheetDtoInterface, Template0711SheetDto }
