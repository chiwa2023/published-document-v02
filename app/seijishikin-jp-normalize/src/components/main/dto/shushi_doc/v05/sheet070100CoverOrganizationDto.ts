interface Sheet070100CoverOrganizationDtoInterface {

    /** 報告年 */
    houkokuNen: number;

    /** 開催年月日 */
    dateKaisai: string;

    /** 政治団体名称 */
    dantaiName01: string;

    /** 政治団体名称かな */
    dantaiNameKana: string;

    /** 事務所の住所 */
    jimushoJusho: string;

    /** 事務所の住所建物 */
    jimushoJushoTatemono: string;

    /** 代表者の姓 */
    daihyoushaNameLast: string;

    /** 代表者の名 */
    daihyoushaNameFirst: string;

    /** 会計責任者の姓 */
    kaikeiSekinnshaNameLast: string;

    /** 会計責任者の名 */
    kaikeiSekinnshaNameFirst: string;

    /** 事務担当者1の姓 */
    jimuTantousha1NameLast: string;

    /** 事務担当者1の名 */
    jimuTantousha1NameFirst: string;

    /** 事務担当者1の電話番号 */
    jimuTantousha1Tel: string;

    /** 事務担当者2の姓 */
    jimuTantousha2NameLast: string;

    /** 事務担当者2の名 */
    jimuTantousha2NameFirst: string;

    /** 事務担当者2の電話番号 */
    jimuTantousha2Tel: string;

    /** 事務担当者3の姓 */
    jimuTantousha3NameLast: string;

    /** 事務担当者3の名 */
    jimuTantousha3NameFirst: string;

    /** 事務担当者3の電話番号 */
    jimuTantousha3Tel: string;

    /** 団体区分 */
    dantaiKbn: string;

    /** 活動区域区分 */
    katsudouKuikiKbn: number;

    /** 資金管理団体の有無 */
    umuShikinKanrenDantai: number;

    /** 公職の名称 */
    koushokuName: string;

    /** 現職候補者の別 */
    koushokuGenKouho: string;

    /** 資金管理団体の設立者の姓 */
    shikinDaihyouName1: string;

    /** 資金管理団体の設立者の名 */
    shikinDaihyouName2: string;

    /** 資金管理団体の指定期間(開始) */
    kanriDantaiPeriodStart: string;

    /** 資金管理団体の指定期間(終了) */
    kanriDantaiPeriodEnd: string;

    /** 資金管理団体の複数指定期間 */
    kanriDantaiPeriodRest: string;

    /** 国会議員関連団体区分 */
    kokkaiGiinDantaiKbn: number;

    /** 国家議員1の姓 */
    kokkaiGiin1NameLast: string;

    /** 国家議員1の名 */
    kokkaiGiin1NameFirst: string;

    /** 国家議員1の公職(衆参) */
    kokkaiGiin1ShuuSan: string;

    /** 国家議員1現職と候補者の別 */
    kokkaiGiin1GenKouho: string;

    /** 国会議員関係団体の特例適用期間(開始) */
    giinDantantaiTokureiPeriodStart: string;

    /** 国会議員関係団体の特例適用期間(終了) */
    giinDantantaiTokureiPeriodEnd: string;

    /** 国会議員関係団体の複数特例適用期間 */
    giinDantantaiTokureiPeriodRest: string;

    /** 国家議員2の姓 */
    kokkaiGiin2NameLast: string;

    /** 国家議員2の名 */
    kokkaiGiin2NameFirst: string;

    /** 国家議員2の公職(衆参) */
    kokkaiGiin2ShuuSan: string;

    /** 国家議員2現職と候補者の別 */
    kokkaiGiin2GenKouho: string;

    /** 国家議員3の姓 */
    kokkaiGiin3NameLast: string;

    /** 国家議員3の姓 */
    kokkaiGiin3NameFirst: string;

    /** 国家議員3の公職(衆参) */
    kokkaiGiin3ShuuSan: string;

    /** 国家議員3現職と候補者の別 */
    kokkaiGiin3GenKouho: string;

}

class Sheet070100CoverOrganizationDto implements Sheet070100CoverOrganizationDtoInterface {

    /** 報告年 */
    houkokuNen: number;

    /** 開催年月日 */
    dateKaisai: string;

    /** 政治団体名称 */
    dantaiName01: string;

    /** 政治団体名称かな */
    dantaiNameKana: string;

    /** 事務所の住所 */
    jimushoJusho: string;

    /** 事務所の住所建物 */
    jimushoJushoTatemono: string;

    /** 代表者の姓 */
    daihyoushaNameLast: string;

    /** 代表者の名 */
    daihyoushaNameFirst: string;

    /** 会計責任者の姓 */
    kaikeiSekinnshaNameLast: string;

    /** 会計責任者の名 */
    kaikeiSekinnshaNameFirst: string;

    /** 事務担当者1の姓 */
    jimuTantousha1NameLast: string;

    /** 事務担当者1の名 */
    jimuTantousha1NameFirst: string;

    /** 事務担当者1の電話番号 */
    jimuTantousha1Tel: string;

    /** 事務担当者2の姓 */
    jimuTantousha2NameLast: string;

    /** 事務担当者2の名 */
    jimuTantousha2NameFirst: string;

    /** 事務担当者2の電話番号 */
    jimuTantousha2Tel: string;

    /** 事務担当者3の姓 */
    jimuTantousha3NameLast: string;

    /** 事務担当者3の名 */
    jimuTantousha3NameFirst: string;

