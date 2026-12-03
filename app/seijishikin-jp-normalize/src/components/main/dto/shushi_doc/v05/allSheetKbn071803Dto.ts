import { Sheet071803SurfaceRightsAmongAssetsDto, type Sheet071803SurfaceRightsAmongAssetsDtoInterface } from './sheet071803SurfaceRightsAmongAssetsDto';

interface AllSheetKbn071803DtoInterface {

    /** 様式7の18の3 */
    sheet071803SurfaceRightsAmongAssetsDto: Sheet071803SurfaceRightsAmongAssetsDtoInterface;

}

class AllSheetKbn071803Dto implements AllSheetKbn071803DtoInterface {

    /** 様式7の18の3 */
    sheet071803SurfaceRightsAmongAssetsDto: Sheet071803SurfaceRightsAmongAssetsDto;

    constructor() {
        this.sheet071803SurfaceRightsAmongAssetsDto = new Sheet071803SurfaceRightsAmongAssetsDto();
    }
}

export { type AllSheetKbn071803DtoInterface, AllSheetKbn071803Dto }
