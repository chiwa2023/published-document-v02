import { Sheet0901Dto, type Sheet0901DtoInterface } from './sheet0901Dto';

interface Shito0901DtoInterface {

    /** 様式9シート */
    sheet0901Dto: Sheet0901DtoInterface;

}

class Shito0901Dto implements Shito0901DtoInterface {

    /** 様式9シート */
    sheet0901Dto: Sheet0901Dto;

    constructor() {
        this.sheet0901Dto = new Sheet0901Dto();
    }
}

export { type Shito0901DtoInterface, Shito0901Dto }
