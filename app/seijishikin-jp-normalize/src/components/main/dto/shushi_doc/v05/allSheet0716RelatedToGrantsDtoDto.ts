import { Sheet071600RelatedToGrantsDto, type Sheet071600RelatedToGrantsDtoInterface } from './sheet071600RelatedToGrantsDto';

interface AllSheet0716RelatedToGrantsDtoDtoInterface {

    /** 様式7の16 */
    sheet071600ExpendituresRelatedToGrantsDto: Sheet071600RelatedToGrantsDtoInterface;

}

class AllSheet0716RelatedToGrantsDtoDto implements AllSheet0716RelatedToGrantsDtoDtoInterface {

    /** 様式7の16 */
    sheet071600ExpendituresRelatedToGrantsDto: Sheet071600RelatedToGrantsDto;

    constructor() {
        this.sheet071600ExpendituresRelatedToGrantsDto = new Sheet071600RelatedToGrantsDto();
    }
}

export { type AllSheet0716RelatedToGrantsDtoDtoInterface, AllSheet0716RelatedToGrantsDtoDto }
