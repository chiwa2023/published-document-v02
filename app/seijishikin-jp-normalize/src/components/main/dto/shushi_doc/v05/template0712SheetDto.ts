import { AbstractWorksheet, type AbstractWorksheetInterface } from './abstractWorksheet';
import { Row070812MediationDto, type Row070812MediationDtoInterface } from './row070812MediationDto';

interface Template0712SheetDtoInterface extends AbstractWorksheetInterface {

    /** パーティ名称 */
    partyName: string;

    /** 通し番号 */
    sortNo: string;

    /** 項目リスト */
    list: Row070812MediationDtoInterface[];

}

class Template0712SheetDto extends AbstractWorksheet implements Template0712SheetDtoInterface {

    /** パーティ名称 */
    partyName: string;

    /** 通し番号 */
    sortNo: string;

    /** 項目リスト */
    list: Row070812MediationDto[];

    constructor() {
        super();

        const INIT_STRING: string = "";

        this.partyName = INIT_STRING;
        this.sortNo = INIT_STRING;
        this.list = [];
    }
}

export { type Template0712SheetDtoInterface, Template0712SheetDto }
