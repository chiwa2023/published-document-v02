import { Sheet071812BorrowingsAmongAssetsDto, type Sheet071812BorrowingsAmongAssetsDtoInterface } from './sheet071812BorrowingsAmongAssetsDto';

interface AllSheetKbn071812DtoInterface {

    /** 様式7の18の12 */
    sheet071812BorrowingsAmongAssetsDto: Sheet071812BorrowingsAmongAssetsDtoInterface;

}

class AllSheetKbn071812Dto implements AllSheetKbn071812DtoInterface {

    /** 様式7の18の12 */
    sheet071812BorrowingsAmongAssetsDto: Sheet071812BorrowingsAmongAssetsDto;

    constructor() {
        this.sheet071812BorrowingsAmongAssetsDto = new Sheet071812BorrowingsAmongAssetsDto();
    }
}

export { type AllSheetKbn071812DtoInterface, AllSheetKbn071812Dto }
