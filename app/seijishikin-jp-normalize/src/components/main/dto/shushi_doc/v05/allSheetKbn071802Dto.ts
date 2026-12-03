import { Sheet071802BuildingsAmongAssetsDto, type Sheet071802BuildingsAmongAssetsDtoInterface } from './sheet071802BuildingsAmongAssetsDto';

interface AllSheetKbn071802DtoInterface {

    /** 様式7の18の2 */
    sheet071802BuildingsAmongAssetsDto: Sheet071802BuildingsAmongAssetsDtoInterface;

}

class AllSheetKbn071802Dto implements AllSheetKbn071802DtoInterface {

    /** 様式7の18の2 */
    sheet071802BuildingsAmongAssetsDto: Sheet071802BuildingsAmongAssetsDto;

    constructor() {
        this.sheet071802BuildingsAmongAssetsDto = new Sheet071802BuildingsAmongAssetsDto();
    }
}

export { type AllSheetKbn071802DtoInterface, AllSheetKbn071802Dto }
