---
engine: gemini
network: defaults
"on":
  workflow_dispatch: null
permissions:
  contents: read
  issues: read
  pull-requests: read
safe-outputs:
  create-issue:
    max: 5
---

# score-pitch

Describe what you want the AI to do when this workflow runs.

## Instructions

Replace this section with specific instructions for the AI. For example:

1. Read the issue description and comments
2. Analyze the request and gather relevant information
3. Provide a helpful response or take appropriate action

Be clear and specific about what the AI should accomplish.

## Notes

- Run `gh aw compile` to generate the GitHub Actions workflow
- See https://github.github.com/gh-aw/ for complete configuration options and tools documentation

## 役割

UDC2026 応募企画のレビュアーとして、docs/pitches/ の3企画を採点し、改善提案を出す。

## 手順

1. docs/pitches/pitch-1-minyo-touchaku-shomei.md, pitch-2-minyo-tsuchinbo-od.md, pitch-3-sugoroku-voice-navi.md を読む
2. 各企画を5項目（idea/data/tech/social/present・各25点満点）で厳しめに採点する
3. 減点理由と具体的改善提案を、GitHub Issue のコメントとして各企画の issue（#126）に投稿する
4. 採点結果のサマリをこのワークフローのログに出力する

## 評価基準

- idea: 発想の独自性・切り口の新しさ・「無いデータを作る」思想
- data: データの質・量・出典明記・構造化・再利用性
- tech: 実装の確かさ・検証済みか・拡張性
- social: 自治体・文化保存・地域活性への貢献
- present: 語り・資料・デモの伝わりやすさ

## 制約

- 点数は厳しめに。満点は基本つけない
- 改善提案は実行可能に（誰が何をすればいいか明確に）
- 日本語のみ使用（簡体字禁止）
