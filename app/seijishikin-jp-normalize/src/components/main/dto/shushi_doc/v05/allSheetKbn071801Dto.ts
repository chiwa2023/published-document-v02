import { Sheet071801LandAmongAssetsDto, type Sheet071801LandAmongAssetsDtoInterface } from './sheet071801LandAmongAssetsDto';

interface AllSheetKbn071801DtoInterface {

    /** 様式7の18の1 */
    sheet071801LandAmongAssetsDto: Sheet071801LandAmongAssetsDtoInterface;

}

class AllSheetKbn071801Dto implements AllSheetKbn071801DtoInterface {

    /** 様式7の18の1 */
    sheet071801LandAmongAssetsDto: Sheet071801LandAmongAssetsDto;

    constructor() {
        this.sheet071801LandAmongAssetsDto = new Sheet071801LandAmongAssetsDto();
    }
}

export { type AllSheetKbn071801DtoInterface, AllSheetKbn071801Dto }
