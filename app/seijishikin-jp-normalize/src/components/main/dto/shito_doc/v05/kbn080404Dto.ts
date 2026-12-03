import { Sheet0804Dto, type Sheet0804DtoInterface } from './sheet0804Dto';

interface Kbn080404DtoInterface {

    /** シートリスト */
    list: Sheet0804DtoInterface[];

}

class Kbn080404Dto implements Kbn080404DtoInterface {

    /** シートリスト */
    list: Sheet0804Dto[];

    constructor() {
        this.list = [];
    }
}

export { type Kbn080404DtoInterface, Kbn080404Dto }
