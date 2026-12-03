import { AbstractWorksheet, type AbstractWorksheetInterface } from './abstractWorksheet';
import { Row070812MediationDto, type Row070812MediationDtoInterface } from './row070812MediationDto';

interface Template0708SheetDtoInterface extends AbstractWorksheetInterface {

    /** その他の合計 */
    sonotaTotal: string;

    /** 項目リスト */
    list: Row070812MediationDtoInterface[];

}

class Template0708SheetDto extends AbstractWorksheet implements Template0708SheetDtoInterface {

    /** その他の合計 */
    sonotaTotal: string;

    /** 項目リスト */
    list: Row070812MediationDto[];

    constructor() {
        super();

        const INIT_STRING: string = "";

        this.sonotaTotal = INIT_STRING;
        this.list = [];
    }
}

export { type Template0708SheetDtoInterface, Template0708SheetDto }
