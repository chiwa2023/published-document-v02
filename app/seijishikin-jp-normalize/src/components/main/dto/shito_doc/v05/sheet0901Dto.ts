import { RowShito0901Dto, type RowShito0901DtoInterface } from './rowShito0901Dto';

interface Sheet0901DtoInterface {

    /** 項目リスト */
    list: RowShito0901DtoInterface[];

}

class Sheet0901Dto implements Sheet0901DtoInterface {

    /** 項目リスト */
    list: RowShito0901Dto[];

    constructor() {
        this.list = [];
    }
}

export { type Sheet0901DtoInterface, Sheet0901Dto }
