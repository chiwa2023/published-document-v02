import { Kbn080601Dto, type Kbn080601DtoInterface } from './kbn080601Dto';
import { Kbn080602Dto, type Kbn080602DtoInterface } from './kbn080602Dto';
import { Kbn080603Dto, type Kbn080603DtoInterface } from './kbn080603Dto';

interface Sheet0806DtoInterface {

    /** 基金名称 */
    fundsName: string;

    /** 全年まで残合計 */
    totalLastYear: number;

    /** 基金目的 */
    fundsPurpose: string;

    /** 本年合計 */
    total: number;

    /** 本年合計備考 */
    totalBikou: string;

    /** 本年残合計 */
    totalThisYear: number;

    /** 本年残合計備考 */
    totalThisYearBikou: string;

    /** 増減合計 */
    totalIncrease: number;

    /** 増減合計備考 */
    totalIncreaseBikou: string;

    /** 区分1(積み立て) */
    kbn080601Dto: Kbn080601DtoInterface;

    /** 区分2(果実) */
    kbn080602Dto: Kbn080602DtoInterface;

    /** 区分3(取り崩し) */
    kbn080603Dto: Kbn080603DtoInterface;

}

class Sheet0806Dto implements Sheet0806DtoInterface {

    /** 基金名称 */
    fundsName: string;

    /** 全年まで残合計 */
    totalLastYear: number;

    /** 基金目的 */
    fundsPurpose: string;

    /** 本年合計 */
    total: number;

    /** 本年合計備考 */
    totalBikou: string;

    /** 本年残合計 */
    totalThisYear: number;

    /** 本年残合計備考 */
    totalThisYearBikou: string;

    /** 増減合計 */
    totalIncrease: number;

    /** 増減合計備考 */
    totalIncreaseBikou: string;

    /** 区分1(積み立て) */
    kbn080601Dto: Kbn080601Dto;

    /** 区分2(果実) */
    kbn080602Dto: Kbn080602Dto;

    /** 区分3(取り崩し) */
    kbn080603Dto: Kbn080603Dto;

    constructor() {

        const INIT_NUMBER: number = 0;
        const INIT_STRING: string = "";

        this.fundsName = INIT_STRING;
        this.totalLastYear = INIT_NUMBER;
        this.fundsPurpose = INIT_STRING;
        this.total = INIT_NUMBER;
        this.totalBikou = INIT_STRING;
        this.totalThisYear = INIT_NUMBER;
        this.totalThisYearBikou = INIT_STRING;
        this.totalIncrease = INIT_NUMBER;
        this.totalIncreaseBikou = INIT_STRING;
        this.kbn080601Dto = new Kbn080601Dto();
        this.kbn080602Dto = new Kbn080602Dto();
        this.kbn080603Dto = new Kbn080603Dto();
    }
}

export { type Sheet0806DtoInterface, Sheet0806Dto }
