import { Sheet071809LoanAmongAssetsDto, type Sheet071809LoanAmongAssetsDtoInterface } from './sheet071809LoanAmongAssetsDto';

interface AllSheetKbn071809DtoInterface {

    /** 様式7の18の9 */
    sheet071809LoanAmongAssetsDto: Sheet071809LoanAmongAssetsDtoInterface;

}

class AllSheetKbn071809Dto implements AllSheetKbn071809DtoInterface {

    /** 様式7の18の9 */
    sheet071809LoanAmongAssetsDto: Sheet071809LoanAmongAssetsDto;

    constructor() {
        this.sheet071809LoanAmongAssetsDto = new Sheet071809LoanAmongAssetsDto();
    }
}

export { type AllSheetKbn071809DtoInterface, AllSheetKbn071809Dto }
