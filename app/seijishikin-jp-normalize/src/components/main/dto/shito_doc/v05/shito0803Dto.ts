import { Sheet0803Dto, type Sheet0803DtoInterface } from './sheet0803Dto';

interface Shito0803DtoInterface {

    /** 様式8の3シート */
    sheet0803Dto: Sheet0803DtoInterface;

}

class Shito0803Dto implements Shito0803DtoInterface {

    /** 様式8の3シート */
    sheet0803Dto: Sheet0803Dto;

    constructor() {
        this.sheet0803Dto = new Sheet0803Dto();
    }
}

export { type Shito0803DtoInterface, Shito0803Dto }
