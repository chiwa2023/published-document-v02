import { RowShito0805Dto, type RowShito0805DtoInterface } from './rowShito0805Dto';

interface Sheet0805DtoInterface {

    /** 合計金額 */
    sumAmount: number;

    /** 項目リスト */
    list: RowShito0805DtoInterface[];

}

class Sheet0805Dto implements Sheet0805DtoInterface {

    /** 合計金額 */
    sumAmount: number;

    /** 項目リスト */
    list: RowShito0805Dto[];

    constructor() {

        const INIT_NUMBER: number = 0;

        this.sumAmount = INIT_NUMBER;
        this.list = [];
    }
}

export { type Sheet0805DtoInterface, Sheet0805Dto }
