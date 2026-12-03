import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {
  INITIAL_CATALOG,
  episodeKey,
  normalizeEpisode,
  isProvisionalTitle,
  canUpgradeProvisionalTitle,
  splitOfficialDisplayTitle,
  mergeEntries,
  filterSort,
  applyBackup
} from '../core.js';
import {mergeArchive, validateCatalogIntegrity, validateManualEnrichInputs, parseCliArgs} from '../scripts/import-archive.mjs';
import {syncCatalogFromPublicNews} from '../scripts/sync-public-news.mjs';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const prodCatalogPath = path.join(rootDir, 'catalog.json');
const prodCatalog = JSON.parse(fs.readFileSync(prodCatalogPath, 'utf8'));

test('v1.6: catalog.json が119件以上・URL重複なし・既存118件保持・確認済みradio119が正しいこと', () => {
  assert.ok(prodCatalog.items.length >= 119, '登録件数が119件を下回っています');
  const byKey = new Map(prodCatalog.items.map(item => [episodeKey(item.url), item]));
  assert.equal(byKey.size, prodCatalog.items.length, 'URLキーの重複が存在します');
  for (let n = 1; n <= 119; n++) {
    assert.ok(byKey.has(`radio${n}`), `radio${n} が存在しません`);
  }
  // 既存118件の情報変更なし確認
  for (const initItem of INITIAL_CATALOG) {
    assert.deepEqual(byKey.get(episodeKey(initItem.url)), initItem);
  }
  // 公式ページのスクリーンショットで確認したradio119の正式情報を維持する
  assert.deepEqual(byKey.get('radio119'), {
    url: 'https://fc.vspo.jp/gallery/radio119',
    title: '【第76回】ぶいすぽっ！の雑談部今日も解散できません！',
    date: '2026-11-19',
    hosts: '兎咲ミミ/紡木こかげ',
    notes: ''
  });
  // Service Worker v10 更新確認
  const swSource = fs.readFileSync(path.join(rootDir, 'sw.js'), 'utf8');
  assert.match(swSource, /const\s+CACHE_NAME\s*=\s*'radio-shelf-v10'/);
});

test('v1.6: 手動補完用 workflow_dispatch / CLI 入力値検証（validateManualEnrichInputs）', () => {
  // 全て空なら通常自動同期モード（null）
  assert.equal(validateManualEnrichInputs({url: '', title: '', hosts: ''}), null);

  // URL未指定でタイトルや出演者だけ指定された場合はエラー
  assert.throws(() => validateManualEnrichInputs({url: '', title: '【第76回】番組名'}), /confirmed_url/);
  assert.throws(() => validateManualEnrichInputs({url: '', hosts: '出演者A'}), /confirmed_url/);

  // 不正URL拒否
  assert.throws(() => validateManualEnrichInputs({url: 'https://evil.example/gallery/radio119', title: 'test'}), /confirmed_url/);
  assert.throws(() => validateManualEnrichInputs({url: 'https://fc.vspo.jp/post/news189', title: 'test'}), /confirmed_url/);

  // URLのみで補完内容が空の場合はエラー
  assert.throws(() => validateManualEnrichInputs({url: 'https://fc.vspo.jp/gallery/radio119', title: '', hosts: ''}), /いずれか1つ以上/);

  // タイトル末尾括弧と hosts の不一致はエラー
  assert.throws(
    () => validateManualEnrichInputs({
      url: 'https://fc.vspo.jp/gallery/radio119',
      title: '【第76回】ぶいすぽっ！の雑談部今日も解散できません！【花芽すみれ/橘ひなの】',
      hosts: '別の出演者'
    }),
    /一致しません/
  );

  // 正常な手動補完入力の正規化
  assert.deepEqual(
    validateManualEnrichInputs({
      url: 'https://fc.vspo.jp/gallery/radio119/',
      title: '【第76回】ぶいすぽっ！の雑談部今日も解散できません！【花芽すみれ/橘ひなの】',
      hosts: ''
    }),
    {
      key: 'radio119',
      url: 'https://fc.vspo.jp/gallery/radio119',
      title: '【第76回】ぶいすぽっ！の雑談部今日も解散できません！',
      hosts: '花芽すみれ/橘ひなの',
      date: ''
    }
  );
});

