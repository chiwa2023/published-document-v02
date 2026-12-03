import { Sheet071807SecuritiesAmongAssetsDto, type Sheet071807SecuritiesAmongAssetsDtoInterface } from './sheet071807SecuritiesAmongAssetsDto';

interface AllSheetKbn071807DtoInterface {

    /** 様式7の18の7 */
    sheet071807SecuritiesAmongAssetsDto: Sheet071807SecuritiesAmongAssetsDtoInterface;

}

class AllSheetKbn071807Dto implements AllSheetKbn071807DtoInterface {

    /** 様式7の18の7 */
    sheet071807SecuritiesAmongAssetsDto: Sheet071807SecuritiesAmongAssetsDto;

    constructor() {
        this.sheet071807SecuritiesAmongAssetsDto = new Sheet071807SecuritiesAmongAssetsDto();
    }
}

export { type AllSheetKbn071807DtoInterface, AllSheetKbn071807Dto }
