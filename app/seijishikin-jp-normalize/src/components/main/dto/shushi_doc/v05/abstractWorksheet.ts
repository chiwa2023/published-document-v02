interface AbstractWorksheetInterface {

    /** シートの合計 */
    pageTotal: number;

}

class AbstractWorksheet implements AbstractWorksheetInterface {

    /** シートの合計 */
    pageTotal: number;

    constructor() {

        const INIT_NUMBER: number = 0;

        this.pageTotal = INIT_NUMBER;
    }
}

export { type AbstractWorksheetInterface, AbstractWorksheet }