test('v1.6: isProvisionalTitle / canUpgradeProvisionalTitle / splitOfficialDisplayTitle の厳密な判定', () => {
  assert.equal(isProvisionalTitle('第76回ラジオ'), true);
  assert.equal(isProvisionalTitle('ラジオ（radio119）'), true);
  assert.equal(isProvisionalTitle('【第76回】ぶいすぽっ！の雑談部今日も解散できません！'), false);
  assert.equal(isProvisionalTitle('お気に入り回'), false);

  // 同じ回数番号の正式タイトルのみ昇格許可、回数不一致や無関係文字列・逆戻りは拒否
  assert.equal(canUpgradeProvisionalTitle('第76回ラジオ', '【第76回】ぶいすぽっ！の雑談部今日も解散できません！'), true);
  assert.equal(canUpgradeProvisionalTitle('ラジオ（radio119）', '第76回ラジオ'), true);
  assert.equal(canUpgradeProvisionalTitle('ラジオ（radio119）', '【第76回】ぶいすぽっ！の雑談部今日も解散できません！'), true);
  assert.equal(canUpgradeProvisionalTitle('第76回ラジオ', '【第75回】ぶいすぽっ！の雑談部今日も解散できません！'), false);
  assert.equal(canUpgradeProvisionalTitle('第76回ラジオ', 'different'), false);
  assert.equal(canUpgradeProvisionalTitle('【第76回】ぶいすぽっ！の雑談部今日も解散できません！', '第76回ラジオ'), false);

  // 会員一覧の表示タイトルからの自動分離
  assert.deepEqual(
    splitOfficialDisplayTitle('【第76回】ぶいすぽっ！の雑談部今日も解散できません！【花芽すみれ/橘ひなの】'),
    {
      title: '【第76回】ぶいすぽっ！の雑談部今日も解散できません！',
      hosts: '花芽すみれ/橘ひなの',
      conflict: false
    }
  );
  // 末尾括弧と hosts 引数の不一致検知
  assert.equal(
    splitOfficialDisplayTitle('【第76回】ぶいすぽっ！の雑談部今日も解散できません！【花芽すみれ/橘ひなの】', '別の出演者').conflict,
    true
  );
});

