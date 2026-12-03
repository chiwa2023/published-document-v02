import { Sheet071102ConsiderationPartyGroupDto, type Sheet071102ConsiderationPartyGroupDtoInterface } from './sheet071102ConsiderationPartyGroupDto';

interface AllSheetKbn071102DtoInterface {

    /** 様式7の11の2リスト */
    list: Sheet071102ConsiderationPartyGroupDtoInterface[];

}

class AllSheetKbn071102Dto implements AllSheetKbn071102DtoInterface {

    /** 様式7の11の2リスト */
    list: Sheet071102ConsiderationPartyGroupDto[];

    constructor() {
        this.list = [];
    }
}

export { type AllSheetKbn071102DtoInterface, AllSheetKbn071102Dto }
