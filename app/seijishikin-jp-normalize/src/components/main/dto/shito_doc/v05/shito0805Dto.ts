import { Sheet0805Dto, type Sheet0805DtoInterface } from './sheet0805Dto';

interface Shito0805DtoInterface {

    /** 様式8の5シート */
    sheet0805Dto: Sheet0805DtoInterface;

}

class Shito0805Dto implements Shito0805DtoInterface {

    /** 様式8の5シート */
    sheet0805Dto: Sheet0805Dto;

    constructor() {
        this.sheet0805Dto = new Sheet0805Dto();
    }
}

export { type Shito0805DtoInterface, Shito0805Dto }
