import { RowShito0802Dto, type RowShito0802DtoInterface } from './rowShito0802Dto';

interface Kbn080202DtoInterface {

    /** 合計金額 */
    totalAmount: number;

    /** 行リスト */
    list: RowShito0802DtoInterface[];

}

class Kbn080202Dto implements Kbn080202DtoInterface {

    /** 合計金額 */
    totalAmount: number;

    /** 行リスト */
    list: RowShito0802Dto[];

    constructor() {

        const INIT_NUMBER: number = 0;

        this.totalAmount = INIT_NUMBER;
        this.list = [];
    }
}

export { type Kbn080202DtoInterface, Kbn080202Dto }
