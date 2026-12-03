import { Template0714SheetDto, type Template0714SheetDtoInterface } from './template0714SheetDto';

interface Sheet071403OfficeExpensesDtoInterface extends Template0714SheetDtoInterface {
}

class Sheet071403OfficeExpensesDto extends Template0714SheetDto implements Sheet071403OfficeExpensesDtoInterface {
    constructor() {
        super();
    }
}

export { type Sheet071403OfficeExpensesDtoInterface, Sheet071403OfficeExpensesDto }
