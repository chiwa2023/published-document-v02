import { Kbn080401Dto, type Kbn080401DtoInterface } from './kbn080401Dto';
import { Kbn080402Dto, type Kbn080402DtoInterface } from './kbn080402Dto';
import { Kbn080403Dto, type Kbn080403DtoInterface } from './kbn080403Dto';
import { Kbn080404Dto, type Kbn080404DtoInterface } from './kbn080404Dto';
import { Kbn080405Dto, type Kbn080405DtoInterface } from './kbn080405Dto';
import { Kbn080406Dto, type Kbn080406DtoInterface } from './kbn080406Dto';
import { Kbn080407Dto, type Kbn080407DtoInterface } from './kbn080407Dto';
import { Kbn080408Dto, type Kbn080408DtoInterface } from './kbn080408Dto';
import { Kbn080409Dto, type Kbn080409DtoInterface } from './kbn080409Dto';
import { Kbn080410Dto, type Kbn080410DtoInterface } from './kbn080410Dto';
import { Kbn080411Dto, type Kbn080411DtoInterface } from './kbn080411Dto';
import { Kbn080412Dto, type Kbn080412DtoInterface } from './kbn080412Dto';

interface Shito0804DtoInterface {

    /** 区分01(支部政党交付金) */
    kbn080401Dto: Kbn080401DtoInterface;

    /** 区分02(備品) */
    kbn080402Dto: Kbn080402DtoInterface;

    /** 区分03(事務所) */
    kbn080403Dto: Kbn080403DtoInterface;

    /** 区分04(組織) */
    kbn080404Dto: Kbn080404DtoInterface;

    /** 区分05(選挙) */
    kbn080405Dto: Kbn080405DtoInterface;

    /** 区分06(機関誌) */
    kbn080406Dto: Kbn080406DtoInterface;

    /** 区分07(宣伝) */
    kbn080407Dto: Kbn080407DtoInterface;

    /** 区分08(パーティ) */
    kbn080408Dto: Kbn080408DtoInterface;

    /** 区分09(その他事業) */
    kbn080409Dto: Kbn080409DtoInterface;

    /** 区分10(調査) */
    kbn080410Dto: Kbn080410DtoInterface;

    /** 区分11(寄附) */
    kbn080411Dto: Kbn080411DtoInterface;

    /** 区分12(その他経費) */
    kbn080412Dto: Kbn080412DtoInterface;

}

class Shito0804Dto implements Shito0804DtoInterface {

    /** 区分01(支部政党交付金) */
    kbn080401Dto: Kbn080401Dto;

    /** 区分02(備品) */
    kbn080402Dto: Kbn080402Dto;

    /** 区分03(事務所) */
    kbn080403Dto: Kbn080403Dto;

    /** 区分04(組織) */
    kbn080404Dto: Kbn080404Dto;

    /** 区分05(選挙) */
    kbn080405Dto: Kbn080405Dto;

    /** 区分06(機関誌) */
    kbn080406Dto: Kbn080406Dto;

    /** 区分07(宣伝) */
    kbn080407Dto: Kbn080407Dto;

    /** 区分08(パーティ) */
    kbn080408Dto: Kbn080408Dto;

    /** 区分09(その他事業) */
    kbn080409Dto: Kbn080409Dto;

    /** 区分10(調査) */
    kbn080410Dto: Kbn080410Dto;

    /** 区分11(寄附) */
    kbn080411Dto: Kbn080411Dto;

    /** 区分12(その他経費) */
    kbn080412Dto: Kbn080412Dto;

    constructor() {
        this.kbn080401Dto = new Kbn080401Dto();
        this.kbn080402Dto = new Kbn080402Dto();
        this.kbn080403Dto = new Kbn080403Dto();
        this.kbn080404Dto = new Kbn080404Dto();
        this.kbn080405Dto = new Kbn080405Dto();
        this.kbn080406Dto = new Kbn080406Dto();
        this.kbn080407Dto = new Kbn080407Dto();
        this.kbn080408Dto = new Kbn080408Dto();
        this.kbn080409Dto = new Kbn080409Dto();
        this.kbn080410Dto = new Kbn080410Dto();
        this.kbn080411Dto = new Kbn080411Dto();
        this.kbn080412Dto = new Kbn080412Dto();
    }
}

export { type Shito0804DtoInterface, Shito0804Dto }
