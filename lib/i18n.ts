import { Translations } from 'fumadocs-ui/i18n';

// fumadocs-ui v17 起翻譯鍵改成英文原文加上用途說明；沒列到的會顯示英文。
export const zhTWTranslations: Partial<Translations> = {
  displayName: '繁體中文',
  // 搜尋
  'Search(search dialog)': '搜尋文件',
  'Search(search trigger)': '搜尋',
  'Open Search(search trigger)(aria-label)': '開啟搜尋',
  'Close Search(search dialog)(aria-label)': '關閉搜尋',
  'No results found(search dialog)': '沒有找到結果',
  'Search failed(search dialog)': '搜尋失敗',
  'Search failed, showing results for {query}(search dialog)': '搜尋失敗，顯示「{query}」的結果',
  // 目錄
  'On this page(table of contents)': '目錄',
  'Table of Contents(inline table of contents)': '目錄',
  'No Headings(table of contents)': '沒有標題',
  // 頁面
  'Last updated on(page footer)': '最後更新於',
  'Next Page(pagination)': '下一頁',
  'Previous Page(pagination)': '上一頁',
  'Edit on GitHub(edit page)': '在 GitHub 上編輯',
  'Skip to Content(skip link)': '跳到內容',
  // 頁面動作
  'Copy Markdown(page actions)': '複製 Markdown',
  'Copied Markdown(page actions)': '已複製 Markdown',
  'View as Markdown(page actions)': '以 Markdown 檢視',
  'Open(page actions)': '開啟',
  'Open in GitHub(page actions)': '在 GitHub 開啟',
  'Open in ChatGPT(page actions)': '在 ChatGPT 開啟',
  'Open in Claude(page actions)': '在 Claude 開啟',
  'Open in Cursor(page actions)': '在 Cursor 開啟',
  'Open in Scira AI(page actions)': '在 Scira AI 開啟',
  'Read {url}, I want to ask questions about it.(page actions)': '請閱讀 {url}，我想詢問相關問題。',
  // 語言與主題
  'Choose a language(language switcher)': '選擇語言',
  'Language(language switcher)': '語言',
  'Theme(site menu)': '主題設定',
  'Toggle Theme(theme switcher)(aria-label)': '切換主題',
  'Light(theme switcher)(aria-label)': '淺色',
  'Dark(theme switcher)(aria-label)': '深色',
  'System(theme switcher)(aria-label)': '跟隨系統',
  // 側邊欄與選單
  'Open Sidebar(aria-label)': '開啟側邊欄',
  'Close Sidebar(aria-label)': '關閉側邊欄',
  'Open Sidebar(sidebar)(aria-label)': '開啟側邊欄',
  'Close Sidebar(sidebar)(aria-label)': '關閉側邊欄',
  'Collapse Sidebar(sidebar)(aria-label)': '收合側邊欄',
  'Hide Sidebar(sidebar)': '隱藏側邊欄',
  'Show Sidebar(sidebar)': '顯示側邊欄',
  'Toggle Menu(home layout header)(aria-label)': '切換選單',
  'Options(aria-label)': '選項',
  // 複製
  'Copy Text(code block)(aria-label)': '複製程式碼',
  'Copied Text(code block)(aria-label)': '已複製',
  'Copy Anchor Link(heading anchor)(aria-label)': '複製段落連結',
  'Copied Anchor Link(heading anchor)(aria-label)': '已複製段落連結',
  'Copy Link(accordion)(aria-label)': '複製連結',
  'Copied Link(accordion)(aria-label)': '已複製連結',
  // 圖片
  'Zoom In(image zoom)(aria-label)': '放大',
  'Zoom Out(image zoom)(aria-label)': '縮小',
  'Close(image zoom)(aria-label)': '關閉',
  // 找不到頁面
  'Page Not Found(404 not found page)': '找不到頁面',
  'The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.(404 not found page)':
    '您要找的頁面可能已被移除、改名，或暫時無法使用。',
  'Back to Home(404 not found page)': '回到首頁',
  // 公告橫幅
  'Close Banner(banner)(aria-label)': '關閉公告',
};
