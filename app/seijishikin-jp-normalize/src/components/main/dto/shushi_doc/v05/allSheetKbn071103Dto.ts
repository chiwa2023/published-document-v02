import { Sheet071103ConsiderationPartyPoliticOrgDto, type Sheet071103ConsiderationPartyPoliticOrgDtoInterface } from './sheet071103ConsiderationPartyPoliticOrgDto';

interface AllSheetKbn071103DtoInterface {

    /** 様式7の11の3リスト */
    list: Sheet071103ConsiderationPartyPoliticOrgDtoInterface[];

}

class AllSheetKbn071103Dto implements AllSheetKbn071103DtoInterface {

    /** 様式7の11の3リスト */
    list: Sheet071103ConsiderationPartyPoliticOrgDto[];

    constructor() {
        this.list = [];
    }
}

export { type AllSheetKbn071103DtoInterface, AllSheetKbn071103Dto }
