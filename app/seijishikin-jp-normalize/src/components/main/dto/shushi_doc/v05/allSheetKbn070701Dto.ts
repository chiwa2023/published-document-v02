import { Sheet070701DonatePersonDto, type Sheet070701DonatePersonDtoInterface } from './sheet070701DonatePersonDto';

interface AllSheetKbn070701DtoInterface {

    /** 様式7の7の1 */
    sheet070701DonatePersonDto: Sheet070701DonatePersonDtoInterface;

}

class AllSheetKbn070701Dto implements AllSheetKbn070701DtoInterface {

    /** 様式7の7の1 */
    sheet070701DonatePersonDto: Sheet070701DonatePersonDto;

    constructor() {
        this.sheet070701DonatePersonDto = new Sheet070701DonatePersonDto();
    }
}

export { type AllSheetKbn070701DtoInterface, AllSheetKbn070701Dto }
