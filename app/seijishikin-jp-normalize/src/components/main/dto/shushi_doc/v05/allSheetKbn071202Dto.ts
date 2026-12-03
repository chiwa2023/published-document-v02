import { Sheet071202MediationPartyGroupDto, type Sheet071202MediationPartyGroupDtoInterface } from './sheet071202MediationPartyGroupDto';

interface AllSheetKbn071202DtoInterface {

    /** 様式7の12の2リスト */
    list: Sheet071202MediationPartyGroupDtoInterface[];

}

class AllSheetKbn071202Dto implements AllSheetKbn071202DtoInterface {

    /** 様式7の12の2リスト */
    list: Sheet071202MediationPartyGroupDto[];

    constructor() {
        this.list = [];
    }
}

export { type AllSheetKbn071202DtoInterface, AllSheetKbn071202Dto }
