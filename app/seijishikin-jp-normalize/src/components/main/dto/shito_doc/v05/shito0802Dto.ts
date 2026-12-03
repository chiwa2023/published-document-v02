import { Sheet0802Dto, type Sheet0802DtoInterface } from './sheet0802Dto';

interface Shito0802DtoInterface {

    /** 様式8の2シート */
    sheet0802Dto: Sheet0802DtoInterface;

}

class Shito0802Dto implements Shito0802DtoInterface {

    /** 様式8の2シート */
    sheet0802Dto: Sheet0802Dto;

    constructor() {
        this.sheet0802Dto = new Sheet0802Dto();
    }
}

export { type Shito0802DtoInterface, Shito0802Dto }
