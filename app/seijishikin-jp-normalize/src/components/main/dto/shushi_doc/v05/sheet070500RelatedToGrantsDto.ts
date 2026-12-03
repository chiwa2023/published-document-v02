import { AbstractWorksheet, type AbstractWorksheetInterface } from './abstractWorksheet';
import { Row070500RelatedToGrantsDto, type Row070500RelatedToGrantsDtoInterface } from './row070500RelatedToGrantsDto';

interface Sheet070500RelatedToGrantsDtoInterface extends AbstractWorksheetInterface {

    /** 項目リスト */
    list: Row070500RelatedToGrantsDtoInterface[];

}

class Sheet070500RelatedToGrantsDto extends AbstractWorksheet implements Sheet070500RelatedToGrantsDtoInterface {

    /** 項目リスト */
    list: Row070500RelatedToGrantsDto[];

    constructor() {
        super();

        this.list = [];
    }
}

export { type Sheet070500RelatedToGrantsDtoInterface, Sheet070500RelatedToGrantsDto }
