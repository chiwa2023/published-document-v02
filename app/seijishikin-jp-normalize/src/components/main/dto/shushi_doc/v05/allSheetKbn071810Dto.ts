import { Sheet071810DepositAmongAssetsDto, type Sheet071810DepositAmongAssetsDtoInterface } from './sheet071810DepositAmongAssetsDto';

interface AllSheetKbn071810DtoInterface {

    /** 様式7の18の10 */
    sheet071810DepositAmongAssetsDto: Sheet071810DepositAmongAssetsDtoInterface;

}

class AllSheetKbn071810Dto implements AllSheetKbn071810DtoInterface {

    /** 様式7の18の10 */
    sheet071810DepositAmongAssetsDto: Sheet071810DepositAmongAssetsDto;

    constructor() {
        this.sheet071810DepositAmongAssetsDto = new Sheet071810DepositAmongAssetsDto();
    }
}

export { type AllSheetKbn071810DtoInterface, AllSheetKbn071810Dto }
