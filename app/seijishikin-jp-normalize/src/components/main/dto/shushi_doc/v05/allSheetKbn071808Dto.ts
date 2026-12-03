import { Sheet071808InvestmentAmongAssetsDto, type Sheet071808InvestmentAmongAssetsDtoInterface } from './sheet071808InvestmentAmongAssetsDto';

interface AllSheetKbn071808DtoInterface {

    /** 様式7の18の8 */
    sheet071808InvestmentAmongAssetsDto: Sheet071808InvestmentAmongAssetsDtoInterface;

}

class AllSheetKbn071808Dto implements AllSheetKbn071808DtoInterface {

    /** 様式7の18の8 */
    sheet071808InvestmentAmongAssetsDto: Sheet071808InvestmentAmongAssetsDto;

    constructor() {
        this.sheet071808InvestmentAmongAssetsDto = new Sheet071808InvestmentAmongAssetsDto();
    }
}

export { type AllSheetKbn071808DtoInterface, AllSheetKbn071808Dto }