test('v1.6: mergeEntries による仮タイトルから正式タイトルへの補完・出演者追加・お気に入り/視聴済み/メモ保持・手動編集保護・冪等性', () => {
  const localState = [
    // 1) 自動登録された仮タイトル「第76回ラジオ」＋お気に入り・視聴済み・メモあり（タイトル・出演者は未編集）
    normalizeEpisode({
      url: 'https://fc.vspo.jp/gallery/radio119',
      title: '第76回ラジオ',
      date: '2026-11-19',
      hosts: '',
      notes: 'とても面白かった回',
      favorite: true,
      heard: true,
      lastOpened: 1763550000000,
      userEdited: ['notes']
    }, 'feed'),
    // 2) ユーザーが意図的にタイトルと出演者を手動編集済み（userEdited で保護）
    normalizeEpisode({
      url: 'https://fc.vspo.jp/gallery/radio120',
      title: '第77回ラジオ',
      date: '2026-11-26',
      hosts: '',
      notes: '手動で仮タイトルのまま固定',
      favorite: true,
      userEdited: ['title', 'hosts', 'notes']
    }, 'feed'),
    // 3) カスタムタイトルに手動変更済み（userEdited 無しの旧データ形式でもカスタム文字列として保護）
    normalizeEpisode({
      url: 'https://fc.vspo.jp/gallery/radio121',
      title: 'マイベスト神回',
      date: '2026-12-03',
      hosts: '自分のメモ表記',
      heard: true
    }, 'local')
  ];
  const hidden = ['radio121'];

  const enrichedFeed = [
    {
      url: 'https://fc.vspo.jp/gallery/radio119',
      title: '【第76回】ぶいすぽっ！の雑談部今日も解散できません！',
      date: '2026-11-19',
      hosts: '花芽すみれ/橘ひなの',
      notes: ''
    },
    {
      url: 'https://fc.vspo.jp/gallery/radio120',
      title: '【第77回】ぶいすぽっ！の雑談部今日も解散できません！',
      date: '2026-11-26',
      hosts: '小森めと/白波らむね',
      notes: ''
    },
    {
      url: 'https://fc.vspo.jp/gallery/radio121',
      title: '【第78回】ぶいすぽっ！の雑談部今日も解散できません！',
      date: '2026-12-03',
      hosts: '胡桃のあ/猫汰つな',
      notes: ''
    }
  ];

  const first = mergeEntries(localState, enrichedFeed, 'feed');
  assert.equal(first.added, 0);
  assert.equal(first.enriched, 1); // radio119 のみ補完され、radio120 / radio121 は手動編集保護により変更なし

  const byKey = new Map(first.entries.map(e => [e.key, e]));

  // radio119: 正式タイトル・出演者が補完され、お気に入り・視聴済み・メモ・lastOpened が保持される
  const r119 = byKey.get('radio119');
  assert.equal(r119.title, '【第76回】ぶいすぽっ！の雑談部今日も解散できません！');
  assert.equal(r119.hosts, '花芽すみれ/橘ひなの');
  assert.equal(r119.notes, 'とても面白かった回');
  assert.equal(r119.favorite, true);
  assert.equal(r119.heard, true);
  assert.equal(r119.lastOpened, 1763550000000);
  assert.deepEqual(r119.userEdited, ['notes']);

  // radio120: userEdited により手動設定値が保護される
  const r120 = byKey.get('radio120');
  assert.equal(r120.title, '第77回ラジオ');
  assert.equal(r120.hosts, '');
  assert.equal(r120.favorite, true);

  // radio121: カスタムタイトル・出演者および非表示設定が保護される
  const r121 = byKey.get('radio121');
  assert.equal(r121.title, 'マイベスト神回');
  assert.equal(r121.hosts, '自分のメモ表記');
  assert.equal(r121.heard, true);
  assert.equal(first.entries.filter(e => !hidden.includes(e.key)).length, 2);

  // 冪等性：2回目以降の同期では added: 0, enriched: 0
  const second = mergeEntries(first.entries, enrichedFeed, 'feed');
  assert.equal(second.added, 0);
  assert.equal(second.enriched, 0);
  assert.deepEqual(second.entries, first.entries);

  // バックアップ互換性検証（v1 JSONバックアップの書き出し→読み込み）
  const backupPayload = {
    app: 'radio-shelf',
    version: 1,
    exportedAt: '2026-11-19T15:00:00.000Z',
    entries: localState,
    hidden
  };
  const restored = applyBackup({entries: first.entries, hidden: []}, backupPayload, enrichedFeed);
  const restoredMap = new Map(restored.entries.map(e => [e.key, e]));
  assert.equal(restoredMap.get('radio119').title, '【第76回】ぶいすぽっ！の雑談部今日も解散できません！');
  assert.equal(restoredMap.get('radio119').hosts, '花芽すみれ/橘ひなの');
  assert.equal(restoredMap.get('radio119').notes, 'とても面白かった回');
  assert.equal(restoredMap.get('radio120').title, '第77回ラジオ');
  assert.equal(restoredMap.get('radio120').hosts, '');
  assert.deepEqual(restored.hidden, ['radio121']);
});

