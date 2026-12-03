// The app only stores official *page links*. It never handles media URLs or auth cookies.
export const OFFICIAL_HOME = 'https://fc.vspo.jp/gallery/category/radio';
export const LEGACY_CATALOG_DEFAULTS = {
  radio99: {url: 'https://fc.vspo.jp/gallery/radio99', title: '第56回ラジオ', date: '2026-07-02', hosts: '', notes: '公式ニュース news156 より確認'},
  radio79: {url: 'https://fc.vspo.jp/gallery/radio79', title: '第36回ラジオ', date: '2026-02-12', hosts: '', notes: '公式ニュース news130 より確認'},
  radio40: {url: 'https://fc.vspo.jp/ja/gallery/radio40', title: '第20回ラジオ（再投稿版）', date: '2025-05-13', hosts: '', notes: '公式ニュース news70 より確認。再投稿版。'},
  radio22: {url: 'https://fc.vspo.jp/ja/gallery/radio22', title: '第2回ラジオ', date: '2024-12-26', hosts: '', notes: '公式ニュース news38 より確認'}
};
// Narrow migration for erroneous dates previously shipped by the shared catalog.
const CONFIRMED_DATE_CORRECTIONS = {
  radio120: {from: '2026-11-19', to: '2026-11-26'}
};
export const INITIAL_CATALOG = [
  {"url":"https://fc.vspo.jp/gallery/radio118","title":"【第75回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-11-12","hosts":"兎咲ミミ/蝶屋はなび","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio117","title":"【第74回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-11-05","hosts":"兎咲ミミ/蝶屋はなび","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio116","title":"【第73回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-10-29","hosts":"猫汰つな/甘結もか","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio115","title":"【第72回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-10-22","hosts":"猫汰つな/甘結もか","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio114","title":"【第71回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-10-15","hosts":"猫汰つな/甘結もか","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio113","title":"【第70回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-10-08","hosts":"猫汰つな/花芽なずな","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio112","title":"【第69回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-10-01","hosts":"猫汰つな/花芽なずな","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio111","title":"【第68回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-09-24","hosts":"橘ひなの/一ノ瀬うるは","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio110","title":"【第67回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-09-17","hosts":"橘ひなの/一ノ瀬うるは","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio109","title":"【第66回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-09-10","hosts":"橘ひなの/花芽すみれ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio108","title":"【第65回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-09-03","hosts":"橘ひなの/花芽すみれ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio107","title":"【第64回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-08-27","hosts":"龍巻ちせ/如月れん","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio106","title":"【第63回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-08-20","hosts":"龍巻ちせ/如月れん","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio105","title":"【第62回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-08-13","hosts":"龍巻ちせ/千燈ゆうひ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio104","title":"【第61回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-08-06","hosts":"龍巻ちせ/千燈ゆうひ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio103","title":"【第60回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-07-30","hosts":"白波らむね/八雲べに","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio102","title":"【第59回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-07-23","hosts":"白波らむね/八雲べに","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio101","title":"【第58回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-07-16","hosts":"白波らむね/神成きゅぴ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio100","title":"【第57回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-07-09","hosts":"白波らむね/神成きゅぴ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio99","title":"【第56回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-07-02","hosts":"白波らむね/神成きゅぴ","notes":"公式ニュース news156 より確認"},
  {"url":"https://fc.vspo.jp/gallery/radio98","title":"【第55回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-06-25","hosts":"藍沢エマ/紫宮るな","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio97","title":"【第54回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-06-18","hosts":"藍沢エマ/紫宮るな","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio96","title":"【第53回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-06-11","hosts":"藍沢エマ/花芽すみれ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio95","title":"【第52回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-06-04","hosts":"藍沢エマ/花芽すみれ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio94","title":"【第51回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-05-28","hosts":"甘結もか/小雀とと","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio93","title":"【第50回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-05-21","hosts":"甘結もか/小雀とと","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio92","title":"【第49回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-05-14","hosts":"甘結もか/胡桃のあ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio91","title":"【第48回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-05-07","hosts":"甘結もか/胡桃のあ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio90","title":"【第47回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-04-30","hosts":"銀城サイネ/蝶屋はなび","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio89","title":"【第46回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-04-23","hosts":"銀城サイネ/蝶屋はなび","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio88","title":"【第45回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-04-16","hosts":"銀城サイネ/龍巻ちせ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio87","title":"【第44回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-04-09","hosts":"銀城サイネ/龍巻ちせ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio86","title":"【第43回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-04-02","hosts":"銀城サイネ/龍巻ちせ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio85","title":"【第42回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-03-31","hosts":"一ノ瀬うるは/猫汰つな","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio84","title":"【第41回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-03-27","hosts":"一ノ瀬うるは/猫汰つな","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio83","title":"【第40回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-03-12","hosts":"一ノ瀬うるは/英リサ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio82","title":"【第39回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-03-05","hosts":"一ノ瀬うるは/英リサ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio81","title":"【第38回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-02-26","hosts":"夢野あかり/八雲べに","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio80","title":"【第37回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-02-19","hosts":"夢野あかり/八雲べに","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio79","title":"【第36回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-02-12","hosts":"夢野あかり/花芽すみれ","notes":"公式ニュース news130 より確認"},
  {"url":"https://fc.vspo.jp/gallery/radio78","title":"【第35回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-02-05","hosts":"夢野あかり/花芽すみれ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio77","title":"【第34回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-01-29","hosts":"如月れん/兎咲ミミ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio76","title":"【第33回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-01-22","hosts":"如月れん/兎咲ミミ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio75","title":"【第32回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-01-15","hosts":"如月れん/紫宮るな","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio74","title":"【第31回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2026-01-08","hosts":"如月れん/紫宮るな","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio73","title":"【第30回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2025-12-25","hosts":"花芽なずな/千燈ゆうひ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio72","title":"【第29回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2025-12-18","hosts":"花芽なずな/千燈ゆうひ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio71","title":"【第28回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2025-12-11","hosts":"花芽なずな/夜乃くろむ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio70","title":"【第27回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2025-12-04","hosts":"花芽なずな/夜乃くろむ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio69","title":"【第26回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2025-11-27","hosts":"英リサ/紡木こかげ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio68","title":"【第25回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2025-11-20","hosts":"英リサ/紡木こかげ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio67","title":"【第24回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2025-11-13","hosts":"英リサ/小雀とと/藍沢エマ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio66","title":"【第23回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2025-11-06","hosts":"英リサ/小雀とと/藍沢エマ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio65","title":"【第22回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2025-10-30","hosts":"小森めと/猫汰つな","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio64","title":"【第21回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2025-10-23","hosts":"小森めと/猫汰つな","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio63","title":"【第20回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2025-10-16","hosts":"小森めと/猫汰つな","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio62","title":"【第19回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2025-10-09","hosts":"小森めと/白波らむね","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio61","title":"【第18回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2025-10-02","hosts":"小森めと/白波らむね","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio60","title":"【第17回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2025-09-25","hosts":"蝶屋はなび/甘結もか","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio59","title":"【第16回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2025-09-18","hosts":"蝶屋はなび/甘結もか","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio58","title":"【第15回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2025-09-11","hosts":"蝶屋はなび/神成きゅぴ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio57","title":"【第14回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2025-09-04","hosts":"蝶屋はなび/神成きゅぴ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio56","title":"【第13回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2025-08-28","hosts":"夜乃くろむ/空澄セナ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio55","title":"【第12回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2025-08-21","hosts":"夜乃くろむ/空澄セナ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio54","title":"【第11回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2025-08-14","hosts":"夜乃くろむ/胡桃のあ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio53","title":"【第10回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2025-08-07","hosts":"夜乃くろむ/胡桃のあ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio52","title":"【第9回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2025-07-31","hosts":"紡木こかげ/千燈ゆうひ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio51","title":"【第8回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2025-07-24","hosts":"紡木こかげ/千燈ゆうひ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio50","title":"【第7回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2025-07-17","hosts":"紡木こかげ/千燈ゆうひ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio49","title":"【第6回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2025-07-10","hosts":"紡木こかげ/橘ひなの","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio48","title":"【第5回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2025-07-03","hosts":"紡木こかげ/橘ひなの","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio47","title":"【第4回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2025-06-26","hosts":"八雲べに/一ノ瀬うるは","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio46","title":"【第3回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2025-06-19","hosts":"八雲べに/一ノ瀬うるは","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio45","title":"【第2回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2025-06-12","hosts":"八雲べに/藍沢エマ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio44","title":"【第1回】ぶいすぽっ！の雑談部今日も解散できません！","date":"2025-06-05","hosts":"八雲べに/藍沢エマ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio43","title":"【第23回】ぶいすぽっ！カフェでちょっとお時間いいですか？","date":"2025-05-29","hosts":"ぶいすぽっ！運営1","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio42","title":"【第22回】ぶいすぽっ！カフェでちょっとお時間いいですか？","date":"2025-05-22","hosts":"花芽すみれ/花芽なずな","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio41","title":"【第21回】ぶいすぽっ！カフェでちょっとお時間いいですか？","date":"2025-05-15","hosts":"花芽すみれ/花芽なずな","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio40","title":"【第20回】ぶいすぽっ！カフェでちょっとお時間いいですか？","date":"2025-05-08","hosts":"紫宮るな/猫汰つな/紡木こかげ","notes":"公式ニュース news70 より確認。再投稿版（再投稿告知日: 2025-05-13）。"},
  {"url":"https://fc.vspo.jp/gallery/radio39","title":"【第19回】ぶいすぽっ！カフェでちょっとお時間いいですか？","date":"2025-05-01","hosts":"紫宮るな/猫汰つな/紡木こかげ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio38","title":"【第18回】ぶいすぽっ！カフェでちょっとお時間いいですか？","date":"2025-04-24","hosts":"小雀とと/一ノ瀬うるは","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio37","title":"【第17回】ぶいすぽっ！カフェでちょっとお時間いいですか？","date":"2025-04-17","hosts":"小雀とと/一ノ瀬うるは","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio36","title":"【第16回】ぶいすぽっ！カフェでちょっとお時間いいですか？","date":"2025-04-10","hosts":"白波らむね/千燈ゆうひ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio35","title":"【第15回】ぶいすぽっ！カフェでちょっとお時間いいですか？","date":"2025-04-03","hosts":"白波らむね/千燈ゆうひ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio34","title":"【第14回】ぶいすぽっ！カフェでちょっとお時間いいですか？","date":"2025-03-27","hosts":"胡桃のあ/空澄セナ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio33","title":"【第13回】ぶいすぽっ！カフェでちょっとお時間いいですか？","date":"2025-03-20","hosts":"胡桃のあ/空澄セナ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio32","title":"【第12回】ぶいすぽっ！カフェでちょっとお時間いいですか？","date":"2025-03-13","hosts":"蝶屋はなび/甘結もか","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio31","title":"【第11回】ぶいすぽっ！カフェでちょっとお時間いいですか？","date":"2025-03-06","hosts":"蝶屋はなび/甘結もか","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio30","title":"【第10回】ぶいすぽっ！カフェでちょっとお時間いいですか？","date":"2025-02-27","hosts":"花芽なずな/小森めと","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio29","title":"【第9回】ぶいすぽっ！カフェでちょっとお時間いいですか？","date":"2025-02-20","hosts":"花芽なずな/小森めと","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio28","title":"【第8回】ぶいすぽっ！カフェでちょっとお時間いいですか？","date":"2025-02-13","hosts":"八雲べに/夢野あかり","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio27","title":"【第7回】ぶいすぽっ！カフェでちょっとお時間いいですか？","date":"2025-02-06","hosts":"八雲べに/夢野あかり","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio26","title":"【第6回】ぶいすぽっ！カフェでちょっとお時間いいですか？","date":"2025-01-30","hosts":"橘ひなの/英リサ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio25","title":"【第5回】ぶいすぽっ！カフェでちょっとお時間いいですか？","date":"2025-01-23","hosts":"橘ひなの/英リサ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio24","title":"【第4回】ぶいすぽっ！カフェでちょっとお時間いいですか？","date":"2025-01-16","hosts":"如月れん/神成きゅぴ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio23","title":"【第3回】ぶいすぽっ！カフェでちょっとお時間いいですか？","date":"2025-01-09","hosts":"如月れん/神成きゅぴ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio22","title":"【第2回】ぶいすぽっ！カフェでちょっとお時間いいですか？","date":"2024-12-26","hosts":"藍沢エマ/夜乃くろむ","notes":"公式ニュース news38 より確認"},
  {"url":"https://fc.vspo.jp/gallery/radio21","title":"【第1回】ぶいすぽっ！カフェでちょっとお時間いいですか？","date":"2024-12-19","hosts":"藍沢エマ/夜乃くろむ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio20","title":"【第20回】ぶいすぽっ！ラジオ","date":"2024-12-12","hosts":"神成きゅぴ/八雲べに/甘結もか","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio19","title":"【第19回】ぶいすぽっ！ラジオ","date":"2024-12-05","hosts":"神成きゅぴ/八雲べに/甘結もか","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio18","title":"【第18回】ぶいすぽっ！ラジオ","date":"2024-11-28","hosts":"紡木こかげ/千燈ゆうひ/蝶屋はなび","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio17","title":"【第17回】ぶいすぽっ！ラジオ","date":"2024-11-21","hosts":"紡木こかげ/千燈ゆうひ/蝶屋はなび","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio16","title":"【第16回】ぶいすぽっ！ラジオ","date":"2024-11-14","hosts":"兎咲ミミ/藍沢エマ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio15","title":"【第15回】ぶいすぽっ！ラジオ","date":"2024-11-07","hosts":"兎咲ミミ/藍沢エマ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio14","title":"【第14回】ぶいすぽっ！ラジオ","date":"2024-10-31","hosts":"小雀とと/如月れん/紫宮るな","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio13","title":"【第13回】ぶいすぽっ！ラジオ","date":"2024-10-24","hosts":"小雀とと/如月れん/紫宮るな","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio12","title":"【第12回】ぶいすぽっ！ラジオ","date":"2024-10-17","hosts":"一ノ瀬うるは/小森めと","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio11","title":"【第11回】ぶいすぽっ！ラジオ","date":"2024-10-10","hosts":"一ノ瀬うるは/小森めと","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio10","title":"【第10回】ぶいすぽっ！ラジオ","date":"2024-10-03","hosts":"英リサ/夢野あかり","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio9","title":"【第9回】ぶいすぽっ！ラジオ","date":"2024-09-26","hosts":"英リサ/夢野あかり","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio8","title":"【第8回】ぶいすぽっ！ラジオ","date":"2024-09-19","hosts":"空澄セナ/夜乃くろむ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio7","title":"【第7回】ぶいすぽっ！ラジオ","date":"2024-09-12","hosts":"空澄セナ/夜乃くろむ","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio6","title":"【第6回】ぶいすぽっ！ラジオ","date":"2024-09-05","hosts":"胡桃のあ/猫汰つな","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio5","title":"【第5回】ぶいすぽっ！ラジオ","date":"2024-08-29","hosts":"胡桃のあ/猫汰つな","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio4","title":"【第4回】ぶいすぽっ！ラジオ","date":"2024-08-22","hosts":"橘ひなの/白波らむね","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio3","title":"【第3回】ぶいすぽっ！ラジオ","date":"2024-08-15","hosts":"橘ひなの/白波らむね","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio2","title":"【第2回】ぶいすぽっ！ラジオ","date":"2024-08-08","hosts":"花芽すみれ/花芽なずな","notes":""},
  {"url":"https://fc.vspo.jp/gallery/radio1","title":"【第1回】ぶいすぽっ！ラジオ","date":"2024-08-01","hosts":"花芽すみれ/花芽なずな","notes":""}
];

