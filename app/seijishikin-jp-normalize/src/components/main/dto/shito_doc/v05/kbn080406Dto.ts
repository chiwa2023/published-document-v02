import { Sheet0804Dto, type Sheet0804DtoInterface } from './sheet0804Dto';

interface Kbn080406DtoInterface {

    /** シートリスト */
    list: Sheet0804DtoInterface[];

}

class Kbn080406Dto implements Kbn080406DtoInterface {

    /** シートリスト */
    list: Sheet0804Dto[];

    constructor() {
        this.list = [];
    }
}

export { type Kbn080406DtoInterface, Kbn080406Dto }
