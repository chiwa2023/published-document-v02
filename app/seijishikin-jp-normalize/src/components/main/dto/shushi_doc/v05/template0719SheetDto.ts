import { Row071900RealEstateUseDto, type Row071900RealEstateUseDtoInterface } from './row071900RealEstateUseDto';

interface Template0719SheetDtoInterface {

    /** 区分 */
    kbnRealEstitate: number;

    /** 項目リスト */
    list: Row071900RealEstateUseDtoInterface[];

}

class Template0719SheetDto implements Template0719SheetDtoInterface {

    /** 区分 */
    kbnRealEstitate: number;

    /** 項目リスト */
    list: Row071900RealEstateUseDto[];

    constructor() {

        const INIT_NUMBER: number = 0;

        this.kbnRealEstitate = INIT_NUMBER;
        this.list = [];
    }
}

export { type Template0719SheetDtoInterface, Template0719SheetDto }
