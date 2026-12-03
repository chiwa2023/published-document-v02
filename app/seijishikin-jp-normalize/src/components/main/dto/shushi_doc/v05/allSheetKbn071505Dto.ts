import { Sheet071505PartyHostingFeeDto, type Sheet071505PartyHostingFeeDtoInterface } from './sheet071505PartyHostingFeeDto';

interface AllSheetKbn071505DtoInterface {

    /** 様式7の15の5 */
    list: Sheet071505PartyHostingFeeDtoInterface[];

}

class AllSheetKbn071505Dto implements AllSheetKbn071505DtoInterface {

    /** 様式7の15の5 */
    list: Sheet071505PartyHostingFeeDto[];

    constructor() {
        this.list = [];
    }
}

export { type AllSheetKbn071505DtoInterface, AllSheetKbn071505Dto }
