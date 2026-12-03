import { Sheet070703DonatePoliticOrgDto, type Sheet070703DonatePoliticOrgDtoInterface } from './sheet070703DonatePoliticOrgDto';

interface AllSheetKbn070703DtoInterface {

    /** 様式7の7の3 */
    sheet070703DonatePoliticOrgDto: Sheet070703DonatePoliticOrgDtoInterface;

}

class AllSheetKbn070703Dto implements AllSheetKbn070703DtoInterface {

    /** 様式7の7の3 */
    sheet070703DonatePoliticOrgDto: Sheet070703DonatePoliticOrgDto;

    constructor() {
        this.sheet070703DonatePoliticOrgDto = new Sheet070703DonatePoliticOrgDto();
    }
}

export { type AllSheetKbn070703DtoInterface, AllSheetKbn070703Dto }
