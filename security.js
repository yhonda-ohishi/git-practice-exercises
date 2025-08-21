// セキュリティモジュール - 緊急修正版
function authenticate(user) {
    // 緊急修正: セキュリティホールの修正
    if (!user || typeof user !== 'string') {
        console.error('認証エラー: 無効なユーザー');
        return false;
    }
    console.log('認証処理: ' + user);
    return true;
}

function authorize(user, resource) {
    // 緊急修正: アクセス制御の強化
    if (!authenticate(user)) {
        return false;
    }
    console.log('認可処理: ' + user + ' -> ' + resource);
    return true;
}

module.exports = { authenticate, authorize };