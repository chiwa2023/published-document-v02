import { Sheet0804Dto, type Sheet0804DtoInterface } from './sheet0804Dto';

interface Kbn080407DtoInterface {

    /** シートリスト */
    list: Sheet0804DtoInterface[];

}

class Kbn080407Dto implements Kbn080407DtoInterface {

    /** シートリスト */
    list: Sheet0804Dto[];

    constructor() {
        this.list = [];
    }
}

export { type Kbn080407DtoInterface, Kbn080407Dto }
