import { Row071800ClassificationAssetsDto, type Row071800ClassificationAssetsDtoInterface } from './row071800ClassificationAssetsDto';

interface Template0718SheetDtoInterface {

    /** 項目リスト */
    list: Row071800ClassificationAssetsDtoInterface[];

}

class Template0718SheetDto implements Template0718SheetDtoInterface {

    /** 項目リスト */
    list: Row071800ClassificationAssetsDto[];

    constructor() {
        this.list = [];
    }
}

export { type Template0718SheetDtoInterface, Template0718SheetDto }