test('v1.6: 会員ページ確認後の手動補完（import-archive.mjs）および次回以降の2段階自動登録・事後補完ライフサイクル', async t => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'vspo-v16-'));
  t.after(() => fs.rmSync(tmp, {recursive: true, force: true}));
  const catalogPath = path.join(tmp, 'catalog.json');
  fs.copyFileSync(prodCatalogPath, catalogPath);
  // 本番radio119は既に正式補完済み。仮登録→正式補完のテストは一時コピーのみ初期状態に戻す。
  const provisionalFixture = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
  const provisional119 = provisionalFixture.items.find(x => episodeKey(x.url) === 'radio119');
  assert.ok(provisional119, 'テスト用のradio119が見つかりません');
  provisional119.title = '第76回ラジオ';
  provisional119.hosts = '';
  fs.writeFileSync(catalogPath, `${JSON.stringify(provisionalFixture, null, 2)}\n`, 'utf8');

  // CLI パーサー検証
  const cli = parseCliArgs(['--url', 'https://fc.vspo.jp/gallery/radio119', '--title', '【第76回】ぶいすぽっ！の雑談部今日も解散できません！【兎咲ミミ/紡木こかげ】', '--write']);
  assert.equal(cli.write, true);
  assert.equal(cli.inlineItem.url, 'https://fc.vspo.jp/gallery/radio119');

  // 1) 会員ページで確認した1行表示タイトルを渡すと、radio119 が正式タイトル＋出演者に補完される（テスト用コピー上で検証）
  const beforeCatalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
  const {catalog: enriched119, summary: sum1} = mergeArchive(beforeCatalog, {items: [cli.inlineItem]});
  assert.equal(sum1.added, 0);
  assert.equal(sum1.enriched, 1);
  assert.equal(sum1.total, beforeCatalog.items.length);
  assert.deepEqual(sum1.conflicts, []);
  assert.equal(validateCatalogIntegrity(beforeCatalog, enriched119), true);

  const item119 = enriched119.items.find(x => episodeKey(x.url) === 'radio119');
  assert.deepEqual(item119, {
    url: 'https://fc.vspo.jp/gallery/radio119',
    title: '【第76回】ぶいすぽっ！の雑談部今日も解散できません！',
    date: '2026-11-19',
    hosts: '兎咲ミミ/紡木こかげ',
    notes: ''
  });

  // 同じ補完を再実行しても冪等（added: 0, enriched: 0）
  const {summary: sumIdempotent} = mergeArchive(enriched119, {items: [cli.inlineItem]});
  assert.equal(sumIdempotent.added, 0);
  assert.equal(sumIdempotent.enriched, 0);
  assert.deepEqual(sumIdempotent.conflicts, []);

  fs.writeFileSync(catalogPath, `${JSON.stringify(enriched119, null, 2)}\n`, 'utf8');

  // 2) 次回以降（radio950 / 第77回）の2段階ライフサイクル：
  //    Step A: 初回発見時は公開NEWSから URL・回数・公開日のみ登録
  const makeList = title => `<!doctype html><html><body><main><a href="https://fc.vspo.jp/post/news950"><p>2026年11月26日</p><p>${title}</p></a></main></body></html>`;
  const stepAFetch = async url => ({
    ok: true,
    status: 200,
    url,
    headers: {get: () => null},
    text: async () => url.endsWith('/post')
      ? makeList('ラジオコンテンツ更新のお知らせ')
      : '<!doctype html><html><body><main><p>NEWS 2026/11/26</p><div class="post-show"><div><p>第77回ラジオを更新しました。</p><p>https://fc.vspo.jp/gallery/radio950</p></div></div></main></body></html>'
  });

  const stepA = await syncCatalogFromPublicNews({
    catalogPath,
    write: true,
    fetchImpl: stepAFetch,
    now: () => new Date('2026-11-26T12:00:00Z')
  });
  assert.equal(stepA.status, 'updated');
  assert.equal(stepA.added, 1);
  assert.equal(stepA.enriched, 0);

  //    Step B: 後日、公開情報源に正式な番組名・出演者が掲載された場合、既存 radio950 を自動補完（enriched: 1）
  const stepBFetch = async url => ({
    ok: true,
    status: 200,
    url,
    headers: {get: () => null},
    text: async () => url.endsWith('/post')
      ? makeList('ラジオ詳細追記のお知らせ')
      : '<!doctype html><html><body><main><p>NEWS 2026/11/26</p><div class="post-show"><div><p>【第77回】ぶいすぽっ！の雑談部今日も解散できません！【小森めと/白波らむね】</p><p>https://fc.vspo.jp/gallery/radio950</p></div></div></main></body></html>'
  });

  const stepB = await syncCatalogFromPublicNews({
    catalogPath,
    write: true,
    fetchImpl: stepBFetch,
    now: () => new Date('2026-11-27T12:00:00Z')
  });
  assert.equal(stepB.status, 'updated');
  assert.equal(stepB.added, 0);
  assert.equal(stepB.enriched, 1);
  assert.deepEqual(stepB.enrichedKeys, ['radio950']);

  const afterStepB = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
  const r950 = afterStepB.items.find(x => episodeKey(x.url) === 'radio950');
  assert.deepEqual(r950, {
    url: 'https://fc.vspo.jp/gallery/radio950',
    title: '【第77回】ぶいすぽっ！の雑談部今日も解散できません！',
    date: '2026-11-26',
    hosts: '小森めと/白波らむね',
    notes: ''
  });

  //    Step C: 再実行時は完全冪等（no_updates）
  const stepC = await syncCatalogFromPublicNews({
    catalogPath,
    write: true,
    fetchImpl: stepBFetch,
    now: () => new Date('2026-11-27T13:00:00Z')
  });
  assert.equal(stepC.status, 'no_updates');
  assert.equal(stepC.added, 0);
  assert.equal(stepC.enriched, 0);
});

