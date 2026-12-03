interface Sheet0807DtoInterface {

    /** 添付書類：領収書の写し */
    copyRecipt: number;

    /** 添付書類：監査意見書 */
    auditOption: number;

    /** 添付書類：本部のみ監査報告書 */
    auditReport: number;

    /** 添付書類：本部が支部から受け取りした支部報告書、監査意見書 */
    shibuDocument: number;

    /** 添付書類：統括文書または支部総括文書 */
    governingDocument: number;

    /** 相違がないか確認 */
    flgConfirm: number;

    /** 宣誓日 */
    accrualDate: string;

}

class Sheet0807Dto implements Sheet0807DtoInterface {

    /** 添付書類：領収書の写し */
    copyRecipt: number;

    /** 添付書類：監査意見書 */
    auditOption: number;

    /** 添付書類：本部のみ監査報告書 */
    auditReport: number;

    /** 添付書類：本部が支部から受け取りした支部報告書、監査意見書 */
    shibuDocument: number;

    /** 添付書類：統括文書または支部総括文書 */
    governingDocument: number;

    /** 相違がないか確認 */
    flgConfirm: number;

    /** 宣誓日 */
    accrualDate: string;

    constructor() {

        const INIT_NUMBER: number = 0;
        const INIT_STRING: string = "";

        this.copyRecipt = INIT_NUMBER;
        this.auditOption = INIT_NUMBER;
        this.auditReport = INIT_NUMBER;
        this.shibuDocument = INIT_NUMBER;
        this.governingDocument = INIT_NUMBER;
        this.flgConfirm = INIT_NUMBER;
        this.accrualDate = INIT_STRING;
    }
}

export { type Sheet0807DtoInterface, Sheet0807Dto }
