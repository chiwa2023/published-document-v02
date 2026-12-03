import { AbstractWorksheet, type AbstractWorksheetInterface } from './abstractWorksheet';
import { Row071600ExpendituresGrantsDto, type Row071600ExpendituresGrantsDtoInterface } from './row071600ExpendituresGrantsDto';

interface Sheet071600RelatedToGrantsDtoInterface extends AbstractWorksheetInterface {

    /** 項目リスト */
    list: Row071600ExpendituresGrantsDtoInterface[];

}

class Sheet071600RelatedToGrantsDto extends AbstractWorksheet implements Sheet071600RelatedToGrantsDtoInterface {

    /** 項目リスト */
    list: Row071600ExpendituresGrantsDto[];

    constructor() {
        super();

        this.list = [];
    }
}

export { type Sheet071600RelatedToGrantsDtoInterface, Sheet071600RelatedToGrantsDto }
