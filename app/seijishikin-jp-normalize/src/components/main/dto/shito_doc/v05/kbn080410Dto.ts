import { Sheet0804Dto, type Sheet0804DtoInterface } from './sheet0804Dto';

interface Kbn080410DtoInterface {

    /** シートリスト */
    list: Sheet0804DtoInterface[];

}

class Kbn080410Dto implements Kbn080410DtoInterface {

    /** シートリスト */
    list: Sheet0804Dto[];

    constructor() {
        this.list = [];
    }
}

export { type Kbn080410DtoInterface, Kbn080410Dto }
