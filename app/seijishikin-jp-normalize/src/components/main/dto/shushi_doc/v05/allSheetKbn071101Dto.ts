import { Sheet071101ConsiderationPartyPerspnalDto, type Sheet071101ConsiderationPartyPerspnalDtoInterface } from './sheet071101ConsiderationPartyPerspnalDto';

interface AllSheetKbn071101DtoInterface {

    /** 様式7の11の1リスト */
    list: Sheet071101ConsiderationPartyPerspnalDtoInterface[];

}

class AllSheetKbn071101Dto implements AllSheetKbn071101DtoInterface {

    /** 様式7の11の1リスト */
    list: Sheet071101ConsiderationPartyPerspnalDto[];

    constructor() {
        this.list = [];
    }
}

export { type AllSheetKbn071101DtoInterface, AllSheetKbn071101Dto }
