import { Sheet0804Dto, type Sheet0804DtoInterface } from './sheet0804Dto';

interface Kbn080401DtoInterface {

    /** シートリスト */
    list: Sheet0804DtoInterface[];

}

class Kbn080401Dto implements Kbn080401DtoInterface {

    /** シートリスト */
    list: Sheet0804Dto[];

    constructor() {
        this.list = [];
    }
}

export { type Kbn080401DtoInterface, Kbn080401Dto }
