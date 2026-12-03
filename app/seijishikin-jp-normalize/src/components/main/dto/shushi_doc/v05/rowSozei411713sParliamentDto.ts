interface RowSozei411713sParliamentDtoInterface {

    /** 国会議員名 */
    giinName: string;

}

class RowSozei411713sParliamentDto implements RowSozei411713sParliamentDtoInterface {

    /** 国会議員名 */
    giinName: string;

    constructor() {

        const INIT_STRING: string = "";

        this.giinName = INIT_STRING;
    }
}

export { type RowSozei411713sParliamentDtoInterface, RowSozei411713sParliamentDto }
