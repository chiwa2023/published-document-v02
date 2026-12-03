import { Sheet071900RealEstateDto, type Sheet071900RealEstateDtoInterface } from './sheet071900RealEstateDto';

interface AllSheet0719RealEstateDtoInterface {

    /** 様式7の19共通リスト */
    listSheet0719: Sheet071900RealEstateDtoInterface[];

}

class AllSheet0719RealEstateDto implements AllSheet0719RealEstateDtoInterface {

    /** 様式7の19共通リスト */
    listSheet0719: Sheet071900RealEstateDto[];

    constructor() {
        this.listSheet0719 = [];
    }
}

export { type AllSheet0719RealEstateDtoInterface, AllSheet0719RealEstateDto }
