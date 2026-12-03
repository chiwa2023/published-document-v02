import { RowSozei411713sParliamentDto, type RowSozei411713sParliamentDtoInterface } from './rowSozei411713sParliamentDto';
import { RowSozei411714LocalLegislatorsDto, type RowSozei411714LocalLegislatorsDtoInterface } from './rowSozei411714LocalLegislatorsDto';

interface Sheet411710DonationClassifyDtoInterface {

    /** 人件費項目の合計 */
    kubun: number;

    /** 区分3における国会議員情報 */
    rowSozei411713SupportingMembersParliamentDto: RowSozei411713sParliamentDtoInterface;

    /** 区分4における地方議員・首長情報 */
    rowSozei411714SupportingLocalLegislatorsDto: RowSozei411714LocalLegislatorsDtoInterface;

}

class Sheet411710DonationClassifyDto implements Sheet411710DonationClassifyDtoInterface {

    /** 人件費項目の合計 */
    kubun: number;

    /** 区分3における国会議員情報 */
    rowSozei411713SupportingMembersParliamentDto: RowSozei411713sParliamentDto;

    /** 区分4における地方議員・首長情報 */
    rowSozei411714SupportingLocalLegislatorsDto: RowSozei411714LocalLegislatorsDto;

    constructor() {

        const INIT_NUMBER: number = 0;

        this.kubun = INIT_NUMBER;
        this.rowSozei411713SupportingMembersParliamentDto = new RowSozei411713sParliamentDto();
        this.rowSozei411714SupportingLocalLegislatorsDto = new RowSozei411714LocalLegislatorsDto();
    }
}

export { type Sheet411710DonationClassifyDtoInterface, Sheet411710DonationClassifyDto }
