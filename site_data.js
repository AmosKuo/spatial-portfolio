/**
 * ghspatial 光盒影像 - 全站動態資料庫與智能比對引擎 (Site Data & Pre-Sync Diff Engine)
 */

const space_photos = [
    "assets/cafe_social/space_09.jpg",
    "assets/cafe_social/space_01.jpg",
    "assets/cafe_social/space_02.jpg",
    "assets/cafe_social/space_03.jpg",
    "assets/cafe_social/space_04.jpg",
    "assets/cafe_social/space_05.jpg",
    "assets/cafe_social/space_06.jpg",
    "assets/cafe_social/space_07.jpg",
    "assets/cafe_social/space_08.jpg",
    "assets/cafe_social/space_10.jpg",
    "assets/cafe_social/space_11.jpg",
    "assets/cafe_social/space_12.jpg",
    "assets/cafe_social/space_13.jpg",
    "assets/cafe_social/space_14.jpg",
    "assets/cafe_social/space_15.jpg",
    "assets/cafe_social/space_16.jpg"
];

const food_photos = [
    "assets/cafe_social/food_01.jpg",
    "assets/cafe_social/food_02.jpg",
    "assets/cafe_social/food_03.jpg",
    "assets/cafe_social/food_04.jpg",
    "assets/cafe_social/food_05.jpg",
    "assets/cafe_social/food_06.jpg"
];

const cafePhotoTags = {};
space_photos.forEach(p => cafePhotoTags[p] = "空間氛圍");
food_photos.forEach(p => cafePhotoTags[p] = "食物");

