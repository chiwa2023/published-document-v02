import { Sheet080200WithdrawalItemsDto, type Sheet080200WithdrawalItemsDtoInterface } from './sheet080200WithdrawalItemsDto';

interface AllSheet0802WithdrawalItemsByTransferDtoInterface {

    /** 振込明細書に係る支出項目リスト */
    listSheet0802: Sheet080200WithdrawalItemsDtoInterface[];

}

class AllSheet0802WithdrawalItemsByTransferDto implements AllSheet0802WithdrawalItemsByTransferDtoInterface {

    /** 振込明細書に係る支出項目リスト */
    listSheet0802: Sheet080200WithdrawalItemsDto[];

    constructor() {
        this.listSheet0802 = [];
    }
}

export { type AllSheet0802WithdrawalItemsByTransferDtoInterface, AllSheet0802WithdrawalItemsByTransferDto }
