# Git練習用リポジトリ - 実践的なブランチ戦略

このリポジトリは、実際の開発で使われるGitブランチ戦略とcherry-pickの練習用です。

## ブランチ構成

```
master (初期コミット)
├── main (本番環境)
└── dev (開発環境)
    └── release (リリース準備)
        └── hotfix (緊急修正)
```

## シナリオの流れ

1. **初期分岐**: mainとdevが初期コミットから分岐
2. **開発作業**: devブランチで機能開発
3. **リリース準備**: devからreleaseブランチを作成
4. **継続開発**: devブランチで追加開発
5. **本番デプロイ**: devをmainにマージ
6. **緊急修正**: releaseからhotfixブランチで修正
7. **選択的適用**: hotfixの修正をcherry-pickでmainに適用

## 基本的なGitコマンド

### ブランチ操作
```bash
git branch                    # ブランチ一覧
git checkout -b <branch>      # ブランチ作成＆切り替え
git checkout <branch>         # ブランチ切り替え
git merge <branch>            # ブランチをマージ
```

### 履歴確認
```bash
git log --oneline --graph --all    # 全ブランチの履歴を視覚的に表示
git log --cherry-mark --left-right <branch1>...<branch2>  # cherry-pick済みを確認
```

## cherry-pickの使い方

### 基本構文
```bash
git cherry-pick <commit-hash>
```

### cherry-pick時の命名規則
このリポジトリでは、cherry-pickしたコミットのメッセージに「cherry: 」プレフィックスを付けます：
```bash
# 例: hotfixの修正をmainに適用
git checkout main
git cherry-pick <hotfix-commit>
# コミットメッセージ: "cherry: 緊急修正 - セキュリティパッチ"
```

### cherry-pickの追跡
```bash
# どのコミットがcherry-pick済みか確認
git cherry -v main hotfix

# cherry-pickマークを表示
git log --cherry-mark --left-right main...hotfix
```

## 実践的な使用例

### 1. 緊急修正の選択的適用
```bash
# hotfixブランチの特定の修正のみをmainに適用
git checkout main
git cherry-pick <critical-fix-commit>
```

### 2. リリース前の機能選択
```bash
# 開発中の機能から安定した機能のみをリリースブランチに適用
git checkout release
git cherry-pick <stable-feature-commit>
```

## 練習用ファイル

- `app.js`: メインアプリケーション
- `feature.js`: 機能モジュール
- `config.json`: 設定ファイル
- `security.js`: セキュリティモジュール（hotfix対象）

## Git Flowとの関係

このリポジトリは簡略化されたGit Flowを実践しています：
- **main**: 本番環境（production）
- **dev**: 開発統合ブランチ
- **release**: リリース準備
- **hotfix**: 緊急修正

## 注意事項

- cherry-pickは新しいコミットハッシュを生成します
- 履歴の整合性を保つため、cherry-pickは慎重に使用してください
- チーム開発では、cherry-pick後の情報共有が重要です