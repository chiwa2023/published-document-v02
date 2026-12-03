import { BookHeadDto, type BookHeadDtoInterface } from './bookHeadDto';
import { SitoUmuFlgDto, type SitoUmuFlgDtoInterface } from './sitoUmuFlgDto';
import { Shito0801Dto, type Shito0801DtoInterface } from './shito0801Dto';
import { Shito0802Dto, type Shito0802DtoInterface } from './shito0802Dto';
import { Shito0803Dto, type Shito0803DtoInterface } from './shito0803Dto';
import { Shito0804Dto, type Shito0804DtoInterface } from './shito0804Dto';
import { Shito0805Dto, type Shito0805DtoInterface } from './shito0805Dto';
import { Shito0806Dto, type Shito0806DtoInterface } from './shito0806Dto';
import { Shito0807Dto, type Shito0807DtoInterface } from './shito0807Dto';
import { Shito0901Dto, type Shito0901DtoInterface } from './shito0901Dto';
import { Shito0902Dto, type Shito0902DtoInterface } from './shito0902Dto';
import { KaikeiShishutuKijunDto, type KaikeiShishutuKijunDtoInterface } from './kaikeiShishutuKijunDto';

interface AllBookShitoV05DtoInterface {

    /** ドキュメントヘッダ */
    bookHeadDto: BookHeadDtoInterface;

    /** 編集有無フラグ */
    sitoUmuFlgDto: SitoUmuFlgDtoInterface;

    /** 様式8その1 */
    shito0801Dto: Shito0801DtoInterface;

    /** 様式8その2 */
    shito0802Dto: Shito0802DtoInterface;

    /** 様式8その3 */
    shito0803Dto: Shito0803DtoInterface;

    /** 様式8その4 */
    shito0804Dto: Shito0804DtoInterface;

    /** 様式8その5 */
    shito0805Dto: Shito0805DtoInterface;

    /** 様式8その6 */
    shito0806Dto: Shito0806DtoInterface;

    /** 様式8その7 */
    shito0807Dto: Shito0807DtoInterface;

    /** 様式9(その1) */
    shito0901Dto: Shito0901DtoInterface;

    /** 様式9その2 */
    shito0902Dto: Shito0902DtoInterface;

    /** 会計支出基準 */
    kaikeiShishutuKijunDto: KaikeiShishutuKijunDtoInterface;

}

class AllBookShitoV05Dto implements AllBookShitoV05DtoInterface {

    /** ドキュメントヘッダ */
    bookHeadDto: BookHeadDto;

    /** 編集有無フラグ */
    sitoUmuFlgDto: SitoUmuFlgDto;

    /** 様式8その1 */
    shito0801Dto: Shito0801Dto;

    /** 様式8その2 */
    shito0802Dto: Shito0802Dto;

    /** 様式8その3 */
    shito0803Dto: Shito0803Dto;

    /** 様式8その4 */
    shito0804Dto: Shito0804Dto;

    /** 様式8その5 */
    shito0805Dto: Shito0805Dto;

    /** 様式8その6 */
    shito0806Dto: Shito0806Dto;

    /** 様式8その7 */
    shito0807Dto: Shito0807Dto;

    /** 様式9(その1) */
    shito0901Dto: Shito0901Dto;

    /** 様式9その2 */
    shito0902Dto: Shito0902Dto;

    /** 会計支出基準 */
    kaikeiShishutuKijunDto: KaikeiShishutuKijunDto;

    constructor() {
        this.bookHeadDto = new BookHeadDto();
        this.sitoUmuFlgDto = new SitoUmuFlgDto();
        this.shito0801Dto = new Shito0801Dto();
        this.shito0802Dto = new Shito0802Dto();
        this.shito0803Dto = new Shito0803Dto();
        this.shito0804Dto = new Shito0804Dto();
        this.shito0805Dto = new Shito0805Dto();
        this.shito0806Dto = new Shito0806Dto();
        this.shito0807Dto = new Shito0807Dto();
        this.shito0901Dto = new Shito0901Dto();
        this.shito0902Dto = new Shito0902Dto();
        this.kaikeiShishutuKijunDto = new KaikeiShishutuKijunDto();
    }
}

export { type AllBookShitoV05DtoInterface, AllBookShitoV05Dto }
