// メインアプリケーション
const { feature1, feature2 } = require('./feature');

console.log('アプリケーション開始');

function main() {
    console.log('バージョン: 1.1.0');
    feature1();
    feature2();
}

main();