import { AllBookHeaderDto, type AllBookHeaderDtoInterface } from './allBookHeaderDto';
import { AllBookUmuInputDataDto, type AllBookUmuInputDataDtoInterface } from './allBookUmuInputDataDto';
import { AllSheet0701CoverAndOrganizationDetailsDto, type AllSheet0701CoverAndOrganizationDetailsDtoInterface } from './allSheet0701CoverAndOrganizationDetailsDto';
import { AllSheet0702SummaryTableIncomeDto, type AllSheet0702SummaryTableIncomeDtoInterface } from './allSheet0702SummaryTableIncomeDto';
import { AllSheet0703JournalAndOtherDto, type AllSheet0703JournalAndOtherDtoInterface } from './allSheet0703JournalAndOtherDto';
import { AllSheet0704BorrowedMoneyDto, type AllSheet0704BorrowedMoneyDtoInterface } from './allSheet0704BorrowedMoneyDto';
import { AllSheet0705IncomeRelatedToGrantsDto, type AllSheet0705IncomeRelatedToGrantsDtoInterface } from './allSheet0705IncomeRelatedToGrantsDto';
import { AllSheet0706OtherIncomeDto, type AllSheet0706OtherIncomeDtoInterface } from './allSheet0706OtherIncomeDto';
import { AllSheet0707DonateDto, type AllSheet0707DonateDtoInterface } from './allSheet0707DonateDto';
import { AllSheet0708MediationDto, type AllSheet0708MediationDtoInterface } from './allSheet0708MediationDto';
import { AllSheet0709AnonymousInPoliticalPartyDto, type AllSheet0709AnonymousInPoliticalPartyDtoInterface } from './allSheet0709AnonymousInPoliticalPartyDto';
import { AllSheet0710SpecificPartyDto, type AllSheet0710SpecificPartyDtoInterface } from './allSheet0710SpecificPartyDto';
import { AllSheet0711ConsiderationPartyDto, type AllSheet0711ConsiderationPartyDtoInterface } from './allSheet0711ConsiderationPartyDto';
import { AllSheet0712PartyMediationDto, type AllSheet0712PartyMediationDtoInterface } from './allSheet0712PartyMediationDto';
import { AllSheet0713ListOfExpenditureItemsDto, type AllSheet0713ListOfExpenditureItemsDtoInterface } from './allSheet0713ListOfExpenditureItemsDto';
import { AllSheet0714ConstsDto, type AllSheet0714ConstsDtoInterface } from './allSheet0714ConstsDto';
import { AllSheet0715ExpenseDto, type AllSheet0715ExpenseDtoInterface } from './allSheet0715ExpenseDto';
import { AllSheet0716RelatedToGrantsDtoDto, type AllSheet0716RelatedToGrantsDtoDtoInterface } from './allSheet0716RelatedToGrantsDtoDto';
import { AllSheet0717SummaryTableOfAssetsDto, type AllSheet0717SummaryTableOfAssetsDtoInterface } from './allSheet0717SummaryTableOfAssetsDto';
import { AllSheet0718AssetsDto, type AllSheet0718AssetsDtoInterface } from './allSheet0718AssetsDto';
import { AllSheet0719RealEstateDto, type AllSheet0719RealEstateDtoInterface } from './allSheet0719RealEstateDto';
import { AllSheet0720OathDto, type AllSheet0720OathDtoInterface } from './allSheet0720OathDto';
import { AllSheet0800DifficultCollectReceiptDto, type AllSheet0800DifficultCollectReceiptDtoInterface } from './allSheet0800DifficultCollectReceiptDto';
import { AllSheet0802WithdrawalItemsByTransferDto, type AllSheet0802WithdrawalItemsByTransferDtoInterface } from './allSheet0802WithdrawalItemsByTransferDto';
import { AllSheet411710DonationClassifyDto, type AllSheet411710DonationClassifyDtoInterface } from './allSheet411710DonationClassifyDto';

interface AllBookShushiV05DtoInterface {

    /** ブックヘッダ */
    allBookHeaderDto: AllBookHeaderDtoInterface;

    /** 入力有無フラグ */
    allBookUmuInputDataDto: AllBookUmuInputDataDtoInterface;

