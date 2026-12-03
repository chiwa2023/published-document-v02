import { Sheet070803MediationPoliticOrgDto, type Sheet070803MediationPoliticOrgDtoInterface } from './sheet070803MediationPoliticOrgDto';

interface AllSheetKbn070803DtoInterface {

    /** 様式7の08の3 */
    sheet070803MediationPoliticOrgDto: Sheet070803MediationPoliticOrgDtoInterface;

}

class AllSheetKbn070803Dto implements AllSheetKbn070803DtoInterface {

    /** 様式7の08の3 */
    sheet070803MediationPoliticOrgDto: Sheet070803MediationPoliticOrgDto;

    constructor() {
        this.sheet070803MediationPoliticOrgDto = new Sheet070803MediationPoliticOrgDto();
    }
}

export { type AllSheetKbn070803DtoInterface, AllSheetKbn070803Dto }
