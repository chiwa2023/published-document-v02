import { RowShito0802Dto, type RowShito0802DtoInterface } from './rowShito0802Dto';

interface Kbn080201DtoInterface {

    /** 行リスト */
    list: RowShito0802DtoInterface[];

}

class Kbn080201Dto implements Kbn080201DtoInterface {

    /** 行リスト */
    list: RowShito0802Dto[];

    constructor() {
        this.list = [];
    }
}

export { type Kbn080201DtoInterface, Kbn080201Dto }