    /** シート1 */
    allSheet0701CoverAndOrganizationDetailsDto: AllSheet0701CoverAndOrganizationDetailsDtoInterface;

    /** シート2 */
    allSheet0702SummaryTableIncomeDto: AllSheet0702SummaryTableIncomeDtoInterface;

    /** シート3 */
    allSheet0703JournalAndOtherDto: AllSheet0703JournalAndOtherDtoInterface;

    /** シート4 */
    allSheet0704BorrowedMoneyDto: AllSheet0704BorrowedMoneyDtoInterface;

    /** シート5 */
    allSheet0705IncomeRelatedToGrantsDto: AllSheet0705IncomeRelatedToGrantsDtoInterface;

    /** シート6 */
    allSheet0706OtherIncomeDto: AllSheet0706OtherIncomeDtoInterface;

    /** シート7 */
    allSheet0707DonateDto: AllSheet0707DonateDtoInterface;

    /** シート8 */
    allSheet0708MediationDto: AllSheet0708MediationDtoInterface;

    /** シート9 */
    allSheet0709AnonymousInPoliticalPartyDto: AllSheet0709AnonymousInPoliticalPartyDtoInterface;

    /** シート10 */
    allSheet0710SpecificPartyDto: AllSheet0710SpecificPartyDtoInterface;

    /** シート11 */
    allSheet0711ConsiderationPartyDto: AllSheet0711ConsiderationPartyDtoInterface;

    /** シート12 */
    allSheet0712PartyMediationDto: AllSheet0712PartyMediationDtoInterface;

    /** シート13 */
    allSheet0713ListOfExpenditureItemsDto: AllSheet0713ListOfExpenditureItemsDtoInterface;

    /** シート14 */
    allSheet0714ConstsDto: AllSheet0714ConstsDtoInterface;

    /** シート15 */
    allSheet0715ExpenseDto: AllSheet0715ExpenseDtoInterface;

    /** シート16 */
    allSheet0716RelatedToGrantsDtoDto: AllSheet0716RelatedToGrantsDtoDtoInterface;

    /** シート17 */
    allSheet0717SummaryTableOfAssetsDto: AllSheet0717SummaryTableOfAssetsDtoInterface;

    /** シート18 */
    allSheet0718AssetsDto: AllSheet0718AssetsDtoInterface;

    /** シート19 */
    allSheet0719RealEstateDto: AllSheet0719RealEstateDtoInterface;

    /** シート20 */
    allSheet0720OathDto: AllSheet0720OathDtoInterface;

    /** シート8 */
    allSheet0800DifficultCollectReceiptDto: AllSheet0800DifficultCollectReceiptDtoInterface;

    /** シート8の2 */
    allSheet0802WithdrawalItemsByTransferDto: AllSheet0802WithdrawalItemsByTransferDtoInterface;

    /** 租税特別措置 */
    allSheet411710DonationClassifyDto: AllSheet411710DonationClassifyDtoInterface;

}

class AllBookShushiV05Dto implements AllBookShushiV05DtoInterface {

    /** ブックヘッダ */
    allBookHeaderDto: AllBookHeaderDto;

    /** 入力有無フラグ */
    allBookUmuInputDataDto: AllBookUmuInputDataDto;

    /** シート1 */
    allSheet0701CoverAndOrganizationDetailsDto: AllSheet0701CoverAndOrganizationDetailsDto;

    /** シート2 */
    allSheet0702SummaryTableIncomeDto: AllSheet0702SummaryTableIncomeDto;

    /** シート3 */
    allSheet0703JournalAndOtherDto: AllSheet0703JournalAndOtherDto;

    /** シート4 */
    allSheet0704BorrowedMoneyDto: AllSheet0704BorrowedMoneyDto;

    /** シート5 */
    allSheet0705IncomeRelatedToGrantsDto: AllSheet0705IncomeRelatedToGrantsDto;

    /** シート6 */
    allSheet0706OtherIncomeDto: AllSheet0706OtherIncomeDto;

    /** シート7 */
    allSheet0707DonateDto: AllSheet0707DonateDto;

    /** シート8 */
    allSheet0708MediationDto: AllSheet0708MediationDto;

    /** シート9 */
    allSheet0709AnonymousInPoliticalPartyDto: AllSheet0709AnonymousInPoliticalPartyDto;