window.GHSpatialDataDefault = {
    version: "1.1.0",
    lastUpdated: 1725116400000,
    adminPassword: "168",

    pageContent: {
        "index": {
            "updatedAt": 1725116400000,
            "title": "ghspatial 光盒影像 | Spatial Photography",
            "heroTitle": "ghspatial 光盒影像",
            "heroSubtitle": "High-end spatial and architectural photography by ghspatial 光盒影像.",
            "scrollText": "SCROLL"
        },
        "about": {
            "updatedAt": 1725116400000,
            "title": "關於光盒 | ghspatial",
            "heading": "關於光盒影像",
            "intro1": "光盒影像（ghspatial）專注於高階室內設計、建築場域與商業品牌視覺攝影。我們深知一幅優秀的空間作品，包含了設計師無數個日夜的雕琢與業主對生活的寄託。",
            "intro2": "我們的拍攝核心在於「精準控光與自然還原」。不使用誇張變形的超廣角干擾視野，而是透過專業移軸鏡頭與自然光影補光，捕捉垂直水平的結構幾何、材質紋理的微細觸感，以及空氣中流動的生活氛圍。",
            "stat1Num": "100%",
            "stat1Label": "專業控光與移軸透視",
            "stat2Num": "商業 & 住宅",
            "stat2Label": "高質感空間視覺拍攝",
            "stat3Num": "設計師信任",
            "stat3Label": "國際設計大獎作品紀錄"
        },
        "pricing": {
            "updatedAt": 1789750000000,
            "title": "價目表 | GH Spatial 空間攝影",
            "heading": "GH Spatial｜空間攝影專案報價",
            "subheading": "專業空間與建築攝影服務，依據空間坪數與視覺需求提供專屬規劃",
            "featuredPlan": {
                "badge": "首次合作限定",
                "title": "設計師首次合作｜打樣方案",
                "price": "NT$12,000",
                "desc": "限首次合作之設計團隊，每個團隊限使用一次。",
                "items": [
                    "拍攝時間：4 小時內",
                    "交付照片：15 張精修圖"
                ]
            },
            "planSmall": {
                "title": "25 坪內｜標準方案",
                "price": "NT$18,000",
                "desc": "適合 25 坪內單一空間或小型住宅案完整紀錄。",
                "items": [
                    "拍攝時間：4 小時內",
                    "交付照片：15 張精修圖"
                ]
            },
            "planMedium": {
                "title": "26–49 坪｜經典方案",
                "price": "NT$25,000",
                "desc": "完整紀錄標準三至四房空間設計細節。",
                "items": [
                    "拍攝時間：6 小時內",
                    "交付照片：20–25 張精修圖"
                ]
            },
            "planLarge": {
                "title": "50 坪以上｜旗艦方案",
                "price": "NT$32,000",
                "desc": "針對大坪數豪宅與多空間深度拍攝，確保角落光影極致呈現。",
                "items": [
                    "拍攝時間：8 小時內",
                    "交付照片：30–40 張精修圖"
                ]
            },
            "notes": [
                "【加購與超時】精修照片加購：NT$1,200／張。超過方案拍攝時間後，超時費為 NT$1,200／小時。若產生超時費，可全額折抵加購照片費用，將超時成本轉為照片資產。若案場坪數略超過方案範圍，但空間動線單純、拍攝進度順利，且未超過方案時數，將視現場狀況評估是否維持原方案價格。",
                "【拍攝方式】以自然光及現場燈光為主要拍攝基礎，透過現場光影調整，呈現空間的材質、比例與氛圍。拍攝前請完成：空間清潔、軟裝配置、物件整理。如需空間短影音或其他動態影像，另行報價。",
                "【照片交付】拍攝完成後 10 個工作日內提供照片預覽。確認照片後，於 10 個工作日內交付最終精修大檔。基本修圖包含：曝光與白平衡調整、色彩校正、明暗與光影調整、透視及垂直線校正。如需移除物件、改變空間樣貌或特殊合成，另行報價。",
                "【使用授權】攝影著作權歸 GH Spatial／耿宏所有。客戶於付清款項後，可無限期使用交付照片於自身品牌、作品集、網站及社群等行銷用途。不得將照片轉授權予第三方使用。如有建築競賽、出版、媒體使用或著作權買斷需求，另行洽談。"
            ],
            "process": [
                "建議於拍攝前 1 個月預約。",
                "確認檔期後，收取 NT$5,000 訂金以保留拍攝時段。",
                "拍攝前請提供：現場手機照片、平面圖／配置圖（如有）、3D 模擬圖（如有）。",
                "執行專案拍攝與現場光影調度。",
                "拍攝完成後 10 個工作日內提供照片預覽。",
                "確認照片後，於 10 個工作日內交付最終精修大檔。",
                "尾款於最終照片交付前結清 (如有企業固定請款流程，請於預約時提前告知)。",
                "交通費說明：新竹縣市 免費 ｜ 桃園／苗栗 NT$1,000 ｜ 新北／台中 NT$2,000 ｜ 台北／彰化／雲林／嘉義 NT$3,000 ｜ 台南／高雄 NT$4,000 (其他地區另行報價)。"
            ]
        },
        "contact": {
            "updatedAt": 1725116400000,
            "title": "聯絡我 | ghspatial 光盒影像",
            "heading": "預約與檔期諮詢",
            "subheading": "請填寫以下空間資訊表單，我們將於 24 小時內主動與您聯繫。"
        }
    },

    projects: [
        {
            "id": "proj_xiaoyaoyou",
            "updatedAt": 1798516000000,
            "title": "建築外觀_未來里逍遙遊",
            "subtitle": "竹北 ｜ 未來里建設",
            "category": "architecture",
            "categoryName": "建築外觀",
            "coverImg": "assets/arch_xiaoyaoyou/A1_02813-HDR.jpg",
            "link": "arch_xiaoyaoyou.html",
            "photos": [
                "assets/arch_xiaoyaoyou/A1_02813-HDR.jpg", "assets/arch_xiaoyaoyou/A1_02807-HDR-編輯.jpg", "assets/arch_xiaoyaoyou/A1_02816-HDR.jpg", "assets/arch_xiaoyaoyou/A1_02819-HDR.jpg"
            ]
        },
        {
            "id": "proj_ruoshan",
            "updatedAt": 1798515000000,
            "title": "建築外觀_若山二",
            "subtitle": "竹北 ｜ 垂直綠意與建築立面",
            "category": "architecture",
            "categoryName": "建築外觀",
            "coverImg": "assets/arch_ruoshan/A1_03736-HDR.jpg",
            "link": "arch_ruoshan.html",
            "photos": [
                "assets/arch_ruoshan/A1_03736-HDR.jpg", "assets/arch_ruoshan/A1_03721-HDR.jpg", "assets/arch_ruoshan/A1_03727-HDR.jpg"
            ]
        },
        {
            "id": "proj_urban15",
            "updatedAt": 1798515000000,
            "title": "建築外觀_Urban 15",
            "subtitle": "竹北 ｜ 懸挑量體與現代住宅外觀",
            "category": "architecture",
            "categoryName": "建築外觀",
            "coverImg": "assets/arch_urban15/A1_03691-HDR.jpg",
            "link": "arch_urban15.html",
            "photos": [
                "assets/arch_urban15/A1_03691-HDR.jpg", "assets/arch_urban15/A1_03688-HDR.jpg", "assets/arch_urban15/A1_03712.jpg", "assets/arch_urban15/A1_03739-HDR.jpg"
            ]
        },
        {
            "id": "proj_yuanjianzhu",
            "updatedAt": 1798512000000,
            "title": "建築外觀_原見築",
            "subtitle": "竹北 ｜ 建築外觀與光影序列",
            "category": "architecture",
            "categoryName": "建築外觀",
            "coverImg": "assets/arch_yuanjianzhu/A1_03341-HDR.jpg",
            "link": "arch_yuanjianzhu.html",
            "photos": [
                "assets/arch_yuanjianzhu/A1_03341-HDR.jpg", "assets/arch_yuanjianzhu/A1_02677-HDR.jpg", "assets/arch_yuanjianzhu/A1_03332-HDR.jpg", "assets/arch_yuanjianzhu/A1_03335-HDR.jpg", "assets/arch_yuanjianzhu/A1_03338-HDR.jpg", "assets/arch_yuanjianzhu/A1_03344-HDR.jpg", "assets/arch_yuanjianzhu/A1_03347-HDR.jpg", "assets/arch_yuanjianzhu/A1_03350-HDR.jpg", "assets/arch_yuanjianzhu/A1_03353-HDR.jpg", "assets/arch_yuanjianzhu/A1_03356-HDR.jpg", "assets/arch_yuanjianzhu/A1_03359-HDR.jpg", "assets/arch_yuanjianzhu/A1_03362-HDR.jpg"
            ]
        },
        {
            "id": "proj_arch_zhubei",
            "updatedAt": 1798512000000,
            "title": "建築外觀_竹北城市地標選集",
            "subtitle": "竹北 ｜ 當代住宅與企業總部",
            "category": "architecture",
            "categoryName": "建築外觀",
            "coverImg": "assets/arch_zhubei/A1_02644-HDR-編輯.jpg",
            "link": "arch_zhubei.html",
            "photos": [
                "assets/arch_zhubei/A1_02644-HDR-編輯.jpg", "assets/arch_zhubei/A1_03488-HDR.jpg", "assets/arch_zhubei/A1_02650-HDR.jpg", "assets/arch_zhubei/A1_02656-HDR.jpg", "assets/arch_zhubei/A1_03322-HDR-編輯.jpg", "assets/arch_zhubei/A1_02674-HDR-編輯.jpg", "assets/arch_zhubei/A1_02671-HDR-編輯.jpg", "assets/arch_zhubei/A1_00973.jpg", "assets/arch_zhubei/A1_01375.jpg", "assets/arch_zhubei/A1_02764-編輯.jpg", "assets/arch_zhubei/A1_02776-編輯.jpg", "assets/arch_zhubei/A1_01314.jpg", "assets/arch_zhubei/A1_01330.jpg", "assets/arch_zhubei/A1_01261.jpg", "assets/arch_zhubei/A1_01385.jpg", "assets/arch_zhubei/A1_01259.jpg", "assets/arch_zhubei/A1_02915-HDR-編輯.jpg", "assets/arch_zhubei/A1_03365-HDR.jpg", "assets/arch_zhubei/A1_02831-HDR-編輯-編輯.jpg", "assets/arch_zhubei/A1_02834-HDR-編輯.jpg", "assets/arch_zhubei/A1_03436-HDR.jpg"
            ]
        },
        {
            "id": "proj_laozhai_zhubei",
            "updatedAt": 1794409000000,
            "title": "老宅透天改建_竹北",
            "subtitle": "銓太空間設計",
            "category": "residential",
            "categoryName": "住宅室內",
            "coverImg": "assets/xintairoad/銓太空間-新泰路-社群-1.jpg",
            "link": "laozhai_zhubei.html",
            "photos": [
                "assets/xintairoad/銓太空間-新泰路-社群-1.jpg", "assets/xintairoad/銓太空間-新泰路-社群-2.jpg", "assets/xintairoad/銓太空間-新泰路-社群-3.jpg", "assets/xintairoad/銓太空間-新泰路-社群-4.jpg", "assets/xintairoad/銓太空間-新泰路-社群-5.jpg", "assets/xintairoad/銓太空間-新泰路-社群-6.jpg", "assets/xintairoad/銓太空間-新泰路-社群-7.jpg", "assets/xintairoad/銓太空間-新泰路-社群-8.jpg", "assets/xintairoad/銓太空間-新泰路-社群-9.jpg", "assets/xintairoad/銓太空間-新泰路-社群-10.jpg", "assets/xintairoad/銓太空間-新泰路-社群-11.jpg", "assets/xintairoad/銓太空間-新泰路-社群-12.jpg", "assets/xintairoad/銓太空間-新泰路-社群-13.jpg", "assets/xintairoad/銓太空間-新泰路-社群-14.jpg", "assets/xintairoad/銓太空間-新泰路-社群-15.jpg", "assets/xintairoad/銓太空間-新泰路-社群-16.jpg", "assets/xintairoad/銓太空間-新泰路-社群-17.jpg", "assets/xintairoad/銓太空間-新泰路-社群-18.jpg", "assets/xintairoad/A1_01729.jpg", "assets/xintairoad/A1_01732.jpg", "assets/xintairoad/A1_01738.jpg", "assets/xintairoad/A1_01865.jpg", "assets/xintairoad/A1_01886.jpg", "assets/xintairoad/A1_02087.jpg"
            ]
        },
        {
            "id": "proj_cafe_social",
            "updatedAt": 1725116400000,
            "title": "咖啡廳社群氛圍素材",
            "subtitle": "空間氛圍 ｜ 食物與餐點",
            "category": "cafe",
            "categoryName": "社群素材",
            "coverImg": "assets/cafe_social/space_09.jpg",
            "link": "cafe_social.html",
            "subcategories": ["空間氛圍", "食物"],
            "photoTags": cafePhotoTags,
            "photos": [...space_photos, ...food_photos]
        },
        {
            "id": "proj_keelung",
            "updatedAt": 1798509700000,
            "title": "兩房公寓溫馨宅_基隆",
            "subtitle": "軟裝設計",
            "category": "residential",
            "categoryName": "住宅室內",
            "coverImg": "assets/keelung/基隆櫻桃家小圖-7.jpg",
            "link": "keelung.html",
            "photos": [
                "assets/keelung/基隆櫻桃家小圖-1.jpg", "assets/keelung/基隆櫻桃家小圖-2.jpg", "assets/keelung/基隆櫻桃家小圖-3.jpg", "assets/keelung/基隆櫻桃家小圖-4.jpg", "assets/keelung/基隆櫻桃家小圖-5.jpg", "assets/keelung/基隆櫻桃家小圖-6.jpg", "assets/keelung/基隆櫻桃家小圖-7.jpg", "assets/keelung/基隆櫻桃家小圖-8.jpg", "assets/keelung/基隆櫻桃家小圖-9.jpg", "assets/keelung/基隆櫻桃家小圖-10.jpg", "assets/keelung/基隆櫻桃家小圖-11.jpg", "assets/keelung/基隆櫻桃家小圖-12.jpg", "assets/keelung/基隆櫻桃家小圖-13.jpg", "assets/keelung/基隆櫻桃家小圖-14.jpg", "assets/keelung/基隆櫻桃家小圖-15.jpg", "assets/keelung/基隆櫻桃家小圖-16.jpg", "assets/keelung/基隆櫻桃家小圖-17.jpg", "assets/keelung/基隆櫻桃家小圖-18.jpg", "assets/keelung/基隆櫻桃家小圖-19.jpg", "assets/keelung/基隆櫻桃家小圖-20.jpg"
            ]
        },
        {
            "id": "proj_roman_holiday",
            "updatedAt": 1798509700000,
            "title": "精緻小宅_羅馬假期內湖",
            "subtitle": "鼎禾設計",
            "category": "residential",
            "categoryName": "住宅室內",
            "coverImg": "assets/roman_holiday/DSC02068-HDR.jpg",
            "link": "roman_holiday.html",
            "photos": [
                "assets/roman_holiday/DSC02068-HDR.jpg", "assets/roman_holiday/DSC02077-HDR.jpg", "assets/roman_holiday/DSC02093-HDR.jpg", "assets/roman_holiday/DSC02096-HDR.jpg", "assets/roman_holiday/DSC02108-HDR.jpg", "assets/roman_holiday/DSC02111-HDR.jpg", "assets/roman_holiday/DSC02131-HDR.jpg", "assets/roman_holiday/DSC02137.jpg", "assets/roman_holiday/DSC02143.jpg", "assets/roman_holiday/DSC02153-HDR.jpg", "assets/roman_holiday/DSC02156-HDR.jpg", "assets/roman_holiday/DSC02162-HDR.jpg", "assets/roman_holiday/DSC02222-HDR.jpg", "assets/roman_holiday/DSC02225-HDR.jpg"
            ]
        },
        {
            "id": "proj_pan_pan",
            "updatedAt": 1798509700000,
            "title": "透天建案_盼盼湖口",
            "subtitle": "湖口 ｜ 立得建設",
            "category": "architecture",
            "categoryName": "建築透天",
            "coverImg": "assets/pan_pan/立得建設-盼盼-18.jpg",
            "link": "pan_pan.html",
            "photos": [
                "assets/pan_pan/立得建設-盼盼-1.jpg", "assets/pan_pan/立得建設-盼盼-2.jpg", "assets/pan_pan/立得建設-盼盼-3.jpg", "assets/pan_pan/立得建設-盼盼-4.jpg", "assets/pan_pan/立得建設-盼盼-5.jpg", "assets/pan_pan/立得建設-盼盼-6.jpg", "assets/pan_pan/立得建設-盼盼-7.jpg", "assets/pan_pan/立得建設-盼盼-8.jpg", "assets/pan_pan/立得建設-盼盼-9.jpg", "assets/pan_pan/立得建設-盼盼-10.jpg", "assets/pan_pan/立得建設-盼盼-11.jpg", "assets/pan_pan/立得建設-盼盼-12.jpg", "assets/pan_pan/立得建設-盼盼-13.jpg", "assets/pan_pan/立得建設-盼盼-14.jpg", "assets/pan_pan/立得建設-盼盼-15.jpg", "assets/pan_pan/立得建設-盼盼-16.jpg", "assets/pan_pan/立得建設-盼盼-17.jpg", "assets/pan_pan/立得建設-盼盼-18.jpg", "assets/pan_pan/立得建設-盼盼-19.jpg", "assets/pan_pan/立得建設-盼盼-20.jpg"
            ]
        },
        {
            "id": "proj_fifi",
            "updatedAt": 1798509700000,
            "title": "軟裝設計_台中",
            "subtitle": "FIFI DECO",
            "category": "residential",
            "categoryName": "軟裝陳設",
            "coverImg": "assets/fifi/DSC02946.jpg",
            "link": "fifi.html",
            "photos": [
                "assets/fifi/DSC02946.jpg", "assets/fifi/DSC02951.jpg", "assets/fifi/DSC02954.jpg", "assets/fifi/DSC02962.jpg", "assets/fifi/DSC03017.jpg"
            ]
        },
        {
            "id": "proj_luoyushan",
            "updatedAt": 1798509700000,
            "title": "豪宅_落餘山竹北",
            "subtitle": "竹北",
            "category": "residential",
            "categoryName": "住宅豪宅",
            "coverImg": "assets/luoyushan/A1_06285-編輯.jpg",
            "link": "luoyushan.html",
            "photos": [
                "assets/luoyushan/A1_06285-編輯.jpg", "assets/luoyushan/A1_06294-HDR.jpg", "assets/luoyushan/A1_06298-編輯.jpg", "assets/luoyushan/A1_06301-編輯.jpg", "assets/luoyushan/A1_06304-編輯.jpg", "assets/luoyushan/A1_06337-HDR.jpg"
            ]
        },
        {
            "id": "proj_underpass",
            "updatedAt": 1798509700000,
            "title": "中正東路地下道",
            "subtitle": "竹北 ｜ 公共工程紀錄",
            "category": "architecture",
            "categoryName": "公共建築",
            "coverImg": "assets/underpass/A1_06184.jpg",
            "link": "underpass.html",
            "photos": [
                "assets/underpass/A1_06169.jpg", "assets/underpass/A1_06170.jpg", "assets/underpass/A1_06172.jpg", "assets/underpass/A1_06184.jpg", "assets/underpass/A1_06190.jpg", "assets/underpass/A1_06196.jpg", "assets/underpass/A1_06202.jpg", "assets/underpass/A1_06208.jpg", "assets/underpass/A1_06226.jpg", "assets/underpass/A1_06232.jpg", "assets/underpass/A1_06244.jpg", "assets/underpass/A1_06268.jpg"
            ]
        },
        {
            "id": "proj_xinwu",
            "updatedAt": 1798509700000,
            "title": "現場展覽_桃園新屋",
            "subtitle": "展覽空間",
            "category": "commercial",
            "categoryName": "商業展覽",
            "coverImg": "assets/xinwu/A1_07932.jpg",
            "link": "xinwu.html",
            "photos": [
                "assets/xinwu/A1_07932.jpg", "assets/xinwu/A1_07935.jpg", "assets/xinwu/A1_07941.jpg", "assets/xinwu/A1_07947.jpg", "assets/xinwu/A1_07979-編輯.jpg", "assets/xinwu/A1_07985-HDR.jpg", "assets/xinwu/A1_07989-HDR.jpg", "assets/xinwu/A1_08000-HDR.jpg", "assets/xinwu/A1_08019-HDR.jpg"
            ]
        },
        {
            "id": "proj_kualalumpur",
            "updatedAt": 1798509700000,
            "title": "建築巡禮_吉隆坡",
            "subtitle": "馬來西亞",
            "category": "architecture",
            "categoryName": "建築巡禮",
            "coverImg": "assets/kualalumpur/DSC06629.jpg",
            "link": "kualalumpur.html",
            "photos": [
                "assets/kualalumpur/DSC00261.jpg", "assets/kualalumpur/DSC00263.jpg", "assets/kualalumpur/DSC00283.jpg", "assets/kualalumpur/DSC00320-HDR.jpg", "assets/kualalumpur/DSC06629.jpg", "assets/kualalumpur/DSC06735.jpg", "assets/kualalumpur/DSC07180.jpg", "assets/kualalumpur/DSC08288.jpg", "assets/kualalumpur/DSC08314.jpg", "assets/kualalumpur/DSC08372.jpg", "assets/kualalumpur/DSC08387.jpg", "assets/kualalumpur/DSC09790.jpg", "assets/kualalumpur/DSC09825.jpg", "assets/kualalumpur/DSC09845.jpg", "assets/kualalumpur/DSC09858.jpg", "assets/kualalumpur/DSC09859.jpg"
            ]
        }
    ],

    zhubeiPhotos: [
        "assets/zhubei_series/慕診所隔壁黑透天.png",
        "assets/zhubei_series/竹筍公園4.png",
        "assets/zhubei_series/竹筍公園3.png",
        "assets/zhubei_series/竹筍公園2.png",
        "assets/zhubei_series/竹筍公園1.png",
        "assets/zhubei_series/文義街獨棟宅.png",
        "assets/zhubei_series/阿本家門口.png",
        "assets/zhubei_series/阿本家正面.png",
        "assets/zhubei_series/小葉欖仁的家.png",
        "assets/zhubei_series/慕診所.png",
        "assets/zhubei_series/義隆電子總部.png",
        "assets/zhubei_series/阿本家招牌.png",
        "assets/zhubei_series/mitsu招牌.png",
        "assets/zhubei_series/mitsu店面.png",
        "assets/zhubei_series/昌益馥御.png",
        "assets/zhubei_series/原見築細部7.png",
        "assets/zhubei_series/原見築細部6.png",
        "assets/zhubei_series/原見築細部5.png",
        "assets/zhubei_series/原見築細部4.png",
        "assets/zhubei_series/原見築對面步道.png",
        "assets/zhubei_series/原見築細部3.png",
        "assets/zhubei_series/原見築細部2.png",
        "assets/zhubei_series/原見築細部1.png",
        "assets/zhubei_series/合石如沐.png",
        "assets/zhubei_series/創空間.png",
        "assets/zhubei_series/坤山華爾道夫.png",
        "assets/zhubei_series/鎮暘松下新宿社區.png",
        "assets/zhubei_series/九慕壽司.png",
        "assets/zhubei_series/anjali蔬食.png",
        "assets/zhubei_series/anjaliyoga.png",
        "assets/zhubei_series/紅色歐風宅1.png",
        "assets/zhubei_series/艾佳食品.png",
        "assets/zhubei_series/紅色歐風宅2.png",
        "assets/zhubei_series/未來里逍遙遊.png",
        "assets/zhubei_series/未來里逍遙遊特寫3.png",
        "assets/zhubei_series/未來里逍遙遊特寫2.png",
        "assets/zhubei_series/未來里逍遙遊特寫1.png",
        "assets/zhubei_series/醫美診所大樓.png",
        "assets/zhubei_series/原見築.png",
        "assets/zhubei_series/雲端雲川側面.png",
        "assets/zhubei_series/雲端雲川正面.png",
        "assets/zhubei_series/昌益馥璽橫式.png",
        "assets/zhubei_series/竹科主人植栽.png",
        "assets/zhubei_series/黃色透天3.png",
        "assets/zhubei_series/滯在咖啡所大樓.png",
        "assets/zhubei_series/滯在咖啡所特寫.png",
        "assets/zhubei_series/昌益馥璽直式.png",
        "assets/zhubei_series/蘭英六家招牌.png",
        "assets/zhubei_series/竹科主人外觀.png",
        "assets/zhubei_series/黃色透天2.png",
        "assets/zhubei_series/黃色透天1.png",
        "assets/zhubei_series/毛豆寶寶2.png",
        "assets/zhubei_series/毛豆寶寶.png",
        "assets/zhubei_series/兒六公園.png",
        "assets/zhubei_series/自強南路星巴克.png",
        "assets/zhubei_series/育新人本游泳學校.png",
        "assets/zhubei_series/育心人本游泳學校欒樹.png",
        "assets/zhubei_series/川睦千代田.png",
        "assets/zhubei_series/富宇御踞.png",
        "assets/zhubei_series/時代花園特寫.png",
        "assets/zhubei_series/泉燒肉.png",
        "assets/zhubei_series/隘口獨棟.png",
        "assets/zhubei_series/緯創.png",
        "assets/zhubei_series/青靚9.png",
        "assets/zhubei_series/青靚8.png",
        "assets/zhubei_series/青靚7.png",
        "assets/zhubei_series/若一設計角落2.png",
        "assets/zhubei_series/萊爾富欒樹2.png",
        "assets/zhubei_series/若一設計大樓2.png",
        "assets/zhubei_series/青靚6.png",
        "assets/zhubei_series/青靚5.png",
        "assets/zhubei_series/青靚4.png",
        "assets/zhubei_series/若一設計大樓.png",
        "assets/zhubei_series/萊爾富欒樹.png",
        "assets/zhubei_series/鳶屋書店5.png",
        "assets/zhubei_series/鳶屋書店4.png",
        "assets/zhubei_series/鳶屋書店3.png",
        "assets/zhubei_series/鳶屋書店2.png",
        "assets/zhubei_series/忻心聯合治療所.png",
        "assets/zhubei_series/極炙燒2.png",
        "assets/zhubei_series/極炙燒1.png",
        "assets/zhubei_series/露琺意LuVaii竹北旗艦店.png",
        "assets/zhubei_series/鳶屋書店.png",
        "assets/zhubei_series/蔚藍海.png",
        "assets/zhubei_series/月光琉璃3.png",
        "assets/zhubei_series/月光琉璃2.png",
        "assets/zhubei_series/月光琉璃1.png",
        "assets/zhubei_series/brickbox健身房.png",
        "assets/zhubei_series/嶼目妍顏室.png",
        "assets/zhubei_series/青靚3.png",
        "assets/zhubei_series/青靚2.png",
        "assets/zhubei_series/青靚1.png",
        "assets/zhubei_series/北堂軒美術館.png",
        "assets/zhubei_series/竹風真好.png",
        "assets/zhubei_series/松樹民宅.png",
        "assets/zhubei_series/普林司肯咖啡.png",
        "assets/zhubei_series/隘口新房子2.png",
        "assets/zhubei_series/出口咖啡4.png",
        "assets/zhubei_series/出口咖啡3.png",
        "assets/zhubei_series/隘口新房子1.png",
        "assets/zhubei_series/隘口新房子3.png",
        "assets/zhubei_series/出口咖啡2.png",
        "assets/zhubei_series/出口咖啡1.png",
        "assets/zhubei_series/德鑫當代.png",
        "assets/zhubei_series/竹北清潔車.png",
        "assets/zhubei_series/空間攝影貼文.png",
        "assets/zhubei_series/時代花園大廈.png",
        "assets/zhubei_series/時代花園側.png",
        "assets/zhubei_series/巢二居理髮.png",
        "assets/zhubei_series/RD理髮.png",
        "assets/zhubei_series/田厝街華廈.png",
        "assets/zhubei_series/椰林掬.png",
        "assets/zhubei_series/光明六路夕陽黑白.png",
        "assets/zhubei_series/馥邸直.png",
        "assets/zhubei_series/馥邸橫.png",
        "assets/zhubei_series/sejr3.png",
        "assets/zhubei_series/sejr2.png",
        "assets/zhubei_series/sejr1.png",
        "assets/zhubei_series/縣福公園2.png",
        "assets/zhubei_series/縣福公園1.png",
        "assets/zhubei_series/白色花崗岩公寓.png",
        "assets/zhubei_series/橋恩咖啡.png",
        "assets/zhubei_series/keu日本抹茶.jpg",
        "assets/zhubei_series/蘭英麵食館六家店.png",
        "assets/zhubei_series/茶棧.png",
        "assets/zhubei_series/若一設計.png",
        "assets/zhubei_series/若一設計角落.png",
        "assets/zhubei_series/卷卷烘焙.png",
        "assets/zhubei_series/民宅樹影.png",
        "assets/zhubei_series/光鮮綠蔬.png",
        "assets/zhubei_series/composecoffe.png",
        "assets/zhubei_series/藍佐牛排.png",
        "assets/zhubei_series/坤山君峰.png",
        "assets/zhubei_series/星球公園.png",
        "assets/zhubei_series/隱焱匠.png",
        "assets/zhubei_series/瓦法.png",
        "assets/zhubei_series/瓦法局部.png",
        "assets/zhubei_series/平室.png",
        "assets/zhubei_series/328.png",
        "assets/zhubei_series/客肉2.png",
        "assets/zhubei_series/客肉.png"
],

    cafePackagePhotos: [
        "assets/zhubei_series/composecoffe.png",
        "assets/zhubei_series/keu日本抹茶.jpg",
        "assets/zhubei_series/橋恩咖啡.png",
        "assets/zhubei_series/卷卷烘焙.png",
        "assets/zhubei_series/瓦法.png",
        "assets/zhubei_series/瓦法局部.png",
        "assets/zhubei_series/藍佐牛排.png",
        "assets/zhubei_series/隱焱匠.png",
        "assets/cafe_social/space_09.jpg",
        "assets/cafe_social/space_02.jpg",
        "assets/cafe_social/food_01.jpg",
        "assets/cafe_social/food_04.jpg"
    ]
};

