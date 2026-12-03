import { Sheet411710DonationClassifyDto, type Sheet411710DonationClassifyDtoInterface } from './sheet411710DonationClassifyDto';

interface AllSheet411710DonationClassifyDtoInterface {

    /** 寄付控除団体情報 */
    sheet411710DonationClassifyDto: Sheet411710DonationClassifyDtoInterface;

}

class AllSheet411710DonationClassifyDto implements AllSheet411710DonationClassifyDtoInterface {

    /** 寄付控除団体情報 */
    sheet411710DonationClassifyDto: Sheet411710DonationClassifyDto;

    constructor() {
        this.sheet411710DonationClassifyDto = new Sheet411710DonationClassifyDto();
    }
}

export { type AllSheet411710DonationClassifyDtoInterface, AllSheet411710DonationClassifyDto }