test('確認済み第77・78回のカタログ情報と旧日付からの安全な移行', () => {
  const byKey = new Map(prodCatalog.items.map(item => [episodeKey(item.url), item]));
  const corrected = byKey.get('radio120');
  const next = byKey.get('radio121');
  assert.deepEqual(corrected, {
    url: 'https://fc.vspo.jp/gallery/radio120',
    title: '【第77回】ぶいすぽっ！の雑談部今日も解散できません！',
    date: '2026-11-26', hosts: '兎咲ミミ/紡木こかげ', notes: ''
  });
  assert.deepEqual(next, {
    url: 'https://fc.vspo.jp/gallery/radio121',
    title: '【第78回】ぶいすぽっ！の雑談部今日も解散できません！',
    date: '2026-12-03', hosts: '千燈ゆうひ/藍沢エマ', notes: ''
  });

  const provisional = normalizeEpisode({
    url: corrected.url, title: '第77回ラジオ', date: '2026-11-19',
    hosts: '', notes: '個人用メモ', favorite: true, heard: true,
    lastOpened: 1763550000000, userEdited: ['notes']
  }, 'feed');
  const before = [provisional];
  const out = mergeEntries(before, [corrected, next], 'feed');
  assert.equal(out.added, 1);
  assert.equal(out.enriched, 1);
  const migrated = out.entries.find(x => x.key === 'radio120');
  for (const field of ['title', 'date', 'hosts']) assert.equal(migrated[field], corrected[field]);
  for (const field of ['notes', 'favorite', 'heard', 'lastOpened', 'userEdited']) {
    assert.deepEqual(migrated[field], provisional[field]);
  }
  assert.equal(filterSort(out.entries)[0].key, 'radio121');
  assert.equal(mergeEntries(out.entries, [corrected, next], 'feed').enriched, 0);

  // Stale or inconsistent feeds must not revert a confirmed corrected date.
  const stale = {...corrected, title: '第77回ラジオ', date: '2026-11-19', hosts: ''};
  assert.equal(mergeEntries([migrated], [stale], 'feed').entries[0].date, '2026-11-26');

  // Independently edited dates and manually added local dates must not change.
  const changed = {...provisional, userEdited: ['date', 'notes']};
  assert.equal(mergeEntries([changed], [corrected], 'feed').entries[0].date, '2026-11-19');
  assert.equal(mergeEntries([{...provisional, source: 'local'}], [corrected], 'feed').entries[0].date, '2026-11-19');
  assert.equal(mergeEntries([{...provisional, date: '2026-11-25'}], [corrected], 'feed').entries[0].date, '2026-11-25');
  assert.equal(mergeEntries([provisional], [{...corrected, date: '2026-11-27'}], 'feed').entries[0].date, '2026-11-19');
  assert.equal(mergeEntries([provisional], [corrected], 'local').entries[0].date, '2026-11-19');
});