export function normalizeOfficialUrl(raw) {
  if (typeof raw !== 'string' || raw.length > 2048) return null;
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol !== 'https:' || parsed.hostname.toLowerCase() !== 'fc.vspo.jp' || parsed.username || parsed.password || (parsed.port && parsed.port !== '443')) return null;
    if (!/^\/(?:ja\/|en\/)?gallery\/radio[0-9]+\/?$/.test(parsed.pathname)) return null;
    return `https://fc.vspo.jp${parsed.pathname.replace(/\/$/, '')}`;
  } catch { return null; }
}
export function episodeKey(url) {
  const normalized = normalizeOfficialUrl(url);
  if (!normalized) return null;
  const m = normalized.match(/\/radio([0-9]+)$/);
  return m ? `radio${BigInt(m[1]).toString()}` : null;
}
export function cleanText(value, max = 120) { return typeof value === 'string' ? value.trim().slice(0, max) : ''; }
export function cleanDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return '';
  const ms = Date.parse(`${value}T00:00:00Z`);
  return Number.isFinite(ms) && new Date(ms).toISOString().slice(0, 10) === value ? value : '';
}
export const EDITABLE_FIELDS = ['title', 'date', 'hosts', 'notes'];
export function normalizeUserEdited(raw) {
  if (!Array.isArray(raw)) return [];
  return [...new Set(raw.filter(f => EDITABLE_FIELDS.includes(f)))];
}
export function isProvisionalTitle(title) {
  if (typeof title !== 'string') return false;
  const t = title.trim();
  return /^ラジオ（radio[0-9]+）$/.test(t) || /^第[0-9]+回ラジオ$/.test(t);
}
export function canUpgradeProvisionalTitle(existingTitle, incomingTitle) {
  if (typeof existingTitle !== 'string' || typeof incomingTitle !== 'string') return false;
  const prev = existingTitle.trim();
  const next = incomingTitle.trim();
  if (!next || prev === next || /^ラジオ（radio[0-9]+）$/.test(next)) return false;
  if (/^ラジオ（radio[0-9]+）$/.test(prev)) return true;
  const prevRound = prev.match(/^第([0-9]+)回ラジオ$/);
  if (prevRound) {
    const nextRound = next.match(/^【第([0-9]+)回】(.+)$/);
    return Boolean(nextRound && nextRound[1] === prevRound[1] && nextRound[2].trim().length > 0);
  }
  return false;
}
export function splitOfficialDisplayTitle(rawTitle, rawHosts = '') {
  const titleStr = typeof rawTitle === 'string' ? rawTitle.trim() : '';
  const hostsStr = typeof rawHosts === 'string' ? rawHosts.trim() : '';
  const m = titleStr.match(/^【第\s*([0-9０-９]+)\s*回】([^【】]+?)(?:【([^【】]+)】)?$/);
  if (!m) {
    return {title: cleanText(titleStr, 120), hosts: cleanText(hostsStr, 160), conflict: false};
  }
  const round = m[1].normalize('NFKC');
  const showName = m[2].trim();
  const bracketHosts = m[3] ? m[3].trim() : '';
  if (bracketHosts && hostsStr && bracketHosts !== hostsStr) {
    return {
      title: cleanText(`【第${round}回】${showName}`, 120),
      hosts: cleanText(hostsStr, 160),
      conflict: true,
      bracketHosts
    };
  }
  return {
    title: cleanText(`【第${round}回】${showName}`, 120),
    hosts: cleanText(hostsStr || bracketHosts, 160),
    conflict: false
  };
}
export function normalizeEpisode(candidate, source = 'local') {
  if (!candidate || typeof candidate !== 'object') return null;
  const url = normalizeOfficialUrl(candidate.url);
  if (!url) return null;
  const title = cleanText(candidate.title || `ラジオ（${episodeKey(url)}）`, 120);
  const e = {
    key: episodeKey(url), url, title, date: cleanDate(candidate.date),
    hosts: cleanText(candidate.hosts, 160), notes: cleanText(candidate.notes, 1000),
    favorite: candidate.favorite === true, heard: candidate.heard === true,
    lastOpened: Number.isFinite(candidate.lastOpened) && candidate.lastOpened > 0 ? candidate.lastOpened : 0,
    source: source === 'feed' ? 'feed' : 'local'
  };
  const userEdited = normalizeUserEdited(candidate.userEdited);
  if (userEdited.length) e.userEdited = userEdited;
  return e;
}
export function mergeEntries(current, incoming, source = 'feed') {
  const merged = new Map(current.map(item => [item.key, item]));
  let added = 0, enriched = 0;
  for (const raw of incoming) {
    const next = normalizeEpisode(raw, source);
    if (!next) continue;
    const prev = merged.get(next.key);
    if (!prev) { merged.set(next.key, next); added++; continue; }
    // User-edited fields and private notes always win; fill missing fields and upgrade untouched provisional/legacy values.
    const edited = new Set(normalizeUserEdited(prev.userEdited));
    const changes = {};
    for (const field of ['date', 'hosts']) {
      if (!edited.has(field) && !prev[field] && next[field]) changes[field] = next[field];
    }
    const correction = source === 'feed' ? CONFIRMED_DATE_CORRECTIONS[next.key] : null;
    // A shared catalog may explicitly record prior incorrect dates, but only migrate
    // a known old feed-derived value. An older/stale feed cannot undo this correction.
    const previousDates = source === 'feed' && Array.isArray(raw.dateCorrectionFrom)
      ? raw.dateCorrectionFrom.filter(d => typeof d === 'string' && cleanDate(d) === d && d !== next.date)
      : [];
    const confirmedCorrection = next.date && (
      (correction && prev.date === correction.from && next.date === correction.to)
      || previousDates.includes(prev.date)
    );
    if (confirmedCorrection && prev.source === 'feed' && !edited.has('date')) {
      changes.date = next.date;
    }
    if (!edited.has('title') && next.title) {
      if (/^ラジオ（radio\d+）$/.test(prev.title) && next.title !== prev.title) {
        changes.title = next.title;
      } else if (source === 'feed' && canUpgradeProvisionalTitle(prev.title, next.title)) {
        changes.title = next.title;
      }
    }
    const legacy = source === 'feed' ? LEGACY_CATALOG_DEFAULTS[next.key] : null;
    if (legacy) {
      if (prev.url === legacy.url && next.url && next.url !== prev.url) changes.url = next.url;
      if (!edited.has('title') && prev.title === legacy.title && next.title && next.title !== prev.title) changes.title = next.title;
      if (!edited.has('date') && prev.date === legacy.date && next.date && next.date !== prev.date) changes.date = next.date;
      if (!edited.has('notes') && prev.notes === legacy.notes && next.notes && next.notes !== prev.notes) changes.notes = next.notes;
    }
    if (Object.keys(changes).length) { merged.set(next.key, {...prev, ...changes}); enriched++; }
  }
  return {entries: [...merged.values()], added, enriched};
}
export function applyBackup(currentState, payload, catalog = INITIAL_CATALOG) {
  if (!payload || payload.app !== 'radio-shelf' || payload.version !== 1 || !Array.isArray(payload.entries) || payload.entries.length > 10000) {
    throw new Error('backup format');
  }
  const safe = payload.entries.map(e => normalizeEpisode(e, e?.source)).filter(Boolean);
  const currentEntries = Array.isArray(currentState?.entries) ? currentState.entries : [];
  const merged = mergeEntries(currentEntries, safe, 'local');
  // Import status, notes, and userEdited flags explicitly, then enrich untouched provisional/legacy values against catalog.
  const map = new Map(merged.entries.map(e => [e.key, e]));
  for (const entry of safe) {
    const base = {...map.get(entry.key), ...entry};
    if (!entry.userEdited?.length) delete base.userEdited;
    map.set(entry.key, base);
  }
  const referenceFeed = currentEntries.length ? mergeEntries(catalog, currentEntries, 'feed').entries : catalog;
  const migrated = mergeEntries([...map.values()], referenceFeed, 'feed');
  const prevHidden = Array.isArray(currentState?.hidden) ? currentState.hidden : [];
  const nextHidden = Array.isArray(payload.hidden) ? payload.hidden.filter(k => /^radio\d+$/.test(k)) : [];
  return {
    entries: migrated.entries,
    hidden: [...new Set([...prevHidden, ...nextHidden])],
    importedCount: safe.length
  };
}
export function extractFromAnnouncement(text) {
  const value = typeof text === 'string' ? text.slice(0, 30000) : '';
  const match = value.match(/https:\/\/fc\.vspo\.jp\/(?:ja\/|en\/)?gallery\/radio[0-9]+/i);
  const url = match ? normalizeOfficialUrl(match[0]) : null;
  if (!url) return null;
  const round = value.match(/第\s*([0-9０-９]+)\s*回\s*ラジオ/);
  const date = value.match(/\b(20\d{2})[\/-](\d{1,2})[\/-](\d{1,2})\b/);
  let title = '';
  if (round) title = `第${round[1].normalize('NFKC')}回ラジオ`;
  const parsedDate = date ? cleanDate(`${date[1]}-${date[2].padStart(2, '0')}-${date[3].padStart(2, '0')}`) : '';
  return {url, title, date: parsedDate};
}
// Imports only explicit official radio URLs supplied by the user. Never guesses missing links.
export function extractOfficialRadioLinks(text, limit = 500) {
  if (typeof text !== 'string') return [];
  const matches = text.slice(0, 100000).match(/https:\/\/fc\.vspo\.jp\/(?:ja\/|en\/)?gallery\/radio[0-9]+(?:\/?[?#][^\s<>"']*)?/gi) || [];
  const unique = new Map();
  for (const found of matches) {
    const url = normalizeOfficialUrl(found.replace(/[、。,;!?）\]}>]+$/, ''));
    if (!url) continue;
    const key = episodeKey(url);
    if (!unique.has(key)) unique.set(key, {url, title: `ラジオ（${key}）`, date: '', hosts: '', notes: ''});
    if (unique.size >= limit) break;
  }
  return [...unique.values()];
}

export function filterSort(entries, {filter = 'all', search = '', sort = 'newest'} = {}) {
  const q = search.normalize('NFKC').trim().toLocaleLowerCase('ja');
  const kept = entries.filter(e => {
    if (filter === 'unheard' && e.heard) return false;
    if (filter === 'heard' && !e.heard) return false;
    if (filter === 'favorites' && !e.favorite) return false;
    if (!q) return true;
    return [e.title, e.hosts, e.notes, e.date, e.key].some(v => String(v || '').normalize('NFKC').toLocaleLowerCase('ja').includes(q));
  });
  const compare = (a, b) => {
    if (sort === 'oldest') return (a.date || '').localeCompare(b.date || '') || a.key.localeCompare(b.key);
    if (sort === 'recent') return (b.lastOpened || 0) - (a.lastOpened || 0) || (b.date || '').localeCompare(a.date || '');
    if (sort === 'title') return a.title.localeCompare(b.title, 'ja', {numeric: true});
    return (b.date || '').localeCompare(a.date || '') || b.key.localeCompare(a.key, undefined, {numeric: true});
  };
  return kept.sort(compare);
}
