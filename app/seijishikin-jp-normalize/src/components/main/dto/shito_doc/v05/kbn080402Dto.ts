import { Sheet0804Dto, type Sheet0804DtoInterface } from './sheet0804Dto';

interface Kbn080402DtoInterface {

    /** シートリスト */
    list: Sheet0804DtoInterface[];

}

class Kbn080402Dto implements Kbn080402DtoInterface {

    /** シートリスト */
    list: Sheet0804Dto[];

    constructor() {
        this.list = [];
    }
}

export { type Kbn080402DtoInterface, Kbn080402Dto }
