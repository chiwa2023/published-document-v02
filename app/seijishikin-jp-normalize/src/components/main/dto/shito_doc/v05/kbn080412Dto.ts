import { Sheet0804Dto, type Sheet0804DtoInterface } from './sheet0804Dto';

interface Kbn080412DtoInterface {

    /** シートリスト */
    list: Sheet0804DtoInterface[];

}

class Kbn080412Dto implements Kbn080412DtoInterface {

    /** シートリスト */
    list: Sheet0804Dto[];

    constructor() {
        this.list = [];
    }
}

export { type Kbn080412DtoInterface, Kbn080412Dto }
