import { Sheet0804Dto, type Sheet0804DtoInterface } from './sheet0804Dto';

interface Kbn080411DtoInterface {

    /** シートリスト */
    list: Sheet0804DtoInterface[];

}

class Kbn080411Dto implements Kbn080411DtoInterface {

    /** シートリスト */
    list: Sheet0804Dto[];

    constructor() {
        this.list = [];
    }
}

export { type Kbn080411DtoInterface, Kbn080411Dto }
