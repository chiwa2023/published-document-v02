interface RowSozei411714LocalLegislatorsDtoInterface {

    /** 議員・首長の名前 */
    name: string;

    /** 立候補した選挙名称 */
    senkyo: string;

    /** 立候補した日付 */
    accrualDate: string;

}

class RowSozei411714LocalLegislatorsDto implements RowSozei411714LocalLegislatorsDtoInterface {

    /** 議員・首長の名前 */
    name: string;

    /** 立候補した選挙名称 */
    senkyo: string;

    /** 立候補した日付 */
    accrualDate: string;

    constructor() {

        const INIT_STRING: string = "";

        this.name = INIT_STRING;
        this.senkyo = INIT_STRING;
        this.accrualDate = INIT_STRING;
    }
}

export { type RowSozei411714LocalLegislatorsDtoInterface, RowSozei411714LocalLegislatorsDto }
