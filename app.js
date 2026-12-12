/* 差啲撳咗 — all content and interaction run locally in the browser. */
const scenarios = [
  {
    id: "bank", number: "01", category: "銀行短訊", title: "假交易警報", summary: "「有筆可疑交易」催你即刻登入。", icon: "bank",
    clues: [
      "用大額海外交易製造驚慌，再要求你即時登入或取消。",
      "短訊顯示名稱可以偽冒；訊息內連結亦可能指向仿冒網頁。",
      "任何人索取網上理財密碼或一次性短訊驗證碼，都應立即停止。"
    ],
    verify: [
      "唔好按短訊連結；自己打開已安裝嘅銀行 App，查看交易紀錄。",
      "如仍有疑問，用銀行卡背面或官方 App 列明嘅聯絡方法查證。",
      "如果已輸入密碼或驗證碼，即刻通知銀行官方渠道，要求保護帳戶。"
    ],
    nodes: {
      start: {
        step: 1, channel: "短訊", sender: "銀行通知", senderNote: "顯示名稱未能證明身分", time: "剛剛",
        message: "【銀行通知】偵測到一筆 HK$8,680 海外交易。如非本人，請立即登入取消。",
        link: "bank-alert.example / verify", annotation: "限時處理＋交易損失威脅，容易令人未查清楚就撳連結。",
        prompt: "你會點樣處理？",
        choices: [
          { label: "撳短訊連結，登入睇下係咪真", tone: "risk", tag: "有風險", title: "先唔好喺訊息入面登入", feedback: "短訊連結可能帶你去仿冒網頁。即使版面似真，都唔代表係銀行網站。", impact: "你打開咗一個仿冒登入頁，頁面要求戶口資料及短訊驗證碼。", next: "fakePage" },
          { label: "自己打開銀行 App，查交易紀錄", tone: "safe", tag: "安全做法", title: "用自己搵到嘅官方渠道查", feedback: "啱。由已安裝嘅銀行 App 入手，唔經短訊連結；如需聯絡銀行，用卡背或 App 上嘅官方聯絡方法。", impact: "你冇交出資料，亦可以直接喺官方 App 核實有冇呢筆交易。", next: null },
          { label: "直接回覆短訊，問佢係咪銀行職員", tone: "caution", tag: "仍要查證", title: "回覆訊息唔能夠驗證對方身分", feedback: "回覆只會繼續同同一個未核實嘅發送者對話。真正銀行唔會要求你用短訊提供密碼或驗證碼。", impact: "對方再傳一條「取消交易」連結，並話交易就快完成。", next: "followUp" }
        ]
      },
      followUp: {
        step: 2, channel: "短訊回覆", sender: "銀行通知", senderNote: "對話仍未核實", time: "即時",
        message: "交易會喺 10 分鐘後過數。請用呢條備用網址取消，唔好關閉頁面。",
        link: "cancel-bank.example / urgent", annotation: "「唔好關閉」「10 分鐘」係施壓語句；新連結唔會令訊息變可信。",
        prompt: "而家你會點做？",
        choices: [
          { label: "再撳新連結，盡快取消交易", tone: "risk", tag: "有風險", title: "第二條連結同樣未經核實", feedback: "對方重複施壓，唔代表佢有權限或真係銀行職員。唔好輸入任何資料。", impact: "新網址仍係對方提供嘅頁面，應即刻關閉，再由銀行 App 查證。", next: "fakePage" },
          { label: "停止對話，自己開銀行 App 查證", tone: "safe", tag: "安全做法", title: "離開對方提供嘅渠道", feedback: "啱。唔再回覆或按新連結，改由官方 App 或你已知嘅官方電話查證。", impact: "你保留咗選擇權，未有俾對方帶住走。", next: null }
        ]
      },
      fakePage: {
        step: 2, channel: "模擬網頁", sender: "網上銀行登入", senderNote: "仿冒頁面示意", time: "剛剛",
        mock: "browser", address: "bank-alert.example/login",
        message: "頁面要求輸入網上理財戶口及密碼，下一頁仲會索取短訊一次性驗證碼。",
        annotation: "網頁地址唔係銀行官方網址；一次性驗證碼可以批准登入或交易，唔可以交畀人。",
        prompt: "你會點樣繼續？",
        choices: [
          { label: "照指示輸入戶口、密碼同驗證碼", tone: "risk", tag: "有風險", title: "停止輸入，立即離開頁面", feedback: "銀行密碼同一次性驗證碼係保護帳戶嘅資料。任何訊息或來電都唔應該叫你讀出或輸入到陌生頁面。", impact: "如果資料已經輸入，請即刻用官方 App 或官方電話聯絡銀行，要求凍結或保護帳戶。", next: null },
          { label: "關閉頁面，改由官方 App 查交易", tone: "safe", tag: "安全做法", title: "你及時停低咗", feedback: "啱。關閉仿冒頁，再由已安裝嘅官方 App 或銀行卡背聯絡方法獨立核實。", impact: "未有喺可疑頁面輸入資料。", next: null }
        ]
      }
    }
  },
  {
    id: "parcel", number: "02", category: "速遞補款", title: "差額幾蚊嘅陷阱", summary: "小額補款、地址出錯，叫你跟連結重派。", icon: "parcel",
    clues: [
      "用「派送失敗」「地址不全」等理由，叫你即時處理。",
      "補款金額細，令人覺得唔值得再查；之後可能索取完整卡資料或驗證碼。",
      "短訊提到速遞公司名稱，都唔能夠證明訊息真係由該公司發出。"
    ],
    verify: [
      "自己打開購物平台訂單，查看物流狀態同運單資料。",
      "如需查件，從速遞公司官方 App 或自行輸入嘅官方網站進入。",
      "唔好喺短訊連結輸入信用卡資料、網上銀行密碼或驗證碼。"
    ],
    nodes: {
      start: {
        step: 1, channel: "短訊", sender: "速遞通知", senderNote: "未核實發送者", time: "今日 16:48",
        message: "【派件通知】地址資料不全，包裹暫停派送。請於今日補交 HK$12.50，重新安排派送。",
        link: "parcel-fee.example / redeliver", annotation: "小額費用加「今日截止」，係常見嘅急迫感組合。",
        prompt: "你會點樣處理？",
        choices: [
          { label: "補款只係十幾蚊，撳連結付款算啦", tone: "risk", tag: "有風險", title: "細額都唔代表安全", feedback: "仿冒網站可能先收小額費用，再要求卡號、保安碼或一次性驗證碼。", impact: "付款頁要求你輸入完整信用卡資料及短訊驗證碼。", next: "paymentPage" },
          { label: "喺購物平台訂單查運單狀態", tone: "safe", tag: "安全做法", title: "由你本身嘅訂單記錄開始", feedback: "啱。購物平台入面嘅運單狀態，係一個唔經短訊連結嘅查證方法。", impact: "你可以核對包裹係咪真係由呢間速遞公司派送。", next: null },
          { label: "回覆短訊問清楚係邊個包裹", tone: "caution", tag: "仍要查證", title: "唔好只靠發送者提供嘅答案", feedback: "同一個未核實嘅發送者可以自己答你；即使佢講得出部分個人資料，都唔等於連結可信。", impact: "對方話要先付款，先會顯示運單號碼。", next: "paymentPage" }
        ]
      },
      paymentPage: {
        step: 2, channel: "模擬付款頁", sender: "補款頁面", senderNote: "非真實速遞網站", time: "剛剛",
        mock: "browser", address: "parcel-fee.example/pay",
        message: "頁面話補款只要 HK$12.50，但下一步要輸入卡號、到期日、保安碼同短訊驗證碼。",
        annotation: "速遞補款唔需要你喺陌生頁面交出可以授權付款嘅資料。",
        prompt: "你會點樣做？",
        choices: [
          { label: "輸入信用卡資料，完成補款", tone: "risk", tag: "有風險", title: "唔好輸入卡資料或驗證碼", feedback: "信用卡保安碼及短訊驗證碼可能被用嚟作未經你確認嘅交易。", impact: "立即關閉頁面，並用發卡銀行官方 App 查交易；如已輸入資料，立刻聯絡銀行保護卡片。", next: null },
          { label: "關閉頁面，返購物平台查件", tone: "safe", tag: "安全做法", title: "唔喺陌生付款頁處理", feedback: "啱。由原本嘅購物平台或速遞公司官方渠道查運單，冇必要沿用短訊連結。", impact: "你避開咗索取信用卡資料嘅可疑付款頁。", next: null }
        ]
      }
    }
  },
  {
    id: "job", number: "03", category: "假兼職", title: "高佣金先要入會？", summary: "輕鬆賺快錢，做幾單就要你先墊錢。", icon: "job",
    clues: [
      "收入講得好吸引、工作內容含糊，卻無清晰僱主及合約資料。",
      "要求先交保證金、充值、買工作包，或者用自己戶口過數，都係重大警號。",
      "平台顯示有佣金或其他人晒收款圖，唔等於真係可以提款。"
    ],
    verify: [
      "先查清公司法定名稱、職位內容及官方招聘聯絡方法。",
      "用你自己搵到嘅公司網站或公開聯絡資料獨立查證，而唔係對方傳嚟嘅連結。",
      "唔先墊錢、唔代收代轉款；唔提供網銀登入資料或一次性驗證碼。"
    ],
    nodes: {
      start: {
        step: 1, channel: "即時通訊", sender: "網上招聘專員", senderNote: "透過陌生帳號聯絡", time: "今天",
        message: "在家做評分，每日 1 小時，保證賺 HK$800。頭兩單有佣金；升級任務前先充值 HK$1,000 解鎖高佣。",
        annotation: "保證高收入、工作內容含糊、先充值，幾個警號同時出現。",
        prompt: "對方話充值後就可以賺更多，你會點做？",
        choices: [
          { label: "先入 HK$1,000，當買個機會試下", tone: "risk", tag: "有風險", title: "唔好為咗工作先交錢", feedback: "真正工作唔應該靠不斷充值解鎖收入。對方可能再用「差少少就提款」要求你加碼。", impact: "對方追加一個任務：用你自己嘅銀行戶口收款，再轉去指定戶口。", next: "moneyMule" },
          { label: "問清楚僱主、合約同官方招聘資料", tone: "safe", tag: "安全做法", title: "先核實僱主同工作內容", feedback: "啱。用你自己搵到嘅公司官方招聘渠道查證，亦要睇清楚合約、工資計法及付款安排。", impact: "未核實前唔交錢、唔提供身份或銀行登入資料。", next: null },
          { label: "先做免費評分任務，睇吓係咪真有佣金", tone: "caution", tag: "要小心", title: "免費開始都要留意後續要求", feedback: "小額或免費任務可能係建立信任嘅第一步。重點係唔好之後因為「解鎖提款」而充值或交出戶口。", impact: "完成任務後，對方話你有佣金，但要再交費先可以提取。", next: "withdrawFee" }
        ]
      },
      withdrawFee: {
        step: 2, channel: "即時通訊", sender: "招聘專員", senderNote: "繼續催促付款", time: "稍後",
        message: "你已賺到 HK$320。要提款，先付 HK$500 手續費；之後佣金連本金一齊退返。",
        annotation: "要先付費先攞到「賺到」嘅佣金，唔代表真係有收入；畫面數字可以造假。",
        prompt: "你會點樣處理？",
        choices: [
          { label: "再付 HK$500，攞返之前嘅錢", tone: "risk", tag: "有風險", title: "唔好為咗取回款項再付款", feedback: "「已賺到」「只差一步」係令你繼續加碼嘅說法。再付款未必可以提現，亦可能引來更多費用。", impact: "停止轉帳、保留對話同付款紀錄，聯絡銀行及警方官方渠道求助。", next: null },
          { label: "停止付款，保留紀錄並核實僱主", tone: "safe", tag: "安全做法", title: "停止損失，保留證據", feedback: "啱。唔再充值，截存招聘訊息、對方帳號、收款資料及付款紀錄，再透過官方渠道求助。", impact: "唔需要再付錢去證明你係咪可以取回之前款項。", next: null }
        ]
      },
      moneyMule: {
        step: 2, channel: "即時通訊", sender: "招聘專員", senderNote: "要求使用個人戶口", time: "稍後",
        message: "唔使投資。用你嘅銀行戶口代收客人貨款，再轉去導師指定戶口，就有 HK$300 差價。",
        annotation: "用個人戶口代收再轉錢，可能令你捲入騙案或洗錢，唔好按指示過數。",
        prompt: "你會點樣回應？",
        choices: [
          { label: "照做，反正只係幫手轉一轉", tone: "risk", tag: "有風險", title: "唔好借出或使用自己戶口代收款", feedback: "唔清楚來源嘅款項可能涉及受害人損失。即使係招聘方叫你做，戶口持有人都可能要處理後續調查。", impact: "停止操作，保留對話及銀行紀錄；如已收款或轉款，立即聯絡銀行及警方官方渠道。", next: null },
          { label: "拒絕代收代轉，停止聯絡並查核公司", tone: "safe", tag: "安全做法", title: "拒絕將個人戶口借畀工作方", feedback: "啱。工作方唔應該叫你用私人銀行戶口幫陌生人過錢。先保留訊息，再自行核實招聘公司。", impact: "未有將個人銀行戶口變成收款或轉款工具。", next: null }
        ]
      }
    }
  },
  {
    id: "relative", number: "04", category: "冒充親友借錢", title: "新號碼，急住借錢", summary: "熟悉嘅頭像同口吻，突然話手機壞咗。", icon: "relative",
    clues: [
      "對方話換咗號碼、手機壞咗或唔方便接聽，令你無法用原有途徑確認。",
      "手頭緊、急用錢、唔好話畀人知等說法，係常見嘅施壓組合。",
      "社交平台或舊訊息上可見嘅個人資料，可能被用嚟扮熟；保安問題答對都不足以證明身分。"
    ],
    verify: [
      "唔好轉帳去新號碼提供嘅戶口。",
      "用原本存低嘅電話打返畀親友，或者用你本身已知嘅視像／家庭群組聯絡方法核實。",
      "如對方話唔方便接聽，先搵另一位可信任家人確認；唔好只靠佢答到個人問題。"
    ],
    nodes: {
      start: {
        step: 1, channel: "即時通訊", sender: "媽咪（新號碼）", senderNote: "陌生號碼使用熟人相片", time: "剛剛",
        message: "我手機壞咗，呢個係新號碼。急住要交手術費，轉 HK$8,000 去呢個戶口先，唔好打舊號碼，唔方便接電話。",
        annotation: "「新號碼」「急住要錢」「唔方便通話」令你難以確認對方係咪本人。",
        prompt: "你會點樣處理？",
        choices: [
          { label: "先轉錢，之後再慢慢核實", tone: "risk", tag: "有風險", title: "先確認身分，唔好先轉帳", feedback: "轉帳之後未必追得返。熟人頭像、稱呼同口吻都可以被複製。", impact: "你未透過原本嘅聯絡方法確認對方，就打算轉去新提供嘅戶口。", next: null },
          { label: "打返原本存低嘅電話，直接確認", tone: "safe", tag: "安全做法", title: "用舊有聯絡方法核實", feedback: "啱。用通訊錄原本存低嘅號碼打畀親友，而唔係打新號碼。亦可以用之前已知嘅視像或家庭群組聯絡方法。", impact: "確認本人情況之前，唔轉帳亦唔透露銀行資料。", next: null },
          { label: "問一條個人問題，答得出就轉一半", tone: "caution", tag: "仍有風險", title: "私隱資料唔係可靠身分證明", feedback: "親友生日、學校或家庭資料可能喺社交平台、舊訊息或公開資料搵到。答得出只係線索，唔等於本人。", impact: "對方回覆話唔方便接電話，並將金額減半催你先轉一部分。", next: "pressure" }
        ]
      },
      pressure: {
        step: 2, channel: "即時通訊", sender: "媽咪（新號碼）", senderNote: "身分仍未確認", time: "即時",
        message: "我真係走唔開，先轉 HK$2,000 都得。唔好同屋企人講，遲啲先解釋。",
        annotation: "減低金額同要求保密，仍然冇解決「對方係咪本人」呢個問題。",
        prompt: "你而家會點做？",
        choices: [
          { label: "先轉細數，等對方冷靜落嚟再講", tone: "risk", tag: "有風險", title: "細額轉帳一樣係未核實轉帳", feedback: "對方肯減金額唔代表身分可信；之後亦可能繼續要求更多。", impact: "停止轉帳，先用原本存低嘅號碼或另一位家人獨立確認。", next: null },
          { label: "唔轉帳，打舊號碼或問另一位家人", tone: "safe", tag: "安全做法", title: "用另一條已知途徑交叉確認", feedback: "啱。保密要求係警號；真正急事都可以等你用安全方法確認。", impact: "你保留咗查證時間，亦避免只靠陌生號碼提供嘅資料作決定。", next: null }
        ]
      }
    }
  },
  {
    id: "support", number: "05", category: "假客服索取驗證碼", title: "「讀出六位數字」", summary: "扮客服幫你處理帳戶，實際想攞登入碼。", icon: "support",
    clues: [
      "來電者主動搵你，卻要你讀出短訊收到嘅一次性驗證碼。",
      "驗證碼可能用嚟登入、改密碼或確認交易；交出就等於幫對方完成驗證。",
      "來電顯示、客服稱呼或講得出部分個人資料，都唔係可靠身分證明。"
    ],
    verify: [
      "唔好讀出、轉發或輸入任何驗證碼到對方提供嘅頁面。",
      "掛斷來電；自己打開相關服務官方 App，或用已知官方渠道聯絡客服。",
      "如果已交出驗證碼，立即聯絡相關服務及銀行官方渠道，重設憑證並保護帳戶。"
    ],
    nodes: {
      start: {
        step: 1, channel: "來電示範", sender: "帳戶客服", senderNote: "來電身分未核實", time: "通話中",
        mock: "call", callName: "帳戶客服", callSource: "陌生來電・未核實身分",
        message: "你個帳戶有異常登入。為咗幫你取消，請讀出剛收到嘅六位短訊驗證碼；唔好掛線。",
        annotation: "任何人要求你讀出一次性驗證碼，都要即刻停；客服唔需要你代佢完成驗證。",
        prompt: "你會點樣做？",
        choices: [
          { label: "讀出短訊驗證碼，等佢幫我取消", tone: "risk", tag: "有風險", title: "一次性驗證碼只可以由你自己使用", feedback: "驗證碼可能正用嚟批准登入、重設密碼或付款。讀畀來電者，就可能等於替對方通過驗證。", impact: "即刻掛線；如已讀出，立即由官方 App 或官方電話聯絡服務方及銀行，要求保護帳戶。", next: null },
          { label: "掛線，自己打開官方 App 查帳戶", tone: "safe", tag: "安全做法", title: "唔交碼，由官方渠道查證", feedback: "啱。來電顯示同對方自稱身分都可以偽冒；掛線後自行開 App 或用官方聯絡方法。", impact: "你冇將一次性驗證碼交畀來電者。", next: null },
          { label: "叫佢用訊息傳連結，我自己入碼", tone: "risk", tag: "有風險", title: "唔好用對方提供嘅登入連結", feedback: "陌生連結可能係仿冒登入頁。即使你自己輸入，驗證碼仍會即時送到對方控制嘅頁面。", impact: "掛斷來電，唔好開連結；由你自己打開已安裝嘅官方 App。", next: "loginLink" }
        ]
      },
      loginLink: {
        step: 2, channel: "模擬網頁", sender: "帳戶安全驗證", senderNote: "假客服傳來嘅連結", time: "剛剛",
        mock: "browser", address: "account-check.example/verify",
        message: "頁面顯示「輸入手機短訊內嘅六位驗證碼，完成安全檢查」。",
        annotation: "一組驗證碼可能就足以讓對方登入或重設帳戶。",
        prompt: "你會點樣繼續？",
        choices: [
          { label: "喺呢個頁面輸入驗證碼", tone: "risk", tag: "有風險", title: "唔好喺來電者傳來嘅頁面入碼", feedback: "你唔知道頁面由邊個控制；將驗證碼輸入可疑網頁，同讀出驗證碼一樣有風險。", impact: "即刻關閉頁面並聯絡官方服務；如果已輸入，要求凍結或保護帳戶。", next: null },
          { label: "關閉頁面，從官方 App 自行查證", tone: "safe", tag: "安全做法", title: "用官方 App 自己開始查證", feedback: "啱。唔使用陌生人傳來嘅登入連結，亦唔將驗證碼轉交任何人。", impact: "你避開咗假客服用嚟接管帳戶嘅驗證流程。", next: null }
        ]
      }
    }
  }
];
scenarios.push(...additionalScenarios);

