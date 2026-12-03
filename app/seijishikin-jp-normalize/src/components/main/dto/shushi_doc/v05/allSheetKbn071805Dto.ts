import { Sheet071805SavingsAmmongAssetsDto, type Sheet071805SavingsAmmongAssetsDtoInterface } from './sheet071805SavingsAmmongAssetsDto';

interface AllSheetKbn071805DtoInterface {

    /** 様式7の18の5 */
    sheet071805SavingsAmmongAssetsDto: Sheet071805SavingsAmmongAssetsDtoInterface;

}

class AllSheetKbn071805Dto implements AllSheetKbn071805DtoInterface {

    /** 様式7の18の5 */
    sheet071805SavingsAmmongAssetsDto: Sheet071805SavingsAmmongAssetsDto;

    constructor() {
        this.sheet071805SavingsAmmongAssetsDto = new Sheet071805SavingsAmmongAssetsDto();
    }
}

export { type AllSheetKbn071805DtoInterface, AllSheetKbn071805Dto }
