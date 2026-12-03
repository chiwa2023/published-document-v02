import { Sheet070801MediationPersonDto, type Sheet070801MediationPersonDtoInterface } from './sheet070801MediationPersonDto';

interface AllSheetKbn070801DtoInterface {

    /** 様式7の08の1 */
    sheet070801MediationPersonDto: Sheet070801MediationPersonDtoInterface;

}

class AllSheetKbn070801Dto implements AllSheetKbn070801DtoInterface {

    /** 様式7の08の1 */
    sheet070801MediationPersonDto: Sheet070801MediationPersonDto;

    constructor() {
        this.sheet070801MediationPersonDto = new Sheet070801MediationPersonDto();
    }
}

export { type AllSheetKbn070801DtoInterface, AllSheetKbn070801Dto }
