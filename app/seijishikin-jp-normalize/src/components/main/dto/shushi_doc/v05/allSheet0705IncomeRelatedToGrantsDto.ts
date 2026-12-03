import { Sheet070500RelatedToGrantsDto, type Sheet070500RelatedToGrantsDtoInterface } from './sheet070500RelatedToGrantsDto';

interface AllSheet0705IncomeRelatedToGrantsDtoInterface {

    /** 様式7の5 */
    sheet070500IncomeRelatedToGrantsDto: Sheet070500RelatedToGrantsDtoInterface;

}

class AllSheet0705IncomeRelatedToGrantsDto implements AllSheet0705IncomeRelatedToGrantsDtoInterface {

    /** 様式7の5 */
    sheet070500IncomeRelatedToGrantsDto: Sheet070500RelatedToGrantsDto;

    constructor() {
        this.sheet070500IncomeRelatedToGrantsDto = new Sheet070500RelatedToGrantsDto();
    }
}

export { type AllSheet0705IncomeRelatedToGrantsDtoInterface, AllSheet0705IncomeRelatedToGrantsDto }
