import { Sheet071203MediationPartyPoliOrgDto, type Sheet071203MediationPartyPoliOrgDtoInterface } from './sheet071203MediationPartyPoliOrgDto';

interface AllSheetKbn071203DtoInterface {

    /** 様式7の12の3リスト */
    list: Sheet071203MediationPartyPoliOrgDtoInterface[];

}

class AllSheetKbn071203Dto implements AllSheetKbn071203DtoInterface {

    /** 様式7の12の3リスト */
    list: Sheet071203MediationPartyPoliOrgDto[];

    constructor() {
        this.list = [];
    }
}

export { type AllSheetKbn071203DtoInterface, AllSheetKbn071203Dto }
