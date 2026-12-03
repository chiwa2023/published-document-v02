import { Sheet070100CoverOrganizationDto, type Sheet070100CoverOrganizationDtoInterface } from './sheet070100CoverOrganizationDto';

interface AllSheet0701CoverAndOrganizationDetailsDtoInterface {

    /** 様式7の1 */
    sheet070100CoverAndOrganizationDetailsDto: Sheet070100CoverOrganizationDtoInterface;

}

class AllSheet0701CoverAndOrganizationDetailsDto implements AllSheet0701CoverAndOrganizationDetailsDtoInterface {

    /** 様式7の1 */
    sheet070100CoverAndOrganizationDetailsDto: Sheet070100CoverOrganizationDto;

    constructor() {
        this.sheet070100CoverAndOrganizationDetailsDto = new Sheet070100CoverOrganizationDto();
    }
}

export { type AllSheet0701CoverAndOrganizationDetailsDtoInterface, AllSheet0701CoverAndOrganizationDetailsDto }
