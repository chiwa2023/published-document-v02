import { Sheet071300xpenditureItemsDto, type Sheet071300xpenditureItemsDtoInterface } from './sheet071300xpenditureItemsDto';

interface AllSheet0713ListOfExpenditureItemsDtoInterface {

    /** 様式7の13 */
    sheet071300ListOfExpenditureItemsDto: Sheet071300xpenditureItemsDtoInterface;

}

class AllSheet0713ListOfExpenditureItemsDto implements AllSheet0713ListOfExpenditureItemsDtoInterface {

    /** 様式7の13 */
    sheet071300ListOfExpenditureItemsDto: Sheet071300xpenditureItemsDto;

    constructor() {
        this.sheet071300ListOfExpenditureItemsDto = new Sheet071300xpenditureItemsDto();
    }
}

export { type AllSheet0713ListOfExpenditureItemsDtoInterface, AllSheet0713ListOfExpenditureItemsDto }