    /** 事務担当者3の電話番号 */
    jimuTantousha3Tel: string;

    /** 団体区分 */
    dantaiKbn: string;

    /** 活動区域区分 */
    katsudouKuikiKbn: number;

    /** 資金管理団体の有無 */
    umuShikinKanrenDantai: number;

    /** 公職の名称 */
    koushokuName: string;

    /** 現職候補者の別 */
    koushokuGenKouho: string;

    /** 資金管理団体の設立者の姓 */
    shikinDaihyouName1: string;

    /** 資金管理団体の設立者の名 */
    shikinDaihyouName2: string;

    /** 資金管理団体の指定期間(開始) */
    kanriDantaiPeriodStart: string;

    /** 資金管理団体の指定期間(終了) */
    kanriDantaiPeriodEnd: string;

    /** 資金管理団体の複数指定期間 */
    kanriDantaiPeriodRest: string;

    /** 国会議員関連団体区分 */
    kokkaiGiinDantaiKbn: number;

    /** 国家議員1の姓 */
    kokkaiGiin1NameLast: string;

    /** 国家議員1の名 */
    kokkaiGiin1NameFirst: string;

    /** 国家議員1の公職(衆参) */
    kokkaiGiin1ShuuSan: string;

    /** 国家議員1現職と候補者の別 */
    kokkaiGiin1GenKouho: string;

    /** 国会議員関係団体の特例適用期間(開始) */
    giinDantantaiTokureiPeriodStart: string;

    /** 国会議員関係団体の特例適用期間(終了) */
    giinDantantaiTokureiPeriodEnd: string;

    /** 国会議員関係団体の複数特例適用期間 */
    giinDantantaiTokureiPeriodRest: string;

    /** 国家議員2の姓 */
    kokkaiGiin2NameLast: string;

    /** 国家議員2の名 */
    kokkaiGiin2NameFirst: string;

    /** 国家議員2の公職(衆参) */
    kokkaiGiin2ShuuSan: string;

    /** 国家議員2現職と候補者の別 */
    kokkaiGiin2GenKouho: string;

    /** 国家議員3の姓 */
    kokkaiGiin3NameLast: string;

    /** 国家議員3の姓 */
    kokkaiGiin3NameFirst: string;

    /** 国家議員3の公職(衆参) */
    kokkaiGiin3ShuuSan: string;

    /** 国家議員3現職と候補者の別 */
    kokkaiGiin3GenKouho: string;

    constructor() {

        const INIT_NUMBER: number = 0;
        const INIT_STRING: string = "";

        this.houkokuNen = INIT_NUMBER;
        this.dateKaisai = INIT_STRING;
        this.dantaiName01 = INIT_STRING;
        this.dantaiNameKana = INIT_STRING;
        this.jimushoJusho = INIT_STRING;
        this.jimushoJushoTatemono = INIT_STRING;
        this.daihyoushaNameLast = INIT_STRING;
        this.daihyoushaNameFirst = INIT_STRING;
        this.kaikeiSekinnshaNameLast = INIT_STRING;
        this.kaikeiSekinnshaNameFirst = INIT_STRING;
        this.jimuTantousha1NameLast = INIT_STRING;
        this.jimuTantousha1NameFirst = INIT_STRING;
        this.jimuTantousha1Tel = INIT_STRING;
        this.jimuTantousha2NameLast = INIT_STRING;
        this.jimuTantousha2NameFirst = INIT_STRING;
        this.jimuTantousha2Tel = INIT_STRING;
        this.jimuTantousha3NameLast = INIT_STRING;
        this.jimuTantousha3NameFirst = INIT_STRING;
        this.jimuTantousha3Tel = INIT_STRING;
        this.dantaiKbn = INIT_STRING;
        this.katsudouKuikiKbn = INIT_NUMBER;
        this.umuShikinKanrenDantai = INIT_NUMBER;
        this.koushokuName = INIT_STRING;
        this.koushokuGenKouho = INIT_STRING;
        this.shikinDaihyouName1 = INIT_STRING;
        this.shikinDaihyouName2 = INIT_STRING;
        this.kanriDantaiPeriodStart = INIT_STRING;
        this.kanriDantaiPeriodEnd = INIT_STRING;
        this.kanriDantaiPeriodRest = INIT_STRING;
        this.kokkaiGiinDantaiKbn = INIT_NUMBER;
        this.kokkaiGiin1NameLast = INIT_STRING;
        this.kokkaiGiin1NameFirst = INIT_STRING;
        this.kokkaiGiin1ShuuSan = INIT_STRING;
        this.kokkaiGiin1GenKouho = INIT_STRING;
        this.giinDantantaiTokureiPeriodStart = INIT_STRING;
        this.giinDantantaiTokureiPeriodEnd = INIT_STRING;
        this.giinDantantaiTokureiPeriodRest = INIT_STRING;
        this.kokkaiGiin2NameLast = INIT_STRING;
        this.kokkaiGiin2NameFirst = INIT_STRING;
        this.kokkaiGiin2ShuuSan = INIT_STRING;
        this.kokkaiGiin2GenKouho = INIT_STRING;
        this.kokkaiGiin3NameLast = INIT_STRING;
        this.kokkaiGiin3NameFirst = INIT_STRING;
        this.kokkaiGiin3ShuuSan = INIT_STRING;
        this.kokkaiGiin3GenKouho = INIT_STRING;
    }
}

export { type Sheet070100CoverOrganizationDtoInterface, Sheet070100CoverOrganizationDto }
