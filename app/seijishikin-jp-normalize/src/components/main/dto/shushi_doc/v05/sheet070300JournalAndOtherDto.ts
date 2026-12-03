import { AbstractWorksheet, type AbstractWorksheetInterface } from './abstractWorksheet';
import { Row070300JournalAndOtherDto, type Row070300JournalAndOtherDtoInterface } from './row070300JournalAndOtherDto';

interface Sheet070300JournalAndOtherDtoInterface extends AbstractWorksheetInterface {

    /** 項目リスト */
    list: Row070300JournalAndOtherDtoInterface[];

}

class Sheet070300JournalAndOtherDto extends AbstractWorksheet implements Sheet070300JournalAndOtherDtoInterface {

    /** 項目リスト */
    list: Row070300JournalAndOtherDto[];

    constructor() {
        super();

        this.list = [];
    }
}

export { type Sheet070300JournalAndOtherDtoInterface, Sheet070300JournalAndOtherDto }
