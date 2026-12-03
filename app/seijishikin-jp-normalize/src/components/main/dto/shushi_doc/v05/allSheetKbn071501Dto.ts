import { Sheet071501OrganizationalActivityDto, type Sheet071501OrganizationalActivityDtoInterface } from './sheet071501OrganizationalActivityDto';

interface AllSheetKbn071501DtoInterface {

    /** 様式7の15の1 */
    list: Sheet071501OrganizationalActivityDtoInterface[];

}

class AllSheetKbn071501Dto implements AllSheetKbn071501DtoInterface {

    /** 様式7の15の1 */
    list: Sheet071501OrganizationalActivityDto[];

    constructor() {
        this.list = [];
    }
}

export { type AllSheetKbn071501DtoInterface, AllSheetKbn071501Dto }
