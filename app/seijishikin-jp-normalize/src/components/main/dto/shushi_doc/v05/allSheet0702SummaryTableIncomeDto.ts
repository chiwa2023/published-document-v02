import { Sheet070200SummaryIncomeDto, type Sheet070200SummaryIncomeDtoInterface } from './sheet070200SummaryIncomeDto';

interface AllSheet0702SummaryTableIncomeDtoInterface {

    /** 様式7の2の1 */
    sheet070200SummaryTableIncomeExpenditureDto: Sheet070200SummaryIncomeDtoInterface;

}

class AllSheet0702SummaryTableIncomeDto implements AllSheet0702SummaryTableIncomeDtoInterface {

    /** 様式7の2の1 */
    sheet070200SummaryTableIncomeExpenditureDto: Sheet070200SummaryIncomeDto;

    constructor() {
        this.sheet070200SummaryTableIncomeExpenditureDto = new Sheet070200SummaryIncomeDto();
    }
}

export { type AllSheet0702SummaryTableIncomeDtoInterface, AllSheet0702SummaryTableIncomeDto }
