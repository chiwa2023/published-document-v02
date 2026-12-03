import { Sheet0902Dto, type Sheet0902DtoInterface } from './sheet0902Dto';

interface Shito0902DtoInterface {

    /** シートリスト */
    list: Sheet0902DtoInterface[];

}

class Shito0902Dto implements Shito0902DtoInterface {

    /** シートリスト */
    list: Sheet0902Dto[];

    constructor() {
        this.list = [];
    }
}

export { type Shito0902DtoInterface, Shito0902Dto }
