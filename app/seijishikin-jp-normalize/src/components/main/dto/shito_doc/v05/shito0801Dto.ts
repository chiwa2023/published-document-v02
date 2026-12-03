import { Sheet0801Dto, type Sheet0801DtoInterface } from './sheet0801Dto';

interface Shito0801DtoInterface {

    /** 様式8の1シート */
    sheet0801Dto: Sheet0801DtoInterface;

}

class Shito0801Dto implements Shito0801DtoInterface {

    /** 様式8の1シート */
    sheet0801Dto: Sheet0801Dto;

    constructor() {
        this.sheet0801Dto = new Sheet0801Dto();
    }
}

export { type Shito0801DtoInterface, Shito0801Dto }
