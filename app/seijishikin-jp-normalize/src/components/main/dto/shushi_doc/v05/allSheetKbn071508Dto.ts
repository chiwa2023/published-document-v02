import { Sheet071508DonationsGrantsDto, type Sheet071508DonationsGrantsDtoInterface } from './sheet071508DonationsGrantsDto';

interface AllSheetKbn071508DtoInterface {

    /** 様式7の15の8 */
    list: Sheet071508DonationsGrantsDtoInterface[];

}

class AllSheetKbn071508Dto implements AllSheetKbn071508DtoInterface {

    /** 様式7の15の8 */
    list: Sheet071508DonationsGrantsDto[];

    constructor() {
        this.list = [];
    }
}

export { type AllSheetKbn071508DtoInterface, AllSheetKbn071508Dto }
