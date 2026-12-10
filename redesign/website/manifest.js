window.MANIFEST = {
  "title": "能源官網 改版前後對照",
  "old": "舊版 ae24d7c（2026-01-30）",
  "new": "新版 3e04afb（2026-12-03）",
  "viewports": [
    "desktop",
    "mobile"
  ],
  "items": [
    {
      "id": "home",
      "label": "首頁",
      "old": {
        "desktop": [
          {
            "file": "shots/old-desktop-home-0.png",
            "caption": ""
          }
        ],
        "mobile": [
          {
            "file": "shots/old-mobile-home-0.png",
            "caption": ""
          }
        ]
      },
      "new": {
        "desktop": [
          {
            "file": "shots/new-desktop-home-0.png",
            "caption": ""
          }
        ],
        "mobile": [
          {
            "file": "shots/new-mobile-home-0.png",
            "caption": ""
          }
        ]
      }
    },
    {
      "id": "about",
      "label": "關於",
      "old": {
        "desktop": [
          {
            "file": "shots/old-desktop-about-0.png",
            "caption": ""
          }
        ],
        "mobile": [
          {
            "file": "shots/old-mobile-about-0.png",
            "caption": ""
          }
        ]
      },
      "new": {
        "desktop": [
          {
            "file": "shots/new-desktop-about-0.png",
            "caption": ""
          }
        ],
        "mobile": [
          {
            "file": "shots/new-mobile-about-0.png",
            "caption": ""
          }
        ]
      }
    },
    {
      "id": "product",
      "label": "產品",
      "note": "舊版是獨立的 /product 頁；新版併入「技術與產品」頁，以 tab 切換各產品。",
      "old": {
        "desktop": [
          {
            "file": "shots/old-desktop-product-0.png",
            "caption": "/product"
          }
        ],
        "mobile": [
          {
            "file": "shots/old-mobile-product-0.png",
            "caption": "/product"
          }
        ]
      },
      "new": {
        "desktop": [
          {
            "file": "shots/new-desktop-product-0.png",
            "caption": "技術與產品 › QPO MeterHome tab"
          },
          {
            "file": "shots/new-desktop-product-1.png",
            "caption": "技術與產品 › QPO MeterPro tab"
          }
        ],
        "mobile": [
          {
            "file": "shots/new-mobile-product-0.png",
            "caption": "技術與產品 › QPO MeterHome tab"
          },
          {
            "file": "shots/new-mobile-product-1.png",
            "caption": "技術與產品 › QPO MeterPro tab"
          }
        ]
      }
    },
    {
      "id": "software",
      "label": "系統整合（軟體）",
      "note": "舊版是獨立的 /software 頁；新版併入「技術與產品」頁的「系統整合」tab。",
      "old": {
        "desktop": [
          {
            "file": "shots/old-desktop-software-0.png",
            "caption": "/software"
          }
        ],
        "mobile": [
          {
            "file": "shots/old-mobile-software-0.png",
            "caption": "/software"
          }
        ]
      },
      "new": {
        "desktop": [
          {
            "file": "shots/new-desktop-software-0.png",
            "caption": "技術與產品 › 系統整合 tab"
          }
        ],
        "mobile": [
          {
            "file": "shots/new-mobile-software-0.png",
            "caption": "技術與產品 › 系統整合 tab"
          }
        ]
      }
    },
    {
      "id": "solutions",
      "label": "未來展望",
      "old": {
        "desktop": [
          {
            "file": "shots/old-desktop-solutions-0.png",
            "caption": ""
          }
        ],
        "mobile": [
          {
            "file": "shots/old-mobile-solutions-0.png",
            "caption": ""
          }
        ]
      },
      "new": {
        "desktop": [
          {
            "file": "shots/new-desktop-solutions-0.png",
            "caption": ""
          }
        ],
        "mobile": [
          {
            "file": "shots/new-mobile-solutions-0.png",
            "caption": ""
          }
        ]
      }
    },
    {
      "id": "news",
      "label": "最新消息（新增）",
      "note": "舊版沒有新聞功能。",
      "old": {
        "desktop": [],
        "mobile": []
      },
      "new": {
        "desktop": [
          {
            "file": "shots/new-desktop-news-0.png",
            "caption": "新聞列表"
          },
          {
            "file": "shots/new-desktop-news-1.png",
            "caption": "新聞文章頁"
          }
        ],
        "mobile": [
          {
            "file": "shots/new-mobile-news-0.png",
            "caption": "新聞列表"
          },
          {
            "file": "shots/new-mobile-news-1.png",
            "caption": "新聞文章頁"
          }
        ]
      }
    },
    {
      "id": "seo",
      "label": "SEO 成果",
      "note": "兩版都用正式 build 在本機量測（2026-12-10）。改版前內容要等 JavaScript 載入後才出現，搜尋引擎直接讀到的頁面是空的。",
      "table": {
        "head": [
          "項目",
          "改版前",
          "改版後"
        ],
        "rows": [
          [
            "搜尋引擎不執行 JavaScript 能讀到的正文",
            "每頁 0 字元",
            "每頁 600–1,600 字元"
          ],
          [
            "新聞文章頁載入速度",
            "2.9 秒",
            "2.1 秒（快約 28%）"
          ],
          [
            "新聞文章頁 Lighthouse 效能分數（手機）",
            "95",
            "99"
          ],
          [
            "每頁的 <h1> 標題",
            "沒有",
            "1 個"
          ],
          [
            "結構化資料（JSON-LD）",
            "沒有",
            "Organization、WebSite；文章頁另有 NewsArticle"
          ],
          [
            "sitemap 收錄網址",
            "5 個",
            "11 個"
          ],
          [
            "文章頁 canonical",
            "全部指向首頁，文章難以各自被收錄",
            "指向文章本身的網址"
          ],
          [
            "文章頁標題與描述",
            "和首頁相同",
            "各篇文章自己的標題與摘要"
          ],
          [
            "社群分享縮圖（og:image）",
            "沒有",
            "全站預設圖，文章用各自封面"
          ]
        ]
      }
    }
  ]
};
