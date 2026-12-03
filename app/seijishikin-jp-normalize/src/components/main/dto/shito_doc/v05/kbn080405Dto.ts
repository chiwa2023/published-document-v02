import { Sheet0804Dto, type Sheet0804DtoInterface } from './sheet0804Dto';

interface Kbn080405DtoInterface {

    /** シートリスト */
    list: Sheet0804DtoInterface[];

}

class Kbn080405Dto implements Kbn080405DtoInterface {

    /** シートリスト */
    list: Sheet0804Dto[];

    constructor() {
        this.list = [];
    }
}

export { type Kbn080405DtoInterface, Kbn080405Dto }
