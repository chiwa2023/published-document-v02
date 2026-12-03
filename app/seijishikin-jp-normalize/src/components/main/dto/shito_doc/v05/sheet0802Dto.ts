import { Kbn080201Dto, type Kbn080201DtoInterface } from './kbn080201Dto';
import { Kbn080202Dto, type Kbn080202DtoInterface } from './kbn080202Dto';

interface Sheet0802DtoInterface {

    /** 様式8その2区分1 */
    kbn080201Dto: Kbn080201DtoInterface;

    /** 様式8その2区分2 */
    kbn080202Dto: Kbn080202DtoInterface;

}

class Sheet0802Dto implements Sheet0802DtoInterface {

    /** 様式8その2区分1 */
    kbn080201Dto: Kbn080201Dto;

    /** 様式8その2区分2 */
    kbn080202Dto: Kbn080202Dto;

    constructor() {
        this.kbn080201Dto = new Kbn080201Dto();
        this.kbn080202Dto = new Kbn080202Dto();
    }
}

export { type Sheet0802DtoInterface, Sheet0802Dto }