    /** シート10 */
    allSheet0710SpecificPartyDto: AllSheet0710SpecificPartyDto;

    /** シート11 */
    allSheet0711ConsiderationPartyDto: AllSheet0711ConsiderationPartyDto;

    /** シート12 */
    allSheet0712PartyMediationDto: AllSheet0712PartyMediationDto;

    /** シート13 */
    allSheet0713ListOfExpenditureItemsDto: AllSheet0713ListOfExpenditureItemsDto;

    /** シート14 */
    allSheet0714ConstsDto: AllSheet0714ConstsDto;

    /** シート15 */
    allSheet0715ExpenseDto: AllSheet0715ExpenseDto;

    /** シート16 */
    allSheet0716RelatedToGrantsDtoDto: AllSheet0716RelatedToGrantsDtoDto;

    /** シート17 */
    allSheet0717SummaryTableOfAssetsDto: AllSheet0717SummaryTableOfAssetsDto;

    /** シート18 */
    allSheet0718AssetsDto: AllSheet0718AssetsDto;

    /** シート19 */
    allSheet0719RealEstateDto: AllSheet0719RealEstateDto;

    /** シート20 */
    allSheet0720OathDto: AllSheet0720OathDto;

    /** シート8 */
    allSheet0800DifficultCollectReceiptDto: AllSheet0800DifficultCollectReceiptDto;

    /** シート8の2 */
    allSheet0802WithdrawalItemsByTransferDto: AllSheet0802WithdrawalItemsByTransferDto;

    /** 租税特別措置 */
    allSheet411710DonationClassifyDto: AllSheet411710DonationClassifyDto;

    constructor() {
        this.allBookHeaderDto = new AllBookHeaderDto();
        this.allBookUmuInputDataDto = new AllBookUmuInputDataDto();
        this.allSheet0701CoverAndOrganizationDetailsDto = new AllSheet0701CoverAndOrganizationDetailsDto();
        this.allSheet0702SummaryTableIncomeDto = new AllSheet0702SummaryTableIncomeDto();
        this.allSheet0703JournalAndOtherDto = new AllSheet0703JournalAndOtherDto();
        this.allSheet0704BorrowedMoneyDto = new AllSheet0704BorrowedMoneyDto();
        this.allSheet0705IncomeRelatedToGrantsDto = new AllSheet0705IncomeRelatedToGrantsDto();
        this.allSheet0706OtherIncomeDto = new AllSheet0706OtherIncomeDto();
        this.allSheet0707DonateDto = new AllSheet0707DonateDto();
        this.allSheet0708MediationDto = new AllSheet0708MediationDto();
        this.allSheet0709AnonymousInPoliticalPartyDto = new AllSheet0709AnonymousInPoliticalPartyDto();
        this.allSheet0710SpecificPartyDto = new AllSheet0710SpecificPartyDto();
        this.allSheet0711ConsiderationPartyDto = new AllSheet0711ConsiderationPartyDto();
        this.allSheet0712PartyMediationDto = new AllSheet0712PartyMediationDto();
        this.allSheet0713ListOfExpenditureItemsDto = new AllSheet0713ListOfExpenditureItemsDto();
        this.allSheet0714ConstsDto = new AllSheet0714ConstsDto();
        this.allSheet0715ExpenseDto = new AllSheet0715ExpenseDto();
        this.allSheet0716RelatedToGrantsDtoDto = new AllSheet0716RelatedToGrantsDtoDto();
        this.allSheet0717SummaryTableOfAssetsDto = new AllSheet0717SummaryTableOfAssetsDto();
        this.allSheet0718AssetsDto = new AllSheet0718AssetsDto();
        this.allSheet0719RealEstateDto = new AllSheet0719RealEstateDto();
        this.allSheet0720OathDto = new AllSheet0720OathDto();
        this.allSheet0800DifficultCollectReceiptDto = new AllSheet0800DifficultCollectReceiptDto();
        this.allSheet0802WithdrawalItemsByTransferDto = new AllSheet0802WithdrawalItemsByTransferDto();
        this.allSheet411710DonationClassifyDto = new AllSheet411710DonationClassifyDto();
    }
}

export { type AllBookShushiV05DtoInterface, AllBookShushiV05Dto }
