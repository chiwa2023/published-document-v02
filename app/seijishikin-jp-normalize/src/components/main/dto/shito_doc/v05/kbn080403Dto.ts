import { Sheet0804Dto, type Sheet0804DtoInterface } from './sheet0804Dto';

interface Kbn080403DtoInterface {

    /** シートリスト */
    list: Sheet0804DtoInterface[];

}

class Kbn080403Dto implements Kbn080403DtoInterface {

    /** シートリスト */
    list: Sheet0804Dto[];

    constructor() {
        this.list = [];
    }
}

export { type Kbn080403DtoInterface, Kbn080403Dto }
