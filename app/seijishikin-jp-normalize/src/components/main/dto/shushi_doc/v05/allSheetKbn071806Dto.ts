import { Sheet071806TrustAmongAssetsDto, type Sheet071806TrustAmongAssetsDtoInterface } from './sheet071806TrustAmongAssetsDto';

interface AllSheetKbn071806DtoInterface {

    /** 様式7の18の6 */
    sheet071806TrustAmongAssetsDto: Sheet071806TrustAmongAssetsDtoInterface;

}

class AllSheetKbn071806Dto implements AllSheetKbn071806DtoInterface {

    /** 様式7の18の6 */
    sheet071806TrustAmongAssetsDto: Sheet071806TrustAmongAssetsDto;

    constructor() {
        this.sheet071806TrustAmongAssetsDto = new Sheet071806TrustAmongAssetsDto();
    }
}

export { type AllSheetKbn071806DtoInterface, AllSheetKbn071806Dto }
