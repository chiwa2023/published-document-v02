import { Sheet0804Dto, type Sheet0804DtoInterface } from './sheet0804Dto';

interface Kbn080408DtoInterface {

    /** シートリスト */
    list: Sheet0804DtoInterface[];

}

class Kbn080408Dto implements Kbn080408DtoInterface {

    /** シートリスト */
    list: Sheet0804Dto[];

    constructor() {
        this.list = [];
    }
}

export { type Kbn080408DtoInterface, Kbn080408Dto }