test('旧第77回をバックアップから復元しても確認済み日付・手動状態を保持', () => {
  const corrected = prodCatalog.items.find(x => episodeKey(x.url) === 'radio120');
  const old = normalizeEpisode({
    url: corrected.url, title: '第77回ラジオ', date: '2026-11-19',
    hosts: '', notes: '保存メモ', favorite: true, heard: true,
    userEdited: ['notes']
  }, 'feed');
  const restored = applyBackup({entries: [normalizeEpisode(corrected, 'feed')], hidden: []},
    {app: 'radio-shelf', version: 1, entries: [old], hidden: ['radio120']}, prodCatalog.items);
  const entry = restored.entries.find(x => x.key === 'radio120');
  assert.equal(entry.date, '2026-11-26');
  assert.equal(entry.title, corrected.title);
  assert.equal(entry.hosts, corrected.hosts);
  assert.equal(entry.notes, '保存メモ');
  assert.equal(entry.favorite, true);
  assert.equal(entry.heard, true);
  assert.deepEqual(restored.hidden, ['radio120']);
});

test('旧日付の公式NEWSを再取得しても確認済み第77・78回を上書きしない', async t => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'vspo-corrected-news-'));
  t.after(() => fs.rmSync(tmp, {recursive: true, force: true}));
  const catalogPath = path.join(tmp, 'catalog.json');
  fs.copyFileSync(prodCatalogPath, catalogPath);
  const before = fs.readFileSync(catalogPath, 'utf8');
  const header = 'ラジオコンテンツ更新のお知らせ';
  const list = `<!doctype html><html><body><main>
    <a href="https://fc.vspo.jp/post/news192"><p>2026年12月03日</p><p>${header}</p></a>
    <a href="https://fc.vspo.jp/post/news191"><p>2026年11月19日</p><p>${header}</p></a>
    </main></body></html>`;
  const article = (date, round, key) => `<!doctype html><html><body><main><p>NEWS ${date}</p><div class="post-show"><div><p>第${round}回ラジオを更新しました。</p><p>https://fc.vspo.jp/gallery/${key}</p></div></div></main></body></html>`;
  const pages = {
    'https://fc.vspo.jp/post': list,
    'https://fc.vspo.jp/post/news192': article('2026/12/03', 78, 'radio121'),
    'https://fc.vspo.jp/post/news191': article('2026/11/19', 77, 'radio120')
  };
  const out = await syncCatalogFromPublicNews({
    catalogPath, write: true,
    now: () => new Date('2026-12-04T12:00:00Z'),
    fetchImpl: async url => ({ok: !!pages[url], status: pages[url] ? 200 : 404, url,
      headers: {get: () => null}, text: async () => pages[url] || ''})
  });
  assert.equal(out.status, 'no_updates');
  assert.deepEqual(out.skippedKnown, ['radio121', 'radio120']);
  assert.equal(fs.readFileSync(catalogPath, 'utf8'), before);
});

