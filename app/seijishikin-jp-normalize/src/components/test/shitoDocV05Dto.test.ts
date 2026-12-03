import { describe, it, expect } from 'vitest';
import {
    AllBookShitoV05Dto,
    BookHeadDto,
    KaikeiKijunKingakuDto,
    KaikeiShishutuKijunDto,
    Kbn080201Dto,
    Kbn080202Dto,
    Kbn080401Dto,
    Kbn080402Dto,
    Kbn080403Dto,
    Kbn080404Dto,
    Kbn080405Dto,
    Kbn080406Dto,
    Kbn080407Dto,
    Kbn080408Dto,
    Kbn080409Dto,
    Kbn080410Dto,
    Kbn080411Dto,
    Kbn080412Dto,
    Kbn080601Dto,
    Kbn080602Dto,
    Kbn080603Dto,
    RowShito0802Dto,
    RowShito0805Dto,
    RowShito0806Dto,
    RowShito0901Dto,
    RowShitoCoreDto,
    Sheet0801Dto,
    Sheet0802Dto,
    Sheet0803Dto,
    Sheet0804Dto,
    Sheet0805Dto,
    Sheet0806Dto,
    Sheet0807Dto,
    Sheet0901Dto,
    Sheet0902Dto,
    Shito0801Dto,
    Shito0802Dto,
    Shito0803Dto,
    Shito0804Dto,
    Shito0805Dto,
    Shito0806Dto,
    Shito0807Dto,
    Shito0901Dto,
    Shito0902Dto,
    SitoUmuFlgDto,
} from '../main/dto/shito_doc/v05';

