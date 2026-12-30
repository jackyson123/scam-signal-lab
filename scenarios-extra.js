const additionalScenarios = [
  {
    id: "police-impersonation", number: "06", category: "冒充執法人員", title: "「協助調查」要你保密", summary: "假冒調查人員指你涉案，要求交出資金。", icon: "support",
    clues: ["對方突然指你涉案、要配合調查，並以拘捕或法律後果施壓。", "要求保密、轉移資金或交出銀行資料，並非核實身分的方法。", "來電顯示、制服照片、案件編號或視像背景均可能被冒用。"],
    verify: ["唔按來電者提供嘅號碼回撥，亦唔轉帳到所謂「調查／安全戶口」。", "掛線後自行由香港警方官方網站查找聯絡渠道，獨立核實案件。", "保留通話、訊息和付款紀錄；如已轉帳，立即聯絡銀行及警方官方渠道。"],
    sources: [{ title: "香港警務處：冒認官員騙案防騙指南", url: "https://www.police.gov.hk/offbeat120/scam/03_hk-fake-official-scam-guide.html" }, { title: "守網者：防騙視伏器 Scameter", url: "https://cyberdefender.hk/scameter/" }],
    nodes: {
      start: { step: 1, channel: "模擬來電", sender: "自稱調查人員", senderNote: "來電身分未核實", time: "通話中", mock: "call", callName: "案件調查組", callSource: "陌生來電・虛構示範", message: "你名下帳戶涉及案件。要證明清白，立即將存款轉到指定戶口；調查期間唔可以同任何人講。", annotation: "涉案威嚇、保密要求和轉移資金同時出現，應立即停下。", prompt: "你會點樣做？", choices: [
        { label: "照指示轉帳，先證明自己清白", tone: "risk", tag: "有風險", title: "唔好轉帳畀來電者指定嘅戶口", feedback: "執法人員身分不能靠來電者自稱確認；將錢轉到私人或所謂安全戶口，可能令你失去資金。", impact: "先停止通話和任何轉帳，透過自己搵到嘅官方渠道核實。", next: "police-proof" },
        { label: "掛線，自己搵警方官方渠道查證", tone: "safe", tag: "安全做法", title: "離開來電者控制嘅對話", feedback: "啱。自行查找官方聯絡方法，不用對方提供嘅號碼、連結或案件資料回覆。", impact: "未有轉移資金或交出帳戶資料。", next: null },
        { label: "要求對方傳證件相和案件編號", tone: "caution", tag: "仍要查證", title: "相片和編號都可被冒用", feedback: "要求更多資料並不能獨立驗證來電者身分。", impact: "對方傳來一張證件圖片，繼續要求你按指示操作。", next: "police-proof" }
      ] },
      "police-proof": { step: 2, channel: "模擬訊息", sender: "自稱調查人員", senderNote: "仍未經獨立核實", time: "即時", message: "已發出「保密通知」。請開視像展示銀行 App，然後將全部餘額轉去指定戶口；完成後會退回。", annotation: "視像通話、文件圖像或退款承諾，都不會令轉帳指示可信。", prompt: "下一步點處理？", choices: [
        { label: "展示銀行 App，再轉帳配合調查", tone: "risk", tag: "有風險", title: "停止分享畫面和轉帳", feedback: "分享畫面可能暴露帳戶資料；轉帳去陌生戶口亦不能當作警方核實程序。", impact: "掛線、保留紀錄，並自行聯絡警方及銀行官方渠道。", next: null },
        { label: "停止對話，獨立聯絡警方核實", tone: "safe", tag: "安全做法", title: "先核實，再決定", feedback: "啱。不要使用對方傳來的聯絡方法；透過香港警方官方渠道查詢。", impact: "未有按陌生來電指示移動資金。", next: null }
      ] }
    }
  },
  {
    id: "fake-investment", number: "07", category: "假投資平台", title: "群組入面嘅「穩賺貼士」", summary: "高回報、假平台數字，提款時再收費。", icon: "bank",
    clues: ["群組名人、導師或其他成員的獲利截圖，不能證明平台受規管或交易真實。", "保證高回報、催促限時入金，都是需要先核實的訊號。", "平台顯示盈利，不等於資金可實際提取。"],
    verify: ["投資前自行查閱證監會持牌人及投資產品資料，核實平台是否獲准。", "不要使用群組或推廣者提供的入金戶口；確認收款人與持牌機構資料一致。", "遇到提款前再收稅、保證金或解凍費，停止付款並保留證據。"],
    sources: [{ title: "證監會：股票買賣平台騙案警示", url: "https://www.sfc.hk/TC/Warning---Stock-trading-platform-scams" }, { title: "香港警務處：假投資網站的特徵", url: "https://www.police.gov.hk/offbeat120/scam/characteristics-of-fake-investment-sites.html" }],
    nodes: {
      start: { step: 1, channel: "即時通訊群組", sender: "投資導師", senderNote: "陌生群組・身分未核實", time: "今日", message: "內部股票名額今晚截止，承諾每月回報 18%。先轉 HK$20,000 入指定戶口，App 即時顯示盈利。", link: "投資平台示意：market-profit.example", annotation: "保證回報、限時入金及不明收款人同時出現。", prompt: "你會點樣處理？", choices: [
        { label: "先入小額試試，見到盈利再加碼", tone: "risk", tag: "有風險", title: "小額試用都可能係建立信任的一步", feedback: "平台畫面上的盈利可以由營運者控制，不能代替獨立監管及資金核實。", impact: "入金後，對方展示盈利，並鼓勵你再加大投資。", next: "investment-withdraw" },
        { label: "先查證平台及持牌資料，再決定", tone: "safe", tag: "安全做法", title: "先核實平台和收款資料", feedback: "啱。自行查閱證監會公開資料，唔依賴群組貼士或對方提供的截圖。", impact: "未有向未核實平台入金。", next: null },
        { label: "問群組其他人可否成功提款", tone: "caution", tag: "仍要查證", title: "群組回覆未必獨立", feedback: "群組成員可能互相配合或由同一方控制；應查官方公開資料。", impact: "管理員貼出提款成功截圖，邀請你追加資金。", next: "investment-withdraw" }
      ] },
      "investment-withdraw": { step: 2, channel: "模擬投資平台", sender: "平台客服", senderNote: "非真實投資網站", time: "稍後", mock: "browser", address: "market-profit.example/withdraw", message: "帳戶顯示獲利 HK$36,000。提款前請再付 HK$8,000「稅務驗證費」，付款後全數退回。", annotation: "提款前追加付款是另一個警號；畫面盈虧不能證明實際持有資產。", prompt: "你會點樣繼續？", choices: [
        { label: "再付費解鎖提款", tone: "risk", tag: "有風險", title: "唔好為取回未核實盈利再付款", feedback: "追加費用未必能換來提款，亦可能引來更多索款。", impact: "停止入金，保存群組、平台及付款資料，向銀行和警方官方渠道求助。", next: null },
        { label: "停止付款，查證並聯絡銀行", tone: "safe", tag: "安全做法", title: "保護餘下資金和證據", feedback: "啱。保留收款帳戶、對話及轉帳紀錄，並用官方渠道求助。", impact: "未有再付出額外解鎖費。", next: null }
      ] }
    }
  },
  {
    id: "romance-investment", number: "08", category: "網戀索錢／投資", title: "感情升溫，投資邀請跟住到", summary: "網上戀人帶你投資，之後以各種理由索款。", icon: "relative",
    clues: ["從未見面的網上對象迅速建立親密關係，之後引導你投資或轉帳。", "對方提供的投資連結、收益截圖或「專人代操」不能證明真實。", "要求保密、借錢或先付費才能提款，應立即停下核實。"],
    verify: ["將網上感情關係與金錢決定分開，不向未核實對象匯款或提供帳戶資料。", "自行查證平台及收款人；不要安裝對方推薦的投資程式或點擊登入連結。", "如已付款，保存對話和交易紀錄，盡快聯絡銀行及警方官方渠道。"],
    sources: [{ title: "香港警務處：網上情緣騙案是甚麼", url: "https://www.police.gov.hk/offbeat120/scam/61_what-is-online-romance-scam.html" }, { title: "守網者：網戀騙案", url: "https://cyberdefender.hk/romance_scam/" }],
    nodes: {
      start: { step: 1, channel: "社交平台訊息", sender: "網上認識的對象", senderNote: "尚未面對面核實", time: "深夜", message: "我哋咁有緣，我教你用呢個平台投資。呢排回報好穩定，我幫你睇住；先轉 HK$10,000 入去試試。", link: "投資平台示意：love-invest.example", annotation: "感情信任不等於投資平台已核實；不要讓關係催促金錢決定。", prompt: "你會點做？", choices: [
        { label: "相信對方，跟佢轉錢試投資", tone: "risk", tag: "有風險", title: "唔好把金錢交畀未核實的網上對象", feedback: "對方可以利用感情信任推動你投資；平台畫面或回報承諾都不能證明資金安全。", impact: "平台顯示少量盈利，對方隨即邀請你加碼。", next: "romance-fee" },
        { label: "婉拒金錢往來，自己核實平台資料", tone: "safe", tag: "安全做法", title: "感情和投資分開處理", feedback: "啱。不要按對方提供的連結入金；任何投資都應獨立查證監管及平台資料。", impact: "未有轉帳或交出金融資料。", next: null },
        { label: "先問朋友意見，再決定是否入金", tone: "caution", tag: "仍要查證", title: "第三方意見有幫助，但仍要核實平台", feedback: "唔好只靠朋友或對方截圖作決定；應查官方監管資料，亦唔好急住匯款。", impact: "對方話你唔信任佢，並稱提款只差最後一步。", next: "romance-fee" }
      ] },
      "romance-fee": { step: 2, channel: "模擬投資平台", sender: "平台客服", senderNote: "與網上對象推薦的平台有關", time: "稍後", message: "要提取獲利，請先付「身份解凍費」HK$6,000。對象留言：我可以先借你一半，另一半你自己想辦法。", annotation: "提款前付費、再借錢加碼，並未證明平台或收益真實。", prompt: "你會點樣處理？", choices: [
        { label: "借錢交費，盡快攞返本金", tone: "risk", tag: "有風險", title: "唔好借錢追討未核實的投資款", feedback: "再付款可能造成更大損失；借錢或加碼不會令提款有保證。", impact: "停止付款，保留對話和交易紀錄，聯絡銀行及警方求助。", next: null },
        { label: "拒絕再付款，獨立查證並求助", tone: "safe", tag: "安全做法", title: "先停止資金往來", feedback: "啱。另用官方渠道核實平台；若已轉款，盡快通知銀行並保存證據。", impact: "未有為提款再借錢或轉帳。", next: null }
      ] }
    }
  },
  {
    id: "marketplace-payment", number: "09", category: "二手交易假付款", title: "「已付款」連結其實係假頁", summary: "買家稱款項已到，要你登入連結收款。", icon: "parcel",
    clues: ["對方稱已付款，卻要求賣家點擊外部連結或輸入網銀資料收款。", "收款不應需要交出密碼、一次性驗證碼或先付「解凍費」。", "付款截圖、電郵通知或聊天紀錄不等於款項已入帳。"],
    verify: ["只在交易平台官方 App 或網站內查看訂單和款項狀態。", "自行登入銀行 App 核對實際入帳，不依賴買家截圖或訊息。", "不要為收款提供密碼、驗證碼或信用卡資料；遇疑似騙案向平台舉報。"],
    sources: [{ title: "香港警務處：網上購物防騙資訊", url: "https://www.police.gov.hk/ppp_tc/04_crime_matters/cpa/cpa_eshop.html" }, { title: "守網者：Carousell 騙案", url: "https://cyberdefender.hk/carousell-scam/" }],
    nodes: {
      start: { step: 1, channel: "二手交易平台訊息", sender: "買家", senderNote: "買家身分未核實", time: "剛剛", message: "我已付款，平台叫你按連結確認收款。輸入銀行帳戶同短訊驗證碼後，款項就會過來。", link: "收款確認示意：market-pay.example", annotation: "收款連結向賣家索取登入或驗證資料，應停止操作。", prompt: "你會點樣做？", choices: [
        { label: "按連結登入，輸入驗證碼收款", tone: "risk", tag: "有風險", title: "唔好輸入銀行登入資料或驗證碼", feedback: "驗證碼可能授權登入或付款；收款不需要你將碼交畀買家提供的頁面。", impact: "模擬頁面再要求你支付「認證費」先可收款。", next: "marketplace-fee" },
        { label: "自己開平台 App 和銀行 App 核對", tone: "safe", tag: "安全做法", title: "只相信自己核對到的入帳狀態", feedback: "啱。從官方 App 查看訂單，再由銀行 App 核實實際款項。", impact: "未有登入陌生頁面或交出驗證碼。", next: null },
        { label: "先收下買家的付款截圖再寄貨", tone: "caution", tag: "仍要查證", title: "付款截圖可以偽造", feedback: "截圖不能證明款項已到賬；寄貨前應以平台或銀行官方紀錄核實。", impact: "買家再傳來一封仿冒通知電郵，要求你登入收款。", next: "marketplace-fee" }
      ] },
      "marketplace-fee": { step: 2, channel: "模擬收款頁", sender: "收款服務頁面", senderNote: "非真實交易平台", time: "即時", mock: "browser", address: "market-pay.example/confirm", message: "帳戶尚未升級收款功能。先付 HK$380 驗證費，並輸入短訊驗證碼，即可即時收款。", annotation: "先付款或交碼才能收款，是進一步索取資金和資料的理由。", prompt: "你會點樣繼續？", choices: [
        { label: "付款並輸入驗證碼", tone: "risk", tag: "有風險", title: "停止付款和輸入資料", feedback: "不要用陌生連結處理平台交易，也不要把驗證碼輸入到對方提供的頁面。", impact: "關閉頁面，保存訊息並透過平台官方渠道舉報。", next: null },
        { label: "關閉頁面，回平台查訂單和款項", tone: "safe", tag: "安全做法", title: "由官方交易紀錄核實", feedback: "啱。對方聲稱付款，不等於平台或銀行已確認入帳。", impact: "未有為收款支付費用或交出驗證碼。", next: null }
      ] }
    }
  },
  {
    id: "rental-listing", number: "10", category: "租屋假盤", title: "未睇樓先交留位費？", summary: "低價租盤聲稱多人排隊，催你先轉訂金。", icon: "relative",
    clues: ["租金或條件吸引，對方聲稱身在外地或無法安排睇樓。", "以多人排隊、即將租出為由要求未看單位先轉留位費。", "身份、業權、代理資格或租約未核實前，不應急於付款。"],
    verify: ["安排實地看單位，核實出租人或代理身份和授權。", "如經地產代理，先自行核實代理及公司資料；仔細看清租約、收據及收款人。", "對方拒絕合理查核或催促轉帳時，停止交易並保存對話。"],
    sources: [{ title: "地產代理監管局 SMART：租樓防騙資訊", url: "https://smart.eaa.org.hk/column/hkej/312" }, { title: "地產代理監管局 SMART：租屋注意事項", url: "https://smart.eaa.org.hk/column/hkej/109" }],
    nodes: {
      start: { step: 1, channel: "租屋平台訊息", sender: "自稱業主", senderNote: "出租人身分未核實", time: "今日", message: "我喺外地，未能安排睇樓。租金比市價平，已有幾個人排隊。先轉 HK$8,000 留位，我寄鎖匙畀你。", annotation: "未能睇樓、急迫感和先轉訂金要一併查證。", prompt: "你會點樣處理？", choices: [
        { label: "先轉留位費，鎖定平租盤", tone: "risk", tag: "有風險", title: "未核實單位和出租人前唔好付款", feedback: "對方身份或出租權未確認；轉帳後未必能追回款項。", impact: "對方稱要再付按金和鎖匙郵費，才會寄出鎖匙。", next: "rental-pressure" },
        { label: "要求實地睇樓及核實出租資料", tone: "safe", tag: "安全做法", title: "先看樓、核實身份和租約", feedback: "啱。核實出租人或代理的身份和授權，並理解租約及收據安排後再決定。", impact: "未有向未核實收款人轉帳。", next: null },
        { label: "先索取身份證相片作為證明", tone: "caution", tag: "仍要查證", title: "證件圖片不足以證明對方有出租權", feedback: "圖片可能被冒用；應實地看樓並用獨立方法核實業主或代理資料。", impact: "對方傳來證件相片，再催你即時付款。", next: "rental-pressure" }
      ] },
      "rental-pressure": { step: 2, channel: "租屋平台訊息", sender: "自稱業主", senderNote: "仍未安排看樓", time: "即時", message: "另一位租客就嚟轉帳。你先付 HK$2,000，我就留盤；今日過後就唔保證。", annotation: "金額變細和限時催促，仍未回答單位及出租權是否真實。", prompt: "你會點做？", choices: [
        { label: "先轉細額，避免盤被人租走", tone: "risk", tag: "有風險", title: "細額留位費一樣未經核實", feedback: "付款金額變細，不會證明出租人或單位真實。", impact: "停止轉帳，保留資料，改用正式方式看樓和核實。", next: null },
        { label: "拒絕未看樓付款，先獨立核實", tone: "safe", tag: "安全做法", title: "查核未完成就唔付款", feedback: "啱。只在身份、單位和租約安排清楚後，按正式程序決定。", impact: "未有被限時訊息迫使轉帳。", next: null }
      ] }
    }
  },
  {
    id: "loan-fee", number: "11", category: "預收費貸款", title: "批貸前先交手續費？", summary: "聲稱包批貸款，要求先付保證金或解凍費。", icon: "bank",
    clues: ["聲稱不看還款能力也能包批貸款，或以急需資金吸引你。", "要求先轉手續費、保證金、稅項或解凍費，須停下核實。", "索取網銀密碼、驗證碼或預先付款，不能當作正式貸款程序。"],
    verify: ["自行查證貸款機構的法定名稱及官方聯絡資料。", "在簽署或付款前看清貸款條款、利率、費用和還款責任。", "不要按陌生訊息提供的帳戶付款；若已付款，聯絡銀行及警方官方渠道。"],
    sources: [{ title: "香港警務處防騙協調中心：預收費貸款騙案警示", url: "https://www.adcc.gov.hk/zh-hk/alerts-detail/alerts-1444920523728420865.html" }],
    nodes: {
      start: { step: 1, channel: "即時通訊訊息", sender: "貸款顧問", senderNote: "機構資料未核實", time: "今日", message: "信用有瑕疵都包批 HK$100,000，毋須入息證明。先付 HK$2,500 保證金，今日就可以放款。", annotation: "包批承諾和放款前先收費，需要先核實貸款機構及條款。", prompt: "你會點做？", choices: [
        { label: "先付保證金，等貸款到帳", tone: "risk", tag: "有風險", title: "唔好為未核實貸款先付款", feedback: "交了保證金不代表貸款會批出，對方可能再以稅項或解凍費索款。", impact: "對方稱款項已批，但要再付一次「銀行驗證費」。", next: "loan-extra" },
        { label: "查核機構和完整貸款條款", tone: "safe", tag: "安全做法", title: "先確認貸款人和成本", feedback: "啱。自行查找機構官方資料，仔細看條款，未核實前不付款、不交驗證碼。", impact: "未有轉帳或提供金融憑證。", next: null },
        { label: "問對方是否可以扣起首期再放款", tone: "caution", tag: "仍要查證", title: "改個收費方式不會核實對方身分", feedback: "需要先確認機構是否合法、條款是否清楚；不要只按顧問的承諾決定。", impact: "對方稱只差一筆費用就可即時放款。", next: "loan-extra" }
      ] },
      "loan-extra": { step: 2, channel: "貸款訊息", sender: "貸款顧問", senderNote: "追加付款要求", time: "稍後", message: "系統顯示款項被凍結，再付 HK$1,800 解凍，所有費用會連貸款一齊退返。", annotation: "以退款承諾解釋追加費用，仍未證明貸款已存在。", prompt: "你會點樣處理？", choices: [
        { label: "再付款解凍，否則之前的錢就沒了", tone: "risk", tag: "有風險", title: "唔好為追回已付費用繼續付款", feedback: "追加付款未必能取回之前的款項。", impact: "停止轉帳，保存對話和收款資料，聯絡銀行及警方。", next: null },
        { label: "停止付款，獨立聯絡機構和銀行", tone: "safe", tag: "安全做法", title: "先保護現有資金", feedback: "啱。用自己搵到的正式聯絡渠道核實，並盡快聯絡銀行。", impact: "未有再支付追加解凍費。", next: null }
      ] }
    }
  },
  {
    id: "fake-tax", number: "12", category: "假政府／稅務訊息", title: "「退稅」連結叫你輸入資料", summary: "假扮政府部門，以退稅、欠款或補資料催你。", icon: "support",
    clues: ["以退稅、逾期款項或服務停用製造急迫感。", "訊息連結要求輸入銀行資料、信用卡資料或一次性驗證碼。", "發送者名稱或政府標誌可被複製，不能單獨證明訊息真實。"],
    verify: ["不要按訊息連結；自行輸入稅務局官方網站或開已知的官方服務。", "查閱稅務局的電子服務安全資訊及正式通知方式。", "如已輸入付款或登入資料，立即聯絡銀行和相關政府部門官方渠道。"],
    sources: [{ title: "香港警務處防騙協調中心：假冒政府訊息警示", url: "https://www.adcc.gov.hk/zh-hk/alerts-detail/alerts-1924344730358448129.html" }, { title: "香港稅務局：電子服務保安資訊", url: "https://www.ird.gov.hk/eng/ese/sec.htm" }],
    nodes: {
      start: { step: 1, channel: "模擬短訊", sender: "稅務通知", senderNote: "發送者身分未核實", time: "剛剛", message: "你有 HK$4,280 退稅，今日內確認銀行資料即可入帳。逾期申請將失效。", link: "退稅申請示意：tax-refund.example", annotation: "退稅通知用陌生連結索取銀行資料，應自己到官方渠道查證。", prompt: "你會點樣處理？", choices: [
        { label: "撳連結填銀行資料領退稅", tone: "risk", tag: "有風險", title: "唔好透過短訊連結提交金融資料", feedback: "政府部門名稱和標誌可被冒用；陌生頁面索取銀行資料或驗證碼風險很高。", impact: "模擬頁面再要求輸入信用卡資料和短訊驗證碼。", next: "tax-page" },
        { label: "自己輸入稅務局官方網址查通知", tone: "safe", tag: "安全做法", title: "自行開官方服務核實", feedback: "啱。不要沿用訊息內的連結，改由已知官方網站查詢。", impact: "未有向可疑頁面提交個人或銀行資料。", next: null },
        { label: "回覆短訊，問退稅申請編號", tone: "caution", tag: "仍要查證", title: "由同一個發送者提供的答案未經核實", feedback: "應透過官方網站或已知聯絡渠道查詢，而不是繼續和未核實的發送者對話。", impact: "對方回覆一個編號並再催你按連結。", next: "tax-page" }
      ] },
      "tax-page": { step: 2, channel: "模擬政府服務頁", sender: "退稅驗證頁", senderNote: "非真實政府網站", time: "剛剛", mock: "browser", address: "tax-refund.example/claim", message: "請輸入網上銀行帳戶、密碼及一次性驗證碼，以確認退稅入帳。", annotation: "不要在陌生網頁輸入網銀密碼或一次性驗證碼。", prompt: "你會點樣繼續？", choices: [
        { label: "輸入資料，完成退稅身份驗證", tone: "risk", tag: "有風險", title: "關閉頁面，不要輸入資料", feedback: "驗證碼可能用來登入或批准交易，不是領取退稅的安全證明。", impact: "如已輸入資料，立即聯絡銀行及稅務局官方渠道。", next: null },
        { label: "關閉頁面，從官方網站查證", tone: "safe", tag: "安全做法", title: "回到自己找到的官方渠道", feedback: "啱。保留訊息作記錄，不再點擊或回覆可疑內容。", impact: "未有提交帳戶資料或驗證碼。", next: null }
      ] }
    }
  },
  {
    id: "remote-support", number: "13", category: "假客服遙距控制", title: "客服叫你裝遙距控制程式", summary: "假客服稱帳戶有問題，要你分享畫面或授權操作。", icon: "support",
    clues: ["陌生來電主動聲稱帳戶異常，再要求安裝遙距控制或共享畫面。", "要求登入銀行 App、展示驗證碼或交出控制權，可能暴露帳戶和交易。", "來電者懂得你的部分資料，也不足以證明其身分。"],
    verify: ["掛線，不按對方提供的連結，不安裝未核實的遠端控制軟件。", "自行打開服務官方 App，或用卡背及官方網站列出的聯絡渠道查詢。", "如已安裝或分享畫面，停止連線並聯絡銀行及裝置服務官方支援。"],
    sources: [{ title: "香港警務處：假客服騙案防範提示", url: "https://www.police.gov.hk/offbeat120/scam/05_hk-fake-customer-service-tips.html" }, { title: "香港金融管理局：Master of Disguise 教材（中文）", url: "https://www.hkma.gov.hk/media/eng/doc/key-functions/banking-stability/consumer-corner/Master_of_Disguise_Transcript_Chi.pdf" }],
    nodes: {
      start: { step: 1, channel: "模擬來電", sender: "自稱技術客服", senderNote: "陌生來電・未核實", time: "通話中", mock: "call", callName: "帳戶支援", callSource: "模擬通話・非真實來電", message: "你個帳戶有安全問題。我發個連結畀你，安裝支援程式，再分享畫面，我即刻幫你處理。", annotation: "遙距控制和畫面分享可能讓陌生人看到或操作你的裝置。", prompt: "你會點樣做？", choices: [
        { label: "安裝程式，讓客服代我檢查", tone: "risk", tag: "有風險", title: "唔好把裝置控制權交給陌生來電者", feedback: "遙距操作可能暴露登入狀態、個人資料或交易畫面。", impact: "對方要求你打開銀行 App，並說出收到的驗證碼。", next: "remote-code" },
        { label: "掛線，自己開官方 App 查帳戶", tone: "safe", tag: "安全做法", title: "停止陌生來電的操作指示", feedback: "啱。由自己已知的官方渠道查證，不安裝來電者提供的程式。", impact: "未有分享畫面或裝置控制權。", next: null },
        { label: "先要求客服說出我的部分個人資料", tone: "caution", tag: "仍要查證", title: "知道個人資料不等於客服身分可信", feedback: "資料可能外洩或可從公開來源取得，不能作為登入或遙距控制的授權。", impact: "對方答對部分資料，再催你安裝程式。", next: "remote-code" }
      ] },
      "remote-code": { step: 2, channel: "模擬客服畫面", sender: "自稱技術客服", senderNote: "要求你展示銀行 App", time: "即時", message: "請保持畫面分享，登入銀行 App，並把短訊驗證碼讀出，讓我取消異常操作。", annotation: "畫面分享時登入並交出驗證碼，可能讓對方完成未經授權的操作。", prompt: "你會點樣處理？", choices: [
        { label: "照做，讓客服替我取消交易", tone: "risk", tag: "有風險", title: "立即停止分享畫面和讀碼", feedback: "掛斷通話並停止遙距連線；不要再登入或讀出任何驗證碼。", impact: "如已安裝程式或輸入資料，立即聯絡銀行及裝置官方支援。", next: null },
        { label: "停止連線，改用官方渠道求助", tone: "safe", tag: "安全做法", title: "由你自己控制裝置和聯絡方式", feedback: "啱。退出分享或遙距程式，自己打開官方 App 或用已知官方電話查證。", impact: "未有讓陌生人操作銀行 App。", next: null }
      ] }
    }
  },
  {
    id: "ticket-resale", number: "14", category: "門票轉售騙案", title: "限時放票，先轉帳才給 QR Code", summary: "轉售者催你私下付款，門票真偽難核實。", icon: "parcel",
    clues: ["以售罄、限時或多人排隊催你私下付款。", "付款前只提供截圖或承諾稍後轉 QR Code，不能證明票券可用。", "轉售票可能重複、已使用、偽造或不符合主辦方規定。"],
    verify: ["優先使用主辦方或官方授權票務渠道購票。", "付款前查清票務轉讓規則、票券狀態及賣家身份；不按陌生連結登入。", "保留交易紀錄；若懷疑受騙，聯絡付款平台及警方官方渠道。"],
    sources: [{ title: "香港警務處：如何避免演唱會門票騙案", url: "https://www.police.gov.hk/offbeat120/scam/how-to-avoid-concert-ticket-scams.html" }, { title: "消費者委員會：門票轉售平台消費提示", url: "https://www.consumer.org.hk/tc/shopping-guide/tips/2021-tips-ticket-selling-platform" }],
    nodes: {
      start: { step: 1, channel: "社交平台私訊", sender: "自稱持票人", senderNote: "賣家和門票未核實", time: "剛剛", message: "有兩張熱門演唱會門票，原價轉讓。好多買家問，先轉 HK$1,600 我就即時發 QR Code，唔好錯過。", annotation: "私下先付款、限時催促，而票券尚未能核實。", prompt: "你會點做？", choices: [
        { label: "立即轉帳，收到 QR Code 再看", tone: "risk", tag: "有風險", title: "轉帳後未必收到有效門票", feedback: "付款截圖或 QR Code 圖像不能證明票券有效、未使用或可轉讓。", impact: "賣家傳來 QR Code 截圖，稱不接受退款；你無法核實票券狀態。", next: "ticket-code" },
        { label: "改用官方或授權票務渠道購買", tone: "safe", tag: "安全做法", title: "以官方票務規則為準", feedback: "啱。先查主辦方和票務平台的轉讓安排，避免私下匯款給未核實賣家。", impact: "未有向陌生帳戶付款。", next: null },
        { label: "要求看購票收據和賣家身份資料", tone: "caution", tag: "仍要查證", title: "收據圖片也可以被冒用", feedback: "圖片只是一項線索；仍須核實轉讓規則和票券有效狀態，不宜先付款。", impact: "賣家傳來收據截圖，再催你先付訂金。", next: "ticket-code" }
      ] },
      "ticket-code": { step: 2, channel: "模擬票券訊息", sender: "自稱持票人", senderNote: "票券狀態未核實", time: "即時", message: "這是 QR Code 預覽。要轉名請再付 HK$300 手續費，之後就可以入場。", annotation: "額外費用和 QR 圖片仍不能證明票券可入場或符合轉讓規則。", prompt: "你會點樣繼續？", choices: [
        { label: "再付手續費，完成轉名", tone: "risk", tag: "有風險", title: "唔好為未核實的門票追加付款", feedback: "賣家要求的轉名費未必存在；應由官方票務平台核實轉讓流程。", impact: "停止交易，保留訊息和付款紀錄，向平台及警方求助。", next: null },
        { label: "停止私下交易，查官方票務轉讓規則", tone: "safe", tag: "安全做法", title: "先確認票券是否可轉讓", feedback: "啱。不要把 QR Code 圖片當作有效門票證明。", impact: "未有為未知票券支付額外費用。", next: null }
      ] }
    }
  },
  {
    id: "fake-charity", number: "15", category: "假慈善募捐", title: "街上／網上籌款，收款人卻不清楚", summary: "借慈善名義募捐，要求轉入個人帳戶或掃碼付款。", icon: "relative",
    clues: ["募捐者使用慈善機構名稱或標誌，但無法清楚交代籌款目的和授權。", "要求把款項轉入個人戶口或掃描陌生付款碼。", "緊急故事或現場照片不能單獨證明活動由該機構舉辦。"],
    verify: ["自行到相關慈善機構的官方網站或公開聯絡渠道查詢該次活動。", "確認收款帳戶名稱、籌款目的及授權資料；不按陌生訊息內的付款連結操作。", "如遇疑似冒認慈善活動，保存資料並向警方或相關機構官方渠道反映。"],
    sources: [{ title: "香港警務處防騙協調中心：假慈善募捐警示", url: "https://www.adcc.gov.hk/zh-hk/alerts-detail/alerts-1993937720898551809.html" }, { title: "政府新聞處：提醒市民留意慈善籌款", url: "https://www.info.gov.hk/gia/general/202402/21/P2024022100234.htm" }],
    nodes: {
      start: { step: 1, channel: "模擬籌款訊息", sender: "自稱慈善義工", senderNote: "機構及活動未核實", time: "今日", message: "為受災家庭籌款，今晚截止。掃碼即捐 HK$500，款項直接入義工戶口，之後再補正式收據。", link: "捐款碼示意：charity-help.example", annotation: "個人收款、限時捐款和事後補收據都需要先核實。", prompt: "你會點做？", choices: [
        { label: "掃碼轉帳，先幫受災家庭", tone: "risk", tag: "有風險", title: "捐款前確認機構與收款人", feedback: "善意不等於活動真實；轉入個人戶口可能無法確認款項用途。", impact: "義工再說有配對捐款，請你追加金額並分享朋友資料。", next: "charity-followup" },
        { label: "自行聯絡慈善機構核實活動", tone: "safe", tag: "安全做法", title: "用機構官方渠道核實募捐", feedback: "啱。自己查找機構官方資料，確認籌款活動、收款方式和用途。", impact: "未有向陌生個人帳戶轉帳。", next: null },
        { label: "要求義工出示工作證和收據樣本", tone: "caution", tag: "仍要查證", title: "證件和收據樣本可被複製", feedback: "應再向機構官方渠道確認此人和該次活動是否獲授權。", impact: "對方傳來證件照片和收據樣本，再催你掃碼。", next: "charity-followup" }
      ] },
      "charity-followup": { step: 2, channel: "籌款訊息", sender: "自稱慈善義工", senderNote: "活動仍未核實", time: "即時", message: "另一個家庭急需幫助。轉多 HK$1,000 就有配對捐款，請把朋友電話也發來方便聯絡。", annotation: "追加款項和索取第三者資料，與核實慈善用途無關。", prompt: "你會點樣處理？", choices: [
        { label: "追加捐款，再提供朋友電話", tone: "risk", tag: "有風險", title: "停止付款和分享他人資料", feedback: "不要因催促擴大捐款或未經同意分享朋友資料。", impact: "保留訊息，向所冒認的機構核實並反映。", next: null },
        { label: "停止回覆，直接向機構官方查證", tone: "safe", tag: "安全做法", title: "獨立核實活動及收款方式", feedback: "啱。不要使用對方提供的付款碼或聯絡連結。", impact: "未有追加捐款或披露朋友資料。", next: null }
      ] }
    }
  },
  {
    id: "business-email", number: "16", category: "商業電郵匯款指示", title: "供應商電郵突然更改收款戶口", summary: "假冒主管或供應商，催你把款項轉到新戶口。", icon: "bank",
    clues: ["電郵要求更改供應商銀行資料或緊急轉帳。", "寄件地址可能只差一兩個字，或原有電郵帳戶已被盜用。", "只回覆同一封電郵核實，仍可能與冒充者對話。"],
    verify: ["不要直接回覆更改通知；使用公司原有供應商檔案中的已知電話核實。", "按公司既有程序要求第二人覆核新戶口資料及大額付款。", "已轉款時，立即聯絡銀行要求協助，並保存電郵標頭、附件和內部紀錄。"],
    sources: [{ title: "守網者：電郵騙案", url: "https://cyberdefender.hk/email_scam/" }, { title: "香港警務處：核實銀行帳戶資料提示（PDF）", url: "https://www.police.gov.hk/info/doc/bankdetails_c.pdf" }],
    nodes: {
      start: { step: 1, channel: "模擬工作電郵", sender: "供應商財務部", senderNote: "寄件地址及要求待核實", time: "今日 16:52", message: "公司銀行戶口正在審核，請將本月 HK$86,000 貨款改付到附件的新戶口。今日結帳前完成，免影響交貨。", annotation: "更改收款戶口和限時付款，應用原有已知聯絡方式獨立確認。", prompt: "你會點樣處理？", choices: [
        { label: "按新戶口資料立即匯款", tone: "risk", tag: "有風險", title: "先核實收款戶口再付款", feedback: "假冒電郵可能引導款項轉到騙徒控制的戶口。", impact: "匯款後，電郵寄件人要求你保密，並再發一張更改戶口表格。", next: "business-verify" },
        { label: "用供應商檔案內的舊電話回撥核實", tone: "safe", tag: "安全做法", title: "用既有聯絡資料交叉核實", feedback: "啱。不要使用更改通知內的新電話；按公司流程記錄並由第二人覆核。", impact: "未有按未核實電郵更改收款資料。", next: null },
        { label: "直接回覆電郵，請對方確認新戶口", tone: "caution", tag: "仍要查證", title: "同一電郵帳戶可能已被冒用", feedback: "回覆原電郵不能獨立確認寄件者；用之前已核實的電話或聯絡資料查證。", impact: "對方回覆「確認無誤」，並稱供應商電話暫停服務。", next: "business-verify" }
      ] },
      "business-verify": { step: 2, channel: "模擬工作電郵", sender: "主管／供應商", senderNote: "仍未獨立核實", time: "即時", message: "呢筆付款係機密收購項目。唔好打電話，今日先匯款；新收款戶口資料已附上。", annotation: "保密要求和禁止使用原有聯絡方法，進一步阻止你查證。", prompt: "你會點做？", choices: [
        { label: "按指示保密並匯款", tone: "risk", tag: "有風險", title: "未獨立核實前停止付款", feedback: "以權威或保密要求施壓，不能取代公司的雙人覆核和供應商資料核對。", impact: "暫停付款，通知公司財務／資訊安全負責人並聯絡銀行。", next: null },
        { label: "按既有流程回撥並要求第二人覆核", tone: "safe", tag: "安全做法", title: "雙重核實新收款資料", feedback: "啱。用先前存檔的聯絡方法獨立查證，依公司付款控制程序覆核。", impact: "未有按陌生電郵更改付款資料。", next: null }
      ] }
    }
  },
  {
    id: "safe-account", number: "17", category: "假銀行安全戶口", title: "銀行叫你轉錢去「安全戶口」？", summary: "假冒銀行職員稱帳戶受威脅，要求轉走存款。", icon: "bank",
    clues: ["來電者稱銀行帳戶有風險，要求你自行轉帳到指定「安全戶口」。", "要求保密、不要掛線或交出驗證碼，是重要警號。", "來電顯示和對方說得出帳戶資料都不足以核實身分。"],
    verify: ["唔好轉帳到來電者指定的戶口，也唔好透露密碼或一次性驗證碼。", "掛線後自行打開銀行官方 App，或使用銀行卡背面列出的聯絡資料。", "如已轉帳或提供資料，立即通知銀行官方渠道並保存通話與交易紀錄。"],
    sources: [{ title: "香港警務處：假冒銀行職員騙案防範提示", url: "https://www.police.gov.hk/offbeat120/scam/06_hk-fake-bank-staff-prevention.html" }, { title: "香港金融管理局：詐騙警示（2026年11月11日）", url: "https://www.hkma.gov.hk/chi/news-and-media/scam-alert/2026/11/20261111-3/" }],
    nodes: {
      start: { step: 1, channel: "模擬銀行來電", sender: "自稱銀行職員", senderNote: "來電者身分未核實", time: "通話中", mock: "call", callName: "銀行安全部", callSource: "陌生來電・虛構示範", message: "你個戶口有可疑登入。為保住存款，請即刻轉到我哋嘅安全戶口；唔好掛線，亦唔好通知其他人。", annotation: "銀行職員不應要求你將存款轉到來電者提供的安全戶口。", prompt: "你會點樣處理？", choices: [
        { label: "立即轉帳，先保住存款", tone: "risk", tag: "有風險", title: "唔好轉帳到所謂安全戶口", feedback: "轉帳後資金可能已離開你能控制的帳戶；來電者聲稱的保護安排未經核實。", impact: "對方稱轉帳未完成，要求你再讀出短訊驗證碼。", next: "safe-account-code" },
        { label: "掛線，自己從銀行 App 聯絡銀行", tone: "safe", tag: "安全做法", title: "由自己搵到的官方渠道確認", feedback: "啱。用銀行官方 App 或卡背聯絡資料查證，不使用來電者提供的號碼。", impact: "未有轉移資金或交出驗證碼。", next: null },
        { label: "要求對方告訴我帳戶餘額作證", tone: "caution", tag: "仍要查證", title: "掌握帳戶資料也不能證明來電身分", feedback: "部分資料可能外洩或被套取，不能作為轉帳理由。", impact: "對方答出部分資料，再聲稱必須立即轉帳。", next: "safe-account-code" }
      ] },
      "safe-account-code": { step: 2, channel: "模擬銀行來電", sender: "自稱銀行職員", senderNote: "仍未核實身分", time: "即時", mock: "call", callName: "銀行安全部", callSource: "模擬通話・非真實來電", message: "我哋已發出保安驗證碼。請讀出六位數字，先可以取消可疑轉帳。", annotation: "一次性驗證碼可能授權登入或交易；不要讀給任何來電者。", prompt: "你會點做？", choices: [
        { label: "讀出驗證碼，讓對方取消轉帳", tone: "risk", tag: "有風險", title: "唔好向任何人透露驗證碼", feedback: "驗證碼可能被用來完成登入或交易；銀行官方渠道也不應要求你把碼交給來電者。", impact: "掛線並立即由銀行官方 App 或卡背資料聯絡銀行。", next: null },
        { label: "掛線，不轉帳，自己聯絡銀行", tone: "safe", tag: "安全做法", title: "停止通話並自行查證", feedback: "啱。不要交碼或轉帳；如已交出資料，立即聯絡銀行保護帳戶。", impact: "未有把驗證碼交給陌生來電者。", next: null }
      ] }
    }
  }  ,
  {
    id: "deepfake-family", number: "18", category: "AI 深偽冒充家人", title: "視像入面係個仔，但把聲怪怪哋", summary: "AI 仿聲變臉冒充家人急需用錢，教你用家庭暗語同收線回撥拆穿。", icon: "relative",
    clues: ["聲音同樣貌都可以由 AI 仿造，短短幾秒公開影片已經夠素材；見到樣、聽到聲都唔等於係真人。", "對方用車禍、被捕、急用錢製造恐慌，催你即刻轉帳，唔畀你慢慢諗。", "視像畫面短、模糊、口型唔夾，或者對方避開正面同特定動作，都係警號。"],
    verify: ["收線，自己由通訊錄撥返家人平日用開嘅號碼，唔好回撥來電號碼。", "問預先約定嘅家庭暗語，或者只有家人知嘅問題；答唔出就當係假。", "有懷疑打防騙易熱線 18222；如已轉帳，立即聯絡銀行同警方。"],
    sources: [{ title: "守網者：防騙視伏器 Scameter", url: "https://cyberdefender.hk/scameter/" }, { title: "香港警務處防騙協調中心", url: "https://www.adcc.gov.hk/zh-hk/" }],
    nodes: {
      start: { step: 1, channel: "模擬視像來電", sender: "自稱係你個仔", senderNote: "來電號碼同家人一樣・身分未核實", time: "通話中", mock: "call", callName: "仔仔（視像）", callSource: "虛構示範・畫面可能由 AI 生成", message: "媽，我撞車呀，依家喺醫院，要即刻交按金先做手術，你快啲轉 HK$50,000 去呢個戶口，唔好同其他人講住！", annotation: "樣同聲都可能係 AI 仿造；越急、越要你保密，越要停低核實。", prompt: "你會點樣做？", choices: [
        { label: "即刻轉帳，救人要緊", tone: "risk", tag: "有風險", title: "唔好喺恐慌下轉帳", feedback: "AI 只需幾秒公開影片就仿到聲同樣；轉帳去陌生戶口，錢好難追回。", impact: "對方再要求你加碼，話手術費唔夠。", next: "deepfake-more" },
        { label: "收線，自己撥返個仔平日嘅號碼", tone: "safe", tag: "安全做法", title: "收線回撥，先核實真身", feedback: "啱。唔好回撥來電號碼（可以偽造），由通訊錄自己撥，或者問其他家人。", impact: "你聯絡到真人，佢平安無事，冇撞車。", next: null },
        { label: "問佢家庭暗語，或者叫佢做指定動作", tone: "caution", tag: "仍要查證", title: "暗語同動作可以幫手，但唔係百分百", feedback: "預先約定、只有家人知嘅暗語好有用；指定動作亦可能令深偽畫面露破綻。但最穩陣仍然係收線回撥。", impact: "對方支吾以對，話訊號差，催你快啲轉錢。", next: "deepfake-more" }
      ] },
      "deepfake-more": { step: 2, channel: "模擬視像來電", sender: "自稱係你個仔", senderNote: "仍未經獨立核實", time: "通話中", message: "唔好問咁多啦，醫生等緊！你轉咗先，我之後解釋畀你聽。記住唔好打畀其他人，會累死我㗎！", annotation: "阻止你向其他家人核實，係騙徒常用手法。", prompt: "下一步點處理？", choices: [
        { label: "照轉，唔好累到個仔", tone: "risk", tag: "有風險", title: "停止轉帳，先搵真人核實", feedback: "真正嘅家人唔會阻止你搵其他家人幫手；越催越要停。", impact: "收線，撥返家人平日號碼，有懷疑打 18222。", next: null },
        { label: "收線，聯絡其他家人同個仔本人", tone: "safe", tag: "安全做法", title: "用自己嘅渠道核實", feedback: "啱。停、查、問：停低唔轉帳，查真人，問其他家人。", impact: "未有轉帳，家人確認平安。", next: null }
      ] }
    }
  }  ,
  {
    id: "targeted-scam", number: "19", category: "精準詐騙", title: "佢講得出我身份證同住址，係咪真？", summary: "冒充機構職員講得出個人資料，教你記住：知你資料唔等於係真，要收線自己打官方電話核實。", icon: "support",
    clues: ["對方講得出姓名、身份證號碼同住址，可能係資料外洩後拼湊出嚟，唔等於佢係真職員。", "知你資料唔等於係真：HKCERT 提醒，唔好因為對方講得出個人資料就當佢係相熟或可信。", "催你即刻交驗證碼、銀行資料或轉帳，又唔畀你收線核實，係重要警號。"],
    verify: ["收線，唔好用來電者畀嘅號碼或連結；自己查機構官方網站／文件上嘅電話，再打返去核實。", "唔好透露密碼、一次性驗證碼、信用卡安全碼，亦唔好按指示轉帳。", "有疑問打防騙易熱線 18222；如已交資料或轉帳，立即聯絡銀行同警方。"],
    sources: [{ title: "香港警務處防騙協調中心（防騙易熱線 18222）", url: "https://www.adcc.gov.hk/zh-hk/" }, { title: "守網者：防騙視伏器 Scameter", url: "https://cyberdefender.hk/scameter/" }, { title: "香港網絡安全事故協調中心 HKCERT", url: "https://www.hkcert.org/" }],
    nodes: {
      start: { step: 1, channel: "模擬來電", sender: "自稱保險公司職員", senderNote: "來電者身分未核實・資料全屬虛構", time: "通話中", mock: "call", callName: "保險公司客戶服務", callSource: "陌生來電・虛構示範", message: "陳先生你好，我係保險公司職員。你身份證係 A123456(7)，住沙田虛構街 1 號 8 樓 A 室（全部虛構資料）。你份保單有異常，要即刻核實銀行戶口，先可以避免被凍結。", annotation: "講得出身份證同住址唔等於係真；資料可能外洩或拼湊得嚟。", prompt: "佢講得出咁多資料，你會點做？", choices: [
        { label: "佢知我資料，應該係真，照佢指示做", tone: "risk", tag: "有風險", title: "知你資料唔等於係真", feedback: "精準詐騙正係利用外洩個人資料令人放下戒心；講得出資料，唔代表來電者係機構職員。", impact: "對方跟住要求你讀出短訊驗證碼，話要完成核實。", next: "targeted-code" },
        { label: "收線，自己打返保險公司官方電話核實", tone: "safe", tag: "安全做法", title: "收線，自己搵官方渠道", feedback: "啱。唔好用對方畀嘅號碼；自己查保單文件或官方網站電話打返去問。有疑問打 18222。", impact: "官方回覆保單正常，冇打過呢個電話。", next: null },
        { label: "問佢再講多啲我嘅資料證明身分", tone: "caution", tag: "仍要查證", title: "講得多唔等於可信", feedback: "對方可能掌握更多外洩資料，答得出都唔證明身分；最穩陣係收線自行核實。", impact: "對方再講出你電話同保單編號（虛構），催你唔好收線。", next: "targeted-code" }
      ] },
      "targeted-code": { step: 2, channel: "模擬來電", sender: "自稱保險公司職員", senderNote: "仍未經獨立核實", time: "通話中", mock: "call", callName: "保險公司客戶服務", callSource: "模擬通話・非真實來電", message: "我連你電話同保單編號都知，點會係假？你而家讀出短訊驗證碼，或者撳我 send 畀你嘅連結登入核實，唔好收線，收線就會凍結保單。", annotation: "阻止你收線核實、索取驗證碼或叫你撳連結，都係警號。", prompt: "下一步點處理？", choices: [
        { label: "讀出驗證碼／撳連結登入", tone: "risk", tag: "有風險", title: "唔好交驗證碼，唔好撳來歷不明連結", feedback: "驗證碼可能授權登入或交易；假網站亦會套取密碼同銀行資料。", impact: "立即收線，自己打官方電話；如已交資料，聯絡銀行同打 18222。", next: null },
        { label: "收線，自己打官方電話，有疑問打 18222", tone: "safe", tag: "安全做法", title: "停、查、問", feedback: "啱。停低唔交資料，查官方渠道，問清楚先決定；知你資料唔等於係真。", impact: "未有交出驗證碼或登入假網站，保單經官方確認正常。", next: null }
      ] }
    }
  },
  {
    id: "columbarium-sales", number: "20", category: "骨灰龕／拜山用品推銷", title: "「今日唔落訂，個位就冇」", summary: "聲稱代辦福位、限時優惠，催你即刻畀訂金同身份證資料。", icon: "relative",
    clues: ["限時優惠、今日唔落訂就冇位，用催促令你冇時間同家人商量同查證。", "收款戶口同聲稱嘅機構名唔符，又冇正式合約同收據，唔好急住轉帳。", "要求即場交身份證、銀行資料，或者叫你保密唔好同家人講，都要停一停。", "唔係所有推銷都係詐騙；重點係核實機構身份、牌照同條款，唔好靠口頭保證。"],
    verify: ["停一停，先同家人商量；唔好即場轉帳，唔好交身份證或銀行資料。", "自行查官方渠道核實：私營骨灰安置所可查食環署私營骨灰安置所登記冊，核對名稱、地址、持牌人同出售限制；唔好用推銷員畀嘅電話或連結。", "要求書面合約同正式收據，睇清賣方、收款人、總費用、退款同安放權條款先決定；條款唔清可先諮詢家人或法律意見。", "如已付款或懷疑受騙，保留訊息、合約同轉帳紀錄，盡快聯絡銀行同透過警方官方渠道求助。"],
    sources: [{ title: "食環署：私營骨灰安置所消費者資訊", url: "https://www.fehd.gov.hk/rpc/tc/info_consumer/index.html" }, { title: "食環署：私營骨灰安置所登記冊", url: "https://www.fehd.gov.hk/pclb/tc_chi/list_pc_registration_part1.php" }],
    nodes: {
      start: { step: 1, channel: "模擬來電", sender: "自稱龕場職員", senderNote: "身分未核實", time: "通話中", mock: "call", callName: "福位代辦中心", callSource: "陌生來電・虛構示範",
        message: "清明就到，而家有個靚位限時優惠，我可以幫你代辦。今日落訂平兩成，過咗今日就冇。你而家轉訂金，再影身份證畀我留位啦，唔使同屋企人講住。", annotation: "限時催促、即刻畀訂金、交身份證、叫你保密，四樣一齊出現，要停一停。", prompt: "你會點樣做？", choices: [
          { label: "即刻轉訂金，影身份證留位", tone: "risk", tag: "有風險", title: "唔好未查證就畀錢同身份證", feedback: "對方身分、龕場牌照同個位係咪真係可以出售都未核實；身份證資料交咗出去好難收返。", impact: "對方收到訂金後，再催你交尾數同銀行資料。", next: "columbarium-pressure" },
          { label: "停一停，同家人商量，自己查官方登記冊", tone: "safe", tag: "安全做法", title: "先商量，再自行核實", feedback: "啱。唔好用對方畀嘅電話或連結；自己查食環署私營骨灰安置所登記冊，核對名稱、地址同持牌人。", impact: "未有轉帳，亦未有交出身份證資料。", next: null },
          { label: "叫對方傳職員證同龕場相嚟睇", tone: "caution", tag: "仍要查證", title: "相片唔等於核實到身分", feedback: "職員證、場地相都可以借用或偽造；要自己去官方登記冊查，唔好靠對方傳嚟嘅資料。", impact: "對方傳嚟相片，繼續催你今日內落訂。", next: "columbarium-pressure" }
        ] },
      "columbarium-pressure": { step: 2, channel: "模擬訊息", sender: "自稱龕場職員", senderNote: "仍未經獨立核實", time: "即時",
        message: "個位好多人爭，你而家轉去呢個戶口留位先，戶口名係我同事嘅，之後先補合約同收據。拜山用品套裝都順便買埋啦，今日買平好多。", annotation: "收款戶口同機構名唔符、冇合約冇收據就催付款，係重要紅旗。", prompt: "下一步點處理？", choices: [
          { label: "轉去同事戶口，之後先補文件", tone: "risk", tag: "有風險", title: "唔好轉去唔符嘅戶口", feedback: "冇書面合約同正式收據，之後有爭拗好難追；收款人同賣方唔一致更要停。", impact: "停止付款，保留訊息同戶口資料，同家人商量並自行查官方渠道；如已付款，盡快聯絡銀行同警方官方渠道。", next: null },
          { label: "唔付款，要求書面合約，自己查登記冊", tone: "safe", tag: "安全做法", title: "文件同牌照核實清楚先決定", feedback: "啱。睇清賣方、收款人、總費用同退款條款，核實牌照同出售限制，先再考慮。推銷唔一定係詐騙，但要核實先。", impact: "未有被限時優惠催住付款。", next: null }
        ] }
    }
  },
  {
    id: "dehumidifier-sales", number: "21", category: "除濕機／上門防霉推銷", title: "「免費上門查霉，今日做平啲」", summary: "聲稱免費上門檢查霉菌，誇大嚇人，即場推銷高價除濕機同防霉塗層。", icon: "support",
    clues: ["免費上門檢查之後即場推銷，用誇大講法嚇你，要你即刻決定，唔畀時間同家人商量。", "催即刻畀訂金、簽約，收款戶口同公司名唔符，又冇書面報價、合約同收據。", "入屋之後先話要加收費，或者要求交身份證、銀行資料，叫你保密唔好同家人講。", "唔係所有上門服務都係詐騙；重點係核實公司身份、服務範圍、條款同收費，唔好靠口頭保證。"],
    verify: ["停一停，先同家人商量；唔好即場付款或簽約，唔好交身份證或銀行資料。", "要求書面報價，睇清公司名、收款人、服務範圍、總費用同退款安排先決定。", "自行查官方渠道核實公司資料，唔好用推銷員畀嘅電話或連結；健康講法有疑問，問返醫護專業人士。", "如已付款或懷疑受騙，保留訊息、報價、合約同轉帳紀錄，盡快聯絡銀行同透過警方官方渠道求助。"],
    sources: [{ title: "消費者委員會：免費檢查背後嘅銷售手法提醒", url: "https://www.consumer.org.hk/en/press-release/488-health-food" }, { title: "守網者：防騙視伏器 Scameter", url: "https://cyberdefender.hk/scameter/" }],
    nodes: {
      start: { step: 1, channel: "模擬來電", sender: "自稱防霉公司職員", senderNote: "身分未核實", time: "通話中", mock: "call", callName: "家居防霉中心", callSource: "陌生來電・虛構示範",
        message: "回南天就到，我哋免費上門幫你查霉菌。查到有霉唔處理會好大鑊㗎，今日做防霉塗層平啲，我而家上嚟，順便帶部除濕機畀你睇。", annotation: "免費檢查、誇大嚇人、即日優惠一齊出現，要停一停，唔好即刻畀人入屋推銷。", prompt: "你會點樣做？", choices: [
          { label: "好呀，而家上嚟查啦", tone: "risk", tag: "有風險", title: "唔好未核實就畀陌生人入屋推銷", feedback: "公司身分未核實，免費檢查好多時係推銷入口；入屋之後壓力會大好多。", impact: "對方上門查完，話霉菌好嚴重，即場推銷高價套餐。", next: "dehumidifier-pressure" },
          { label: "停一停，同家人商量，自己查公司資料", tone: "safe", tag: "安全做法", title: "先商量，再自行核實", feedback: "啱。唔好用對方畀嘅電話或連結；自己查官方渠道核實公司，屋企防潮可以慢慢比較唔同做法。", impact: "未有畀人入屋，亦未有付款或簽約。", next: null },
          { label: "叫對方傳公司證件相同價目表嚟睇", tone: "caution", tag: "仍要查證", title: "相片同價目表唔等於核實到", feedback: "證件相可以借用，價目表亦唔代表收費合理；要自己查官方渠道，同家人商量先。", impact: "對方傳嚟相片，繼續催你今日內落訂。", next: "dehumidifier-pressure" }
        ] },
      "dehumidifier-pressure": { step: 2, channel: "模擬上門推銷", sender: "自稱防霉公司職員", senderNote: "仍未經獨立核實", time: "即時",
        message: "你屋企霉菌超標呀，唔做塗層會影響健康。除濕機加防霉塗層今日套餐價，你而家轉訂金去呢個戶口留位，戶口名係我同事嘅，合約收據之後先補，唔使同屋企人講住。", annotation: "誇大健康講法、催訂金、收款戶口唔符、冇合約收據、叫你保密，全部都係紅旗。", prompt: "下一步點處理？", choices: [
          { label: "轉訂金去同事戶口，之後先補文件", tone: "risk", tag: "有風險", title: "唔好轉去唔符嘅戶口", feedback: "冇書面報價同合約，之後加收費或者有爭拗好難追；健康講法亦未經核實。", impact: "停止付款，請對方離開，保留資料同家人商量；如已付款，盡快聯絡銀行同警方官方渠道。", next: null },
          { label: "唔付款，要求書面報價，同家人商量", tone: "safe", tag: "安全做法", title: "文件同收費核實清楚先決定", feedback: "啱。睇清公司名、收款人、服務範圍、總費用同退款安排，自己查官方渠道核實。推銷唔一定係詐騙，但要核實先。", impact: "未有被即場推銷催住付款或簽約。", next: null }
        ] }
    }
  }
];
