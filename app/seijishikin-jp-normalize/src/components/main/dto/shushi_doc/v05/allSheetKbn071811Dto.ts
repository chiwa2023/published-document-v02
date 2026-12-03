import { Sheet071811FacilityUsageRightsDto, type Sheet071811FacilityUsageRightsDtoInterface } from './sheet071811FacilityUsageRightsDto';

interface AllSheetKbn071811DtoInterface {

    /** 様式7の18の11 */
    sheet071811FacilityUsageRightsAmongAssetsDto: Sheet071811FacilityUsageRightsDtoInterface;

}

class AllSheetKbn071811Dto implements AllSheetKbn071811DtoInterface {

    /** 様式7の18の11 */
    sheet071811FacilityUsageRightsAmongAssetsDto: Sheet071811FacilityUsageRightsDto;

    constructor() {
        this.sheet071811FacilityUsageRightsAmongAssetsDto = new Sheet071811FacilityUsageRightsDto();
    }
}

export { type AllSheetKbn071811DtoInterface, AllSheetKbn071811Dto }
