import { Sheet070802MediationGroupDto, type Sheet070802MediationGroupDtoInterface } from './sheet070802MediationGroupDto';

interface AllSheetKbn070802DtoInterface {

    /** 様式7の08の2 */
    sheet070802MediationGroupDto: Sheet070802MediationGroupDtoInterface;

}

class AllSheetKbn070802Dto implements AllSheetKbn070802DtoInterface {

    /** 様式7の08の2 */
    sheet070802MediationGroupDto: Sheet070802MediationGroupDto;

    constructor() {
        this.sheet070802MediationGroupDto = new Sheet070802MediationGroupDto();
    }
}

export { type AllSheetKbn070802DtoInterface, AllSheetKbn070802Dto }