test('将来の明示的な日付訂正は未編集の共通カタログ由来データだけに反映', () => {
  const base = {url: 'https://fc.vspo.jp/gallery/radio950', title: '第79回ラジオ', date: '2026-12-03', hosts: '', notes: ''};
  const old = normalizeEpisode({...base, heard: true, favorite: true, notes: '保存メモ'}, 'feed');
  const updated = {...base, date: '2026-12-10', dateCorrectionFrom: ['2026-12-03']};
  const merged = mergeEntries([old], [updated], 'feed').entries[0];
  assert.equal(merged.date, '2026-12-10');
  assert.equal(merged.heard, true);
  assert.equal(merged.favorite, true);
  assert.equal(merged.notes, '保存メモ');
  assert.equal(mergeEntries([merged], [base], 'feed').entries[0].date, '2026-12-10');
  assert.equal(mergeEntries([{...old, userEdited: ['date']}], [updated], 'feed').entries[0].date, '2026-12-03');
  assert.equal(mergeEntries([{...old, source: 'local'}], [updated], 'feed').entries[0].date, '2026-12-03');
  assert.equal(mergeEntries([old], [updated], 'local').entries[0].date, '2026-12-03');
  assert.equal(mergeEntries([{...old, date: '2026-12-04'}], [updated], 'feed').entries[0].date, '2026-12-04');
  assert.equal(mergeEntries([old], [{...updated, dateCorrectionFrom: ['2026-12-04']}], 'feed').entries[0].date, '2026-12-03');
  assert.equal(validateCatalogIntegrity(null, {items:[updated]}), true);
  for (const dates of [[], ['2026-12-10'], ['2026-02-30'], ['2026-12-03','2026-12-03'], '2026-12-03']) {
    assert.throws(() => validateCatalogIntegrity(null, {items:[{...updated,dateCorrectionFrom: dates}]}), /dateCorrectionFrom/);
  }
});

test('日付修正済みの仮登録は、旧日付NEWSに正式情報が追記されても安全に補完', async t => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'vspo-future-date-correction-'));
  t.after(() => fs.rmSync(tmp, {recursive: true, force: true}));
  const catalogPath = path.join(tmp, 'catalog.json');
  const key = 'radio950';
  const url = 'https://fc.vspo.jp/gallery/' + key;
  const entry = {url, title:'第79回ラジオ', date:'2026-12-10', dateCorrectionFrom:['2026-12-03'], hosts:'', notes:''};
  fs.writeFileSync(catalogPath, JSON.stringify({version:'test', items:[entry]}));
  const listUrl = 'https://fc.vspo.jp/post', newsUrl = 'https://fc.vspo.jp/post/news950';
  const list = `<!doctype html><html><body><main><a href="${newsUrl}"><p>2026年12月03日</p><p>ラジオ詳細追記のお知らせ</p></a></main></body></html>`;
  const article = `<!doctype html><html><body><main><p>NEWS 2026/12/03</p><div class="post-show"><div><p>【第79回】テスト番組【出演者A/出演者B】</p><p>${url}</p></div></div></main></body></html>`;
  const out = await syncCatalogFromPublicNews({
    catalogPath, write: true,
    now: () => new Date('2026-12-11T12:00:00Z'),
    fetchImpl: async u => ({ok: true,status:200,url:u,headers:{get:()=>null},text:async()=>u===listUrl ? list : article})
  });
  assert.equal(out.enriched, 1);
  const saved = JSON.parse(fs.readFileSync(catalogPath, 'utf8')).items[0];
  assert.equal(saved.date, '2026-12-10');
  assert.deepEqual(saved.dateCorrectionFrom, ['2026-12-03']);
  assert.equal(saved.title, '【第79回】テスト番組');
  assert.equal(saved.hosts, '出演者A/出演者B');
});
