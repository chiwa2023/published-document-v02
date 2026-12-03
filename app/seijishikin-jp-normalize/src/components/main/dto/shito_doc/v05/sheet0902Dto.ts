interface Sheet0902DtoInterface {

    /** 項目 */
    itemName: string;

    /** 摘要 */
    digest: string;

    /** 政治団体名称 */
    dantaiName: string;

}

class Sheet0902Dto implements Sheet0902DtoInterface {

    /** 項目 */
    itemName: string;

    /** 摘要 */
    digest: string;

    /** 政治団体名称 */
    dantaiName: string;

    constructor() {

        const INIT_STRING: string = "";

        this.itemName = INIT_STRING;
        this.digest = INIT_STRING;
        this.dantaiName = INIT_STRING;
    }
}

export { type Sheet0902DtoInterface, Sheet0902Dto }
