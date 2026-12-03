import { Row080000DifficultCollectReceiptDto, type Row080000DifficultCollectReceiptDtoInterface } from './row080000DifficultCollectReceiptDto';

interface Sheet080000DifficultCollectReceiptDtoInterface {

    /** 項目リスト */
    list: Row080000DifficultCollectReceiptDtoInterface[];

}

class Sheet080000DifficultCollectReceiptDto implements Sheet080000DifficultCollectReceiptDtoInterface {

    /** 項目リスト */
    list: Row080000DifficultCollectReceiptDto[];

    constructor() {
        this.list = [];
    }
}

export { type Sheet080000DifficultCollectReceiptDtoInterface, Sheet080000DifficultCollectReceiptDto }
