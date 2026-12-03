import { Sheet071402EquipmentCostsDto, type Sheet071402EquipmentCostsDtoInterface } from './sheet071402EquipmentCostsDto';

interface AllSheetKbn071402DtoInterface {

    /** 様式7の14の2 */
    sheet071402EquipmentCostsDto: Sheet071402EquipmentCostsDtoInterface;

}

class AllSheetKbn071402Dto implements AllSheetKbn071402DtoInterface {

    /** 様式7の14の2 */
    sheet071402EquipmentCostsDto: Sheet071402EquipmentCostsDto;

    constructor() {
        this.sheet071402EquipmentCostsDto = new Sheet071402EquipmentCostsDto();
    }
}

export { type AllSheetKbn071402DtoInterface, AllSheetKbn071402Dto }
