import { KaikeiKijunKingakuDto, type KaikeiKijunKingakuDtoInterface } from './kaikeiKijunKingakuDto';

interface KaikeiShishutuKijunDtoInterface {

    /** 会計支出基準シート */
    kaikeiKijunKingakuDto: KaikeiKijunKingakuDtoInterface;

}

class KaikeiShishutuKijunDto implements KaikeiShishutuKijunDtoInterface {

    /** 会計支出基準シート */
    kaikeiKijunKingakuDto: KaikeiKijunKingakuDto;

    constructor() {
        this.kaikeiKijunKingakuDto = new KaikeiKijunKingakuDto();
    }
}

export { type KaikeiShishutuKijunDtoInterface, KaikeiShishutuKijunDto }
