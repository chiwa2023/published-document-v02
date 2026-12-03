import { RowShito0806Dto, type RowShito0806DtoInterface } from './rowShito0806Dto';

interface Kbn080601DtoInterface {

    /** 金額小計 */
    subTotal: number;

    /** 小計備考 */
    subTotalBikou: string;

    /** 行リスト */
    list: RowShito0806DtoInterface[];

}

class Kbn080601Dto implements Kbn080601DtoInterface {

    /** 金額小計 */
    subTotal: number;

    /** 小計備考 */
    subTotalBikou: string;

    /** 行リスト */
    list: RowShito0806Dto[];

    constructor() {

        const INIT_NUMBER: number = 0;
        const INIT_STRING: string = "";

        this.subTotal = INIT_NUMBER;
        this.subTotalBikou = INIT_STRING;
        this.list = [];
    }
}

export { type Kbn080601DtoInterface, Kbn080601Dto }
