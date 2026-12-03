import { AbstractWorksheet, type AbstractWorksheetInterface } from './abstractWorksheet';
import { Row070400BorrowedMoneyDto, type Row070400BorrowedMoneyDtoInterface } from './row070400BorrowedMoneyDto';

interface Sheet070400BorrowedMoneyDtoInterface extends AbstractWorksheetInterface {

    /** 項目リスト */
    list: Row070400BorrowedMoneyDtoInterface[];

}

class Sheet070400BorrowedMoneyDto extends AbstractWorksheet implements Sheet070400BorrowedMoneyDtoInterface {

    /** 項目リスト */
    list: Row070400BorrowedMoneyDto[];

    constructor() {
        super();

        this.list = [];
    }
}

export { type Sheet070400BorrowedMoneyDtoInterface, Sheet070400BorrowedMoneyDto }
