import { Sheet071201MediationPartyPersonalDto, type Sheet071201MediationPartyPersonalDtoInterface } from './sheet071201MediationPartyPersonalDto';

interface AllSheetKbn071201DtoInterface {

    /** 様式7の12の1リスト */
    list: Sheet071201MediationPartyPersonalDtoInterface[];

}

class AllSheetKbn071201Dto implements AllSheetKbn071201DtoInterface {

    /** 様式7の12の1リスト */
    list: Sheet071201MediationPartyPersonalDto[];

    constructor() {
        this.list = [];
    }
}

export { type AllSheetKbn071201DtoInterface, AllSheetKbn071201Dto }
