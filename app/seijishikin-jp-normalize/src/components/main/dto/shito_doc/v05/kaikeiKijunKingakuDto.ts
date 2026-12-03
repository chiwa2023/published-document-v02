interface KaikeiKijunKingakuDtoInterface {

    /** 金額 */
    amount: number;

}

class KaikeiKijunKingakuDto implements KaikeiKijunKingakuDtoInterface {

    /** 金額 */
    amount: number;

    constructor() {

        const INIT_NUMBER: number = 0;

        this.amount = INIT_NUMBER;
    }
}

export { type KaikeiKijunKingakuDtoInterface, KaikeiKijunKingakuDto }