/**
 * 智能比對與無損合併引擎 (Pre-Sync Smart Diff & Merge Engine)
 */
window.GHSpatialDataEngine = {
    STORAGE_KEY: "ghspatial_site_data_v1",

    getActiveData: function() {
        const defaultData = window.GHSpatialDataDefault;
        const cachedRaw = localStorage.getItem(this.STORAGE_KEY);
        if (!cachedRaw) {
            return defaultData;
        }
        try {
            const cachedData = JSON.parse(cachedRaw);
            return this.merge(defaultData, cachedData);
        } catch (e) {
            console.error("Failed to parse cached site data:", e);
            return defaultData;
        }
    },

    saveActiveData: function(data) {
        data.lastUpdated = Date.now();
        try {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
        } catch (e) {
            console.error("Failed to save site data:", e);
            alert("儲存失敗：瀏覽器儲存空間已滿（" + e.name + "）。\n請減少一次上傳的照片數量，或先刪除不需要的作品後再試。");
            return false;
        }
        return data;
    },

    merge: function(baseData, incomingData) {
        if (!incomingData) return baseData;
        
        const merged = {
            version: incomingData.version || baseData.version,
            lastUpdated: Math.max(baseData.lastUpdated || 0, incomingData.lastUpdated || 0),
            adminPassword: incomingData.adminPassword || baseData.adminPassword,
            pageContent: {},
            projects: [],
            zhubeiPhotos: Array.from(new Set([...(baseData.zhubeiPhotos || []), ...(incomingData.zhubeiPhotos || [])])),
            cafePackagePhotos: incomingData.cafePackagePhotos || baseData.cafePackagePhotos || []
        };

        const baseContent = baseData.pageContent || {};
        const inContent = incomingData.pageContent || {};
        const pages = Array.from(new Set([...Object.keys(baseContent), ...Object.keys(inContent)]));

        pages.forEach(pageKey => {
            const basePage = baseContent[pageKey] || {};
            const inPage = inContent[pageKey] || {};
            if ((inPage.updatedAt || 0) >= (basePage.updatedAt || 0)) {
                merged.pageContent[pageKey] = { ...basePage, ...inPage };
            } else {
                merged.pageContent[pageKey] = { ...inPage, ...basePage };
            }
        });

        const baseProjects = baseData.projects || [];
        const inProjects = incomingData.projects || [];
        const projectMap = new Map();

        baseProjects.forEach(p => {
            projectMap.set(p.id, { ...p });
        });

        inProjects.forEach(inP => {
            if (!projectMap.has(inP.id)) {
                projectMap.set(inP.id, { ...inP });
            } else {
                const baseP = projectMap.get(inP.id);
                if ((inP.updatedAt || 0) >= (baseP.updatedAt || 0)) {
                    projectMap.set(inP.id, { ...baseP, ...inP });
                } else {
                    projectMap.set(inP.id, { ...inP, ...baseP });
                }
            }
        });

        merged.projects = Array.from(projectMap.values());

        // Merge zhubeiSeries
        const baseSeries = baseData.zhubeiSeries || [];
        const inSeries = incomingData.zhubeiSeries || [];
        const seriesMap = new Map();

        baseSeries.forEach(s => seriesMap.set(s.id, { ...s }));
        inSeries.forEach(inS => {
            if (!seriesMap.has(inS.id)) {
                seriesMap.set(inS.id, { ...inS });
            } else {
                const baseS = seriesMap.get(inS.id);
                if ((inS.updatedAt || 0) >= (baseS.updatedAt || 0)) {
                    seriesMap.set(inS.id, { ...baseS, ...inS });
                } else {
                    seriesMap.set(inS.id, { ...inS, ...baseS });
                }
            }
        });
        merged.zhubeiSeries = Array.from(seriesMap.values());

        return merged;
    },

    exportScriptContent: function(data) {
        return "window.GHSpatialDataDefault = " + JSON.stringify(data, null, 4) + ";\n";
    }
};
