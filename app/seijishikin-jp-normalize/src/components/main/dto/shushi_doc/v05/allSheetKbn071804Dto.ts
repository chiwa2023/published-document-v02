import { Sheet071804MovablesAmongAssetsDto, type Sheet071804MovablesAmongAssetsDtoInterface } from './sheet071804MovablesAmongAssetsDto';

interface AllSheetKbn071804DtoInterface {

    /** 様式7の18の4 */
    sheet071804MovablesAmongAssetsDto: Sheet071804MovablesAmongAssetsDtoInterface;

}

class AllSheetKbn071804Dto implements AllSheetKbn071804DtoInterface {

    /** 様式7の18の4 */
    sheet071804MovablesAmongAssetsDto: Sheet071804MovablesAmongAssetsDto;

    constructor() {
        this.sheet071804MovablesAmongAssetsDto = new Sheet071804MovablesAmongAssetsDto();
    }
}

export { type AllSheetKbn071804DtoInterface, AllSheetKbn071804Dto }
