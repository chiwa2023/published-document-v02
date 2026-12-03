import { Sheet0807Dto, type Sheet0807DtoInterface } from './sheet0807Dto';

interface Shito0807DtoInterface {

    /** 様式8の7シート */
    sheet0807Dto: Sheet0807DtoInterface;

}

class Shito0807Dto implements Shito0807DtoInterface {

    /** 様式8の7シート */
    sheet0807Dto: Sheet0807Dto;

    constructor() {
        this.sheet0807Dto = new Sheet0807Dto();
    }
}

export { type Shito0807DtoInterface, Shito0807Dto }
