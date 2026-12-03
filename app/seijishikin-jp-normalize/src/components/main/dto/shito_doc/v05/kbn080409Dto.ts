import { Sheet0804Dto, type Sheet0804DtoInterface } from './sheet0804Dto';

interface Kbn080409DtoInterface {

    /** シートリスト */
    list: Sheet0804DtoInterface[];

}

class Kbn080409Dto implements Kbn080409DtoInterface {

    /** シートリスト */
    list: Sheet0804Dto[];

    constructor() {
        this.list = [];
    }
}

export { type Kbn080409DtoInterface, Kbn080409Dto }
