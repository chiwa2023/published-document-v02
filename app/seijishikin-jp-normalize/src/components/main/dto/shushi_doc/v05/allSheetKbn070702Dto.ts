import { Sheet070702DonateGroupDto, type Sheet070702DonateGroupDtoInterface } from './sheet070702DonateGroupDto';

interface AllSheetKbn070702DtoInterface {

    /** 様式7の14の2 */
    sheet070702DonateGroupDto: Sheet070702DonateGroupDtoInterface;

}

class AllSheetKbn070702Dto implements AllSheetKbn070702DtoInterface {

    /** 様式7の14の2 */
    sheet070702DonateGroupDto: Sheet070702DonateGroupDto;

    constructor() {
        this.sheet070702DonateGroupDto = new Sheet070702DonateGroupDto();
    }
}

export { type AllSheetKbn070702DtoInterface, AllSheetKbn070702Dto }
