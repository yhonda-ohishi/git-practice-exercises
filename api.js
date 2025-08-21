// APIモジュール
function getUsers() {
    console.log('ユーザー一覧を取得');
    return [];
}

function createUser(user) {
    console.log('ユーザーを作成: ' + user);
    return { id: 1, name: user };
}

module.exports = { getUsers, createUser };