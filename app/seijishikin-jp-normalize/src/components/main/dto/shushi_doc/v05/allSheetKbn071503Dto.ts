import { Sheet071503MagazinePublicationDto, type Sheet071503MagazinePublicationDtoInterface } from './sheet071503MagazinePublicationDto';

interface AllSheetKbn071503DtoInterface {

    /** 様式7の15の3 */
    list: Sheet071503MagazinePublicationDtoInterface[];

}

class AllSheetKbn071503Dto implements AllSheetKbn071503DtoInterface {

    /** 様式7の15の3 */
    list: Sheet071503MagazinePublicationDto[];

    constructor() {
        this.list = [];
    }
}

export { type AllSheetKbn071503DtoInterface, AllSheetKbn071503Dto }