describe('shito_doc v05 DTOs', () => {
    it('Leaf DTOs instantiate with default values', () => {
        const bookHead = new BookHeadDto();
        expect(bookHead.version).toBe('');
        expect(bookHead.apliName).toBe('');
        expect(bookHead.flgApli).toBe('');
        expect(bookHead.flgHonbu).toBe('');

        const sitoUmuFlg = new SitoUmuFlgDto();
        expect(sitoUmuFlg.umuStatusText).toBe('');

        const kaikeiKijunKingaku = new KaikeiKijunKingakuDto();
        expect(kaikeiKijunKingaku.amount).toBe(0);

        const rowCore = new RowShitoCoreDto();
        expect(rowCore.rowNo).toBe(0);
        expect(rowCore.usageItem).toBe('');
        expect(rowCore.amountAll).toBe(0);
        expect(rowCore.amountKoufukin).toBe(0);
        expect(rowCore.amountMyFunds).toBe(0);
        expect(rowCore.accrualDate).toBe('');
        expect(rowCore.payeeName).toBe('');
        expect(rowCore.address).toBe('');
        expect(rowCore.bikou).toBe('');
        expect(rowCore.flgCollectRecipt).toBe(0);

        const row0802 = new RowShito0802Dto();
        expect(row0802.rowNo).toBe(0);
        expect(row0802.itemName).toBe('');
        expect(row0802.accrualDate).toBe('');
        expect(row0802.amount).toBe(0);

        const row0805 = new RowShito0805Dto();
        expect(row0805.rowNo).toBe(0);
        expect(row0805.sibuName).toBe('');
        expect(row0805.amount).toBe(0);
        expect(row0805.accrualDate).toBe('');
        expect(row0805.purpose).toBe('');
        expect(row0805.bikou).toBe('');
        expect(row0805.rowKbn).toBe(0);

        const row0806 = new RowShito0806Dto();
        expect(row0806.rowNo).toBe(0);
        expect(row0806.accrualDate).toBe('');
        expect(row0806.amount).toBe(0);
        expect(row0806.bikou).toBe('');

        const row0901 = new RowShito0901Dto();
        expect(row0901.rowNo).toBe(0);
        expect(row0901.itemName).toBe('');
        expect(row0901.digest).toBe('');
        expect(row0901.amount).toBe(0);
        expect(row0901.accrualDate).toBe('');
        expect(row0901.explainText).toBe('');

        const sheet0801 = new Sheet0801Dto();
        expect(sheet0801.nendo).toBe(0);
        expect(sheet0801.partyName).toBe('');
        expect(sheet0801.partyNameKana).toBe('');
        expect(sheet0801.officeAddress).toBe('');
        expect(sheet0801.delegateName).toBe('');
        expect(sheet0801.accountManagerName).toBe('');
        expect(sheet0801.worker1Name).toBe('');
        expect(sheet0801.worker1Tel).toBe('');
        expect(sheet0801.worker2Name).toBe('');
        expect(sheet0801.worker2Tel).toBe('');
        expect(sheet0801.shibuKbn).toBe(0);
        expect(sheet0801.kaisanKbn).toBe(0);
        expect(sheet0801.kaisanDate).toBe('');
        expect(sheet0801.seiriNo).toBe('');
        expect(sheet0801.uketsukeNo).toBe('');

        const sheet0803 = new Sheet0803Dto();
        expect(sheet0803.totalShibuKoufuAll).toBe(0);
        expect(sheet0803.totalShibuKoufuBikou).toBe('');
        expect(sheet0803.totalAllAmountAll).toBe(0);
        expect(sheet0803.totalAllAmountBikou).toBe('');

        const sheet0807 = new Sheet0807Dto();
        expect(sheet0807.copyRecipt).toBe(0);
        expect(sheet0807.auditOption).toBe(0);
        expect(sheet0807.auditReport).toBe(0);
        expect(sheet0807.shibuDocument).toBe(0);
        expect(sheet0807.governingDocument).toBe(0);
        expect(sheet0807.flgConfirm).toBe(0);
        expect(sheet0807.accrualDate).toBe('');

        const sheet0902 = new Sheet0902Dto();
        expect(sheet0902.itemName).toBe('');
        expect(sheet0902.digest).toBe('');
        expect(sheet0902.dantaiName).toBe('');
    });

    it('Level 1 and 2 DTOs instantiate with default values and arrays', () => {
        const kaikeiShishutuKijun = new KaikeiShishutuKijunDto();
        expect(kaikeiShishutuKijun.kaikeiKijunKingakuDto).toBeInstanceOf(KaikeiKijunKingakuDto);

        const kbn080201 = new Kbn080201Dto();
        expect(kbn080201.list).toEqual([]);

        const kbn080202 = new Kbn080202Dto();
        expect(kbn080202.totalAmount).toBe(0);
        expect(kbn080202.list).toEqual([]);

        const kbn080601 = new Kbn080601Dto();
        expect(kbn080601.subTotal).toBe(0);
        expect(kbn080601.subTotalBikou).toBe('');
        expect(kbn080601.list).toEqual([]);

        const kbn080602 = new Kbn080602Dto();
        expect(kbn080602.subTotal).toBe(0);
        expect(kbn080602.subTotalBikou).toBe('');
        expect(kbn080602.list).toEqual([]);

        const kbn080603 = new Kbn080603Dto();
        expect(kbn080603.subTotal).toBe(0);
        expect(kbn080603.subTotalBikou).toBe('');
        expect(kbn080603.list).toEqual([]);

        const sheet0804 = new Sheet0804Dto();
        expect(sheet0804.himoku).toBe('');
        expect(sheet0804.sonotaAmount).toBe(0);
        expect(sheet0804.sonotaKoufukin).toBe('');
        expect(sheet0804.sonotaMyFunds).toBe('');
        expect(sheet0804.amountAll).toBe(0);
        expect(sheet0804.amountAllKoufukin).toBe(0);
        expect(sheet0804.amountAllMyFunds).toBe(0);
        expect(sheet0804.list).toEqual([]);

        const sheet0805 = new Sheet0805Dto();
        expect(sheet0805.sumAmount).toBe(0);
        expect(sheet0805.list).toEqual([]);

        const sheet0901 = new Sheet0901Dto();
        expect(sheet0901.list).toEqual([]);

        const shito0801 = new Shito0801Dto();
        expect(shito0801.sheet0801Dto).toBeInstanceOf(Sheet0801Dto);

        const shito0803 = new Shito0803Dto();
        expect(shito0803.sheet0803Dto).toBeInstanceOf(Sheet0803Dto);

        const shito0807 = new Shito0807Dto();
        expect(shito0807.sheet0807Dto).toBeInstanceOf(Sheet0807Dto);

        const shito0901 = new Shito0901Dto();
        expect(shito0901.sheet0901Dto).toBeInstanceOf(Sheet0901Dto);

        const shito0902 = new Shito0902Dto();
        expect(shito0902.list).toEqual([]);

        // Kbn080401 - Kbn080412
        const kbn0804List = [
            new Kbn080401Dto(),
            new Kbn080402Dto(),
            new Kbn080403Dto(),
            new Kbn080404Dto(),
            new Kbn080405Dto(),
            new Kbn080406Dto(),
            new Kbn080407Dto(),
            new Kbn080408Dto(),
            new Kbn080409Dto(),
            new Kbn080410Dto(),
            new Kbn080411Dto(),
            new Kbn080412Dto(),
        ];
        kbn0804List.forEach((kbn) => {
            expect(kbn.list).toEqual([]);
        });

        const sheet0802 = new Sheet0802Dto();
        expect(sheet0802.kbn080201Dto).toBeInstanceOf(Kbn080201Dto);
        expect(sheet0802.kbn080202Dto).toBeInstanceOf(Kbn080202Dto);

        const sheet0806 = new Sheet0806Dto();
        expect(sheet0806.fundsName).toBe('');
        expect(sheet0806.totalLastYear).toBe(0);
        expect(sheet0806.fundsPurpose).toBe('');
        expect(sheet0806.total).toBe(0);
        expect(sheet0806.totalBikou).toBe('');
        expect(sheet0806.totalThisYear).toBe(0);
        expect(sheet0806.totalThisYearBikou).toBe('');
        expect(sheet0806.totalIncrease).toBe(0);
        expect(sheet0806.totalIncreaseBikou).toBe('');
        expect(sheet0806.kbn080601Dto).toBeInstanceOf(Kbn080601Dto);
        expect(sheet0806.kbn080602Dto).toBeInstanceOf(Kbn080602Dto);
        expect(sheet0806.kbn080603Dto).toBeInstanceOf(Kbn080603Dto);

        const shito0805 = new Shito0805Dto();
        expect(shito0805.sheet0805Dto).toBeInstanceOf(Sheet0805Dto);
    });

    it('Level 3 and 4 DTOs instantiate with default values and nested hierarchies', () => {
        const shito0802 = new Shito0802Dto();
        expect(shito0802.sheet0802Dto).toBeInstanceOf(Sheet0802Dto);

        const shito0804 = new Shito0804Dto();
        expect(shito0804.kbn080401Dto).toBeInstanceOf(Kbn080401Dto);
        expect(shito0804.kbn080402Dto).toBeInstanceOf(Kbn080402Dto);
        expect(shito0804.kbn080403Dto).toBeInstanceOf(Kbn080403Dto);
        expect(shito0804.kbn080404Dto).toBeInstanceOf(Kbn080404Dto);
        expect(shito0804.kbn080405Dto).toBeInstanceOf(Kbn080405Dto);
        expect(shito0804.kbn080406Dto).toBeInstanceOf(Kbn080406Dto);
        expect(shito0804.kbn080407Dto).toBeInstanceOf(Kbn080407Dto);
        expect(shito0804.kbn080408Dto).toBeInstanceOf(Kbn080408Dto);
        expect(shito0804.kbn080409Dto).toBeInstanceOf(Kbn080409Dto);
        expect(shito0804.kbn080410Dto).toBeInstanceOf(Kbn080410Dto);
        expect(shito0804.kbn080411Dto).toBeInstanceOf(Kbn080411Dto);
        expect(shito0804.kbn080412Dto).toBeInstanceOf(Kbn080412Dto);

        const shito0806 = new Shito0806Dto();
        expect(shito0806.list).toEqual([]);

        const allBook = new AllBookShitoV05Dto();
        expect(allBook.bookHeadDto).toBeInstanceOf(BookHeadDto);
        expect(allBook.sitoUmuFlgDto).toBeInstanceOf(SitoUmuFlgDto);
        expect(allBook.shito0801Dto).toBeInstanceOf(Shito0801Dto);
        expect(allBook.shito0802Dto).toBeInstanceOf(Shito0802Dto);
        expect(allBook.shito0803Dto).toBeInstanceOf(Shito0803Dto);
        expect(allBook.shito0804Dto).toBeInstanceOf(Shito0804Dto);
        expect(allBook.shito0805Dto).toBeInstanceOf(Shito0805Dto);
        expect(allBook.shito0806Dto).toBeInstanceOf(Shito0806Dto);
        expect(allBook.shito0807Dto).toBeInstanceOf(Shito0807Dto);
        expect(allBook.shito0901Dto).toBeInstanceOf(Shito0901Dto);
        expect(allBook.shito0902Dto).toBeInstanceOf(Shito0902Dto);
        expect(allBook.kaikeiShishutuKijunDto).toBeInstanceOf(KaikeiShishutuKijunDto);
    });

    it('Allows modifying and accessing properties', () => {
        const allBook = new AllBookShitoV05Dto();
        allBook.bookHeadDto.version = '20261119';
        allBook.bookHeadDto.apliName = 'TestApp';
        expect(allBook.bookHeadDto.version).toBe('20261119');
        expect(allBook.bookHeadDto.apliName).toBe('TestApp');

        const rowCore = new RowShitoCoreDto();
        rowCore.rowNo = 1;
        rowCore.usageItem = '事務所費';
        rowCore.amountAll = 50000;
        const sheet0804 = new Sheet0804Dto();
        sheet0804.list.push(rowCore);
        allBook.shito0804Dto.kbn080401Dto.list.push(sheet0804);

        const firstSheet = allBook.shito0804Dto.kbn080401Dto.list[0];
        const firstRow = firstSheet?.list[0];
        expect(firstRow?.amountAll).toBe(50000);
        expect(firstRow?.usageItem).toBe('事務所費');
    });
});
