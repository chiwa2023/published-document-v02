import { Sheet072000OathDto, type Sheet072000OathDtoInterface } from './sheet072000OathDto';

interface AllSheet0720OathDtoInterface {

    /** 様式7の20 */
    sheet072000OathDto: Sheet072000OathDtoInterface;

}

class AllSheet0720OathDto implements AllSheet0720OathDtoInterface {

    /** 様式7の20 */
    sheet072000OathDto: Sheet072000OathDto;

    constructor() {
        this.sheet072000OathDto = new Sheet072000OathDto();
    }
}

export { type AllSheet0720OathDtoInterface, AllSheet0720OathDto }
