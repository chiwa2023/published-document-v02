interface AllBookUmuInputDataDtoInterface {

    /**
    * フラグ情報テキスト
    */
    inputBitText: string;

}

class AllBookUmuInputDataDto implements AllBookUmuInputDataDtoInterface {

    /**
    * フラグ情報テキスト
    */
    inputBitText: string;

    constructor() {

        const INIT_STRING: string = "";

        this.inputBitText = INIT_STRING;
    }
}

export { type AllBookUmuInputDataDtoInterface, AllBookUmuInputDataDto }
