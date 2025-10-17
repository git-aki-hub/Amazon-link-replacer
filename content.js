/**
 * 単一のAmazonリンクから不要なパラメータを削除します。
 * @param {HTMLAnchorElement} link - 処理対象の<a>要素。
 */
function cleanSingleAmazonLink(link) {
  // 既に処理済みの場合は何もしない
  if (link.hasAttribute('data-cleaned')) {
    return;
  }

  // グループ1: ベースURL, グループ2: パス(gp/product または dp), グループ3: 商品ID(ASIN)
  const amazonRefRegex = /^(https:\/\/www\.amazon\.co\.jp)\/(gp|dp)\/product\/([a-zA-Z0-9]{10}).*\/ref=.*/;
  const match = link.href.match(amazonRefRegex);
  const affiliate = 'tag=bookmeter_book_middle_detail_pc_login-22';

  if (match) {
    const originalUrl = link.href;
    // キャプチャしたグループを使い、元のパス形式を維持したURLを再構築します
    const newUrl = `${match[1]}/${match[2]}/${match[3]}/?${affiliate}`;

    if (originalUrl !== newUrl) {
      link.href = newUrl;
      console.log(`Link replaced on hover: ${originalUrl} -> ${newUrl}`);
    }
  }

  // マッチしたかどうかに関わらず、チェック済みとしてマークする
  // これにより、同じリンクに再度マウスオーバーしても無駄なチェックが走らない
  link.setAttribute('data-cleaned', 'true');
}

/**
 * ページ全体でマウスオーバーイベントを監視します（イベントデリゲーション）。
 * @param {MouseEvent} event - マウスイベントオブジェクト。
 */
function handleMouseOver(event) {
  // イベントの発生源が<a>タグ、または<a>タグの子要素であるかを確認
  const link = event.target.closest('a');

  // <a>タグが見つかれば、そのリンクを処理する
  if (link) {
    cleanSingleAmazonLink(link);
  }
}

// ページ全体に対してマウスオーバーイベントリスナーを1つだけ設定
document.addEventListener('mouseover', handleMouseOver);
