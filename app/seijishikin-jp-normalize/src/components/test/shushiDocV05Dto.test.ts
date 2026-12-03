import { describe, it, expect } from 'vitest';
import * as ShushiDto from '../main/dto/shushi_doc/v05';

describe('shushi_doc v05 DTOs', () => {
    it('All 138 DTO classes can be instantiated', () => {
        const exportedKeys = Object.keys(ShushiDto);
        // Each class is exported as a constructor
        const classNames = exportedKeys.filter((key) => typeof (ShushiDto as Record<string, unknown>)[key] === 'function');

        expect(classNames.length).toBe(138);

        classNames.forEach((className) => {
            const Cls = (ShushiDto as Record<string, new () => unknown>)[className];
            expect(Cls).toBeDefined();
            if (Cls) {
                const instance = new Cls();
                expect(instance).toBeDefined();
                expect(instance).toBeInstanceOf(Cls);
            }
        });
    });

    it('AbstractWorksheet inheritance works correctly', () => {
        const worksheet = new ShushiDto.AbstractWorksheet();
        expect(worksheet.pageTotal).toBe(0);

        const sheet0703 = new ShushiDto.Sheet070300JournalAndOtherDto();
        expect(sheet0703).toBeInstanceOf(ShushiDto.AbstractWorksheet);
        expect(sheet0703.pageTotal).toBe(0);
        expect(sheet0703.list).toEqual([]);

        const template0707 = new ShushiDto.Template0707SheetDto();
        expect(template0707).toBeInstanceOf(ShushiDto.AbstractWorksheet);
        expect(template0707.pageTotal).toBe(0);
        expect(template0707.sonotaTotal).toBe('');
        expect(template0707.list).toEqual([]);

        const sheet070701 = new ShushiDto.Sheet070701DonatePersonDto();
        expect(sheet070701).toBeInstanceOf(ShushiDto.Template0707SheetDto);
        expect(sheet070701).toBeInstanceOf(ShushiDto.AbstractWorksheet);
        expect(sheet070701.pageTotal).toBe(0);
        expect(sheet070701.sonotaTotal).toBe('');
        expect(sheet070701.list).toEqual([]);
    });

    it('AllBookHeaderDto has expected default values', () => {
        const header = new ShushiDto.AllBookHeaderDto();
        expect(header.version).toBe('20191220');
        expect(header.appName).toBe('収支報告書作成ソフト〔収支報告書作成ソフト〕');
        expect(header.fileFormatNo).toBe('');
        expect(header.flgKokuji).toBe('');
        expect(header.chouboAppVer).toBe('20150701');
    });

    it('AllBookShushiV05Dto initializes all child DTOs properly', () => {
        const allBook = new ShushiDto.AllBookShushiV05Dto();

        expect(allBook.allBookHeaderDto).toBeInstanceOf(ShushiDto.AllBookHeaderDto);
        expect(allBook.allBookUmuInputDataDto).toBeInstanceOf(ShushiDto.AllBookUmuInputDataDto);
        expect(allBook.allSheet0701CoverAndOrganizationDetailsDto).toBeInstanceOf(ShushiDto.AllSheet0701CoverAndOrganizationDetailsDto);
        expect(allBook.allSheet0702SummaryTableIncomeDto).toBeInstanceOf(ShushiDto.AllSheet0702SummaryTableIncomeDto);
        expect(allBook.allSheet0703JournalAndOtherDto).toBeInstanceOf(ShushiDto.AllSheet0703JournalAndOtherDto);
        expect(allBook.allSheet0704BorrowedMoneyDto).toBeInstanceOf(ShushiDto.AllSheet0704BorrowedMoneyDto);
        expect(allBook.allSheet0705IncomeRelatedToGrantsDto).toBeInstanceOf(ShushiDto.AllSheet0705IncomeRelatedToGrantsDto);
        expect(allBook.allSheet0706OtherIncomeDto).toBeInstanceOf(ShushiDto.AllSheet0706OtherIncomeDto);
        expect(allBook.allSheet0707DonateDto).toBeInstanceOf(ShushiDto.AllSheet0707DonateDto);
        expect(allBook.allSheet0708MediationDto).toBeInstanceOf(ShushiDto.AllSheet0708MediationDto);
        expect(allBook.allSheet0709AnonymousInPoliticalPartyDto).toBeInstanceOf(ShushiDto.AllSheet0709AnonymousInPoliticalPartyDto);
        expect(allBook.allSheet0710SpecificPartyDto).toBeInstanceOf(ShushiDto.AllSheet0710SpecificPartyDto);
        expect(allBook.allSheet0711ConsiderationPartyDto).toBeInstanceOf(ShushiDto.AllSheet0711ConsiderationPartyDto);
        expect(allBook.allSheet0712PartyMediationDto).toBeInstanceOf(ShushiDto.AllSheet0712PartyMediationDto);
        expect(allBook.allSheet0713ListOfExpenditureItemsDto).toBeInstanceOf(ShushiDto.AllSheet0713ListOfExpenditureItemsDto);
        expect(allBook.allSheet0714ConstsDto).toBeInstanceOf(ShushiDto.AllSheet0714ConstsDto);
        expect(allBook.allSheet0715ExpenseDto).toBeInstanceOf(ShushiDto.AllSheet0715ExpenseDto);
        expect(allBook.allSheet0716RelatedToGrantsDtoDto).toBeInstanceOf(ShushiDto.AllSheet0716RelatedToGrantsDtoDto);
        expect(allBook.allSheet0717SummaryTableOfAssetsDto).toBeInstanceOf(ShushiDto.AllSheet0717SummaryTableOfAssetsDto);
        expect(allBook.allSheet0718AssetsDto).toBeInstanceOf(ShushiDto.AllSheet0718AssetsDto);
        expect(allBook.allSheet0719RealEstateDto).toBeInstanceOf(ShushiDto.AllSheet0719RealEstateDto);
        expect(allBook.allSheet0720OathDto).toBeInstanceOf(ShushiDto.AllSheet0720OathDto);
        expect(allBook.allSheet0800DifficultCollectReceiptDto).toBeInstanceOf(ShushiDto.AllSheet0800DifficultCollectReceiptDto);
        expect(allBook.allSheet0802WithdrawalItemsByTransferDto).toBeInstanceOf(ShushiDto.AllSheet0802WithdrawalItemsByTransferDto);
        expect(allBook.allSheet411710DonationClassifyDto).toBeInstanceOf(ShushiDto.AllSheet411710DonationClassifyDto);
    });

    it('Supports modifying properties and populating lists', () => {
        const donateRow = new ShushiDto.Row070711DonateDto();
        donateRow.ichirenNo = 1;
        donateRow.kifusha = '山田太郎';
        donateRow.kingaku = 100000;
        donateRow.accrualDate = '2026-05-01';
        donateRow.jusho = '東京都千代田区';
        donateRow.shokugyou = '会社員';
        donateRow.bikou = '特記事項なし';
        donateRow.tohshibangou = 10;
        donateRow.flgZeigakuKohjo = 1;
        donateRow.gyoukubun = 0;

        const sheet070701 = new ShushiDto.Sheet070701DonatePersonDto();
        sheet070701.pageTotal = 100000;
        sheet070701.sonotaTotal = '0';
        sheet070701.list.push(donateRow);

        expect(sheet070701.list.length).toBe(1);
        const row = sheet070701.list[0];
        expect(row?.kifusha).toBe('山田太郎');
        expect(row?.kingaku).toBe(100000);
        expect(row?.shokugyou).toBe('会社員');
    });
});
