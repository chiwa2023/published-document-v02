import { Sheet0806Dto, type Sheet0806DtoInterface } from './sheet0806Dto';

interface Shito0806DtoInterface {

    /** シートリスト */
    list: Sheet0806DtoInterface[];

}

class Shito0806Dto implements Shito0806DtoInterface {

    /** シートリスト */
    list: Sheet0806Dto[];

    constructor() {
        this.list = [];
    }
}

export { type Shito0806DtoInterface, Shito0806Dto }