const iconMarkup = {
  bank: '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M3 9h18L12 4 3 9Zm2 2v7m5-7v7m4-7v7m5-7v7M3 20h18" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  parcel: '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="m4.5 7.7 7.5 4.2 7.5-4.2M12 12v8.5m-4-15 8 4.4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  job: '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><rect x="3" y="7" width="18" height="13" rx="2" stroke="currentColor" stroke-width="1.7"/><path d="M8 7V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V7m-13 5h18m-11 0v2h4v-2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  relative: '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><circle cx="9" cy="8" r="3.2" stroke="currentColor" stroke-width="1.7"/><path d="M3.5 19v-1a5.5 5.5 0 0 1 11 0v1m2-7.5a3 3 0 1 0 0-6m1 8a4.5 4.5 0 0 1 3 4.3V19" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  support: '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M4 13v-2a8 8 0 0 1 16 0v2m-16-1H6a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2Zm16 0h-1a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2Z" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 19h2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>'
};

const state = { scenarioId: null, nodeId: "start", chosenIndex: null, completed: loadCompleted() };
const homeView = document.getElementById("home-view");
const practiceView = document.getElementById("practice-view");
const debriefView = document.getElementById("debrief-view");

function loadCompleted() {
  try {
    const saved = JSON.parse(localStorage.getItem("chadit-button-progress-v1") || "[]");
    return Array.isArray(saved) ? saved.filter(id => scenarios.some(item => item.id === id)) : [];
  } catch { return []; }
}
function saveCompleted() {
  try { localStorage.setItem("chadit-button-progress-v1", JSON.stringify(state.completed)); } catch { /* Private browsing may block storage; play remains available. */ }
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}
function getScenario(id = state.scenarioId) { return scenarios.find(item => item.id === id); }
function getNode() { const scenario = getScenario(); return scenario?.nodes[state.nodeId]; }
function announceFocus(selector) {
  requestAnimationFrame(() => {
    const element = document.querySelector(selector);
    if (element) element.focus({ preventScroll: true });
  });
}
function scrollTop() {
  window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
}
function showHome(focusId = null) {
  homeView.hidden = false;
  practiceView.hidden = true;
  debriefView.hidden = true;
  state.scenarioId = null;
  scrollTop();
  if (focusId) requestAnimationFrame(() => document.getElementById(focusId)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" }));
}
function getVisibleScenarios() {
  const query = document.getElementById("scenario-search").value.trim().toLowerCase();
  const category = document.getElementById("category-filter").value;
  const status = document.getElementById("status-filter").value;
  return scenarios.filter(item => {
    const matchesQuery = !query || `${item.category} ${item.title} ${item.summary}`.toLowerCase().includes(query);
    const matchesCategory = !category || item.category === category;
    const isDone = state.completed.includes(item.id);
    const matchesStatus = status === "all" || (status === "done" ? isDone : !isDone);
    return matchesQuery && matchesCategory && matchesStatus;
  });
}
function renderScenarioList() {
  const visible = getVisibleScenarios();
  const grid = document.getElementById("scenario-grid");
  grid.innerHTML = visible.map(item => `
    <button class="scenario-card" type="button" data-scenario="${escapeHtml(item.id)}" aria-label="開始練習：${escapeHtml(item.category)}，${escapeHtml(item.title)}${state.completed.includes(item.id) ? "，已練習" : "，未練習"}">
      <span class="card-top"><span class="card-icon">${iconMarkup[item.icon]}</span><span class="card-number">${item.number}</span></span>
      <span class="card-title">${escapeHtml(item.category)}</span>
      <span class="card-desc">${escapeHtml(item.summary)}</span>
      <span class="card-state">${state.completed.includes(item.id) ? "已練習 · 再做一次" : "開始練習"}</span><span class="card-arrow" aria-hidden="true">↗</span>
    </button>`).join("");
  document.getElementById("scenario-empty").hidden = visible.length !== 0;
  document.getElementById("scenario-results").textContent = `顯示 ${visible.length} 個情境（共 ${scenarios.length} 個）`;
}
function updateCompletionCount() {
  document.getElementById("completion-count").textContent = `${state.completed.length} / ${scenarios.length}`;
  document.getElementById("reset-progress").disabled = state.completed.length === 0;
  renderScenarioList();
}
function populateCategoryFilter() {
  const filter = document.getElementById("category-filter");
  const categories = [...new Set(scenarios.map(item => item.category))];
  filter.innerHTML = `<option value="">全部類別</option>${categories.map(category => `<option value="${escapeHtml(category)}">${escapeHtml(category)}</option>`).join("")}`;
}
function resetProgress() {
  if (!state.completed.length) return;
  if (!window.confirm("要清除這部裝置上所有已練習紀錄嗎？清除後可以重新練習。")) return;
  state.completed = [];
  saveCompleted();
  updateCompletionCount();
  document.getElementById("progress-message").textContent = "進度已清除，可以重新開始練習。";
}
function startRandomScenario() {
  const available = getVisibleScenarios();
  if (!available.length) {
    document.getElementById("progress-message").textContent = "目前篩選沒有可抽選的情境；請調整搜尋或篩選條件。";
    return;
  }
  const fresh = available.filter(item => !state.completed.includes(item.id));
  const pool = fresh.length ? fresh : available;
  const chosen = pool[Math.floor(Math.random() * pool.length)];
  document.getElementById("progress-message").textContent = fresh.length ? "隨機挑戰優先選了未練習情境。" : "符合條件的情境都已練習，已從目前清單隨機抽選。";
  startScenario(chosen.id);
}
function startScenario(id) {
  const scenario = getScenario(id);
  if (!scenario) return;
  state.scenarioId = scenario.id;
  state.nodeId = "start";
  state.chosenIndex = null;
  homeView.hidden = true;
  debriefView.hidden = true;
  practiceView.hidden = false;
  renderPractice();
  scrollTop();
  announceFocus("#practice-title");
}
function renderMock(node) {
  if (node.mock === "browser") {
    return `<div class="browser-mock" aria-label="模擬網頁畫面">
      <div class="browser-bar"><span class="browser-lock" aria-hidden="true">!</span><span class="browser-address">${escapeHtml(node.address)}</span></div>
      <div class="browser-body"><span class="browser-badge">網上服務 · 模擬頁面</span><h3>帳戶安全驗證</h3><p>請登入以繼續處理。下方係仿冒頁面示意，唔好輸入真實資料。</p><div class="fake-input">網上理財戶口</div><div class="fake-input">密碼</div><div class="fake-submit">繼續</div></div>
    </div>`;
  }
  if (node.mock === "call") {
    return `<div class="call-mock" aria-label="模擬客服來電"><span class="call-state">${escapeHtml(node.callSource)}</span><div class="call-name">${escapeHtml(node.callName)}</div><span class="call-source">模擬通話・非真實來電</span><p class="call-transcript">「${escapeHtml(node.message)}」</p></div>`;
  }
  return "";
}
function renderPractice() {
  const scenario = getScenario();
  const node = getNode();
  if (!scenario || !node) return showHome("scenarios");
  document.getElementById("practice-category").textContent = `${scenario.category}情境`;
  document.getElementById("practice-title").textContent = scenario.title;
  document.getElementById("sim-channel").textContent = node.channel;
  document.getElementById("decision-count").textContent = `決定 ${node.step}`;
  document.getElementById("decision-prompt").textContent = node.prompt;
  const percent = node.step === 1 ? 44 : 78;
  document.getElementById("progress-fill").style.width = `${percent}%`;
  const progress = document.querySelector(".progress-track");
  progress.setAttribute("aria-valuenow", String(percent));
  document.getElementById("progress-copy").textContent = node.step === 1 ? "第一個選擇" : "分支選擇";
  const device = document.getElementById("sim-device");
  device.innerHTML = `<div class="message-screen">
    <div class="message-screen-head"><span class="avatar" aria-hidden="true">${iconMarkup[scenario.icon]}</span><span><strong>${escapeHtml(node.sender)}</strong><small>${escapeHtml(node.senderNote)}</small></span><span class="sim-stamp">${escapeHtml(node.time)}</span></div>
    <div class="sim-bubble"><p>${escapeHtml(node.message)}</p>${node.link ? `<span class="sim-link">${escapeHtml(node.link)}</span>` : ""}</div>
    ${node.annotation ? `<div class="sim-annotation"><span class="annotation-symbol" aria-hidden="true">!</span><span><strong>留意</strong>${escapeHtml(node.annotation)}</span></div>` : ""}
    ${renderMock(node)}
  </div>`;
  const list = document.getElementById("choice-list");
  list.innerHTML = node.choices.map((choice, index) => `<button type="button" class="choice-button" data-choice="${index}" aria-pressed="false"><span class="choice-letter" aria-hidden="true">${String.fromCharCode(65 + index)}</span><span>${escapeHtml(choice.label)}</span></button>`).join("");
  document.getElementById("feedback-region").innerHTML = "";
  list.querySelectorAll("[data-choice]").forEach(button => button.addEventListener("click", () => choose(Number(button.dataset.choice))));
}
function choose(index) {
  const node = getNode();
  const choice = node?.choices[index];
  if (!choice || state.chosenIndex !== null) return;
  state.chosenIndex = index;
  document.querySelectorAll(".choice-button").forEach((button, buttonIndex) => {
    button.disabled = true;
    button.setAttribute("aria-pressed", String(buttonIndex === index));
  });
  const region = document.getElementById("feedback-region");
  const nextLabel = choice.next ? "睇下一步" : "睇情境拆解";
  region.innerHTML = `<div class="feedback-card" data-tone="${escapeHtml(choice.tone)}"><p class="feedback-heading" tabindex="-1"><span class="feedback-tag">${escapeHtml(choice.tag)}</span><span>${escapeHtml(choice.title)}</span></p><p class="feedback-copy">${escapeHtml(choice.feedback)}</p><p class="feedback-impact">${escapeHtml(choice.impact)}</p></div><button type="button" class="continue-button" id="continue-choice">${nextLabel}<span aria-hidden="true"> →</span></button>`;
  document.getElementById("continue-choice").addEventListener("click", continuePath);
  announceFocus(".feedback-heading");
}
function continuePath() {
  const node = getNode();
  const choice = node?.choices[state.chosenIndex];
  if (!choice) return;
  if (choice.next) {
    state.nodeId = choice.next;
    state.chosenIndex = null;
    renderPractice();
    announceFocus("#decision-prompt");
    return;
  }
  finishScenario();
}
function finishScenario() {
  const scenario = getScenario();
  if (!scenario) return showHome("scenarios");
  if (!state.completed.includes(scenario.id)) state.completed.push(scenario.id);
  saveCompleted();
  updateCompletionCount();
  practiceView.hidden = true;
  homeView.hidden = true;
  debriefView.hidden = false;
  document.getElementById("debrief-title").textContent = `${scenario.category}：${scenario.title}`;
  document.getElementById("debrief-lede").textContent = "呢個情境唔係考你會唔會中招，而係一齊拆解對方點樣催促你，以及可以點樣安全查證。";
  document.getElementById("clue-list").innerHTML = scenario.clues.map(item => `<li>${escapeHtml(item)}</li>`).join("");
  document.getElementById("verify-list").innerHTML = scenario.verify.map(item => `<li>${escapeHtml(item)}</li>`).join("");
  const sourceSection = document.getElementById("source-section");
  sourceSection.hidden = !scenario.sources?.length;
  document.getElementById("source-list").innerHTML = (scenario.sources || []).map(source => `<li><a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.title)}</a></li>`).join("");
  document.querySelector(".progress-track").setAttribute("aria-valuenow", "100");
  document.getElementById("progress-fill").style.width = "100%";
  scrollTop();
  announceFocus("#debrief-title");
}
function startNextScenario() {
  const current = getScenario();
  const next = scenarios.find(item => item.id !== current?.id && !state.completed.includes(item.id)) || scenarios.find(item => item.id !== current?.id) || scenarios[0];
  startScenario(next.id);
}

document.addEventListener("click", event => {
  if (event.target.closest("#random-scenario")) { startRandomScenario(); return; }
  if (event.target.closest("#reset-progress")) { resetProgress(); return; }
  const scenarioButton = event.target.closest("[data-scenario]");
  if (scenarioButton) { startScenario(scenarioButton.dataset.scenario); return; }
  const homeButton = event.target.closest("[data-go-home]");
  if (homeButton) { event.preventDefault(); showHome(homeButton.dataset.focusTarget || null); return; }
  const scrollButton = event.target.closest("[data-scroll-target]");
  if (scrollButton) {
    const target = document.getElementById(scrollButton.dataset.scrollTarget);
    target?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
    return;
  }
  if (event.target.closest("[data-start-first]")) { startScenario("bank"); return; }
  if (event.target.closest("[data-next-scenario]")) startNextScenario();
});
document.getElementById("scenario-search").addEventListener("input", updateCompletionCount);
document.getElementById("category-filter").addEventListener("change", updateCompletionCount);
document.getElementById("status-filter").addEventListener("change", updateCompletionCount);
populateCategoryFilter();
updateCompletionCount();
