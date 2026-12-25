# odorahnya Literature Survey — Initial Technical Review

更新日: 2026-11-19  
状態: 初回スクリーニング。系統的レビュー完了ではない。

## 1. 結論

最初のPoCでは、次の役割分担を推奨する。

1. **VideoPose3D** — 軽量な2D-to-3D時系列ベースライン。処理系を理解し、評価プロトコルを作る。
2. **MotionBERT-Lite** — 事前学習済みモーション表現を利用する比較候補。汎化性能と入力骨格形式を検証する。
3. **PoseMamba-S/B** — 新しいState Space Model系の比較候補。精度・計算量のバランスを測る。ただしCUDA拡張のビルドが必要で、GPU環境依存が強い。
4. **BioPose** — 生体力学的な関節構造・逆運動学を含む候補。実際の関節位置を重視する後段評価に向くが、コード・重み・ライセンス・実行条件の確認が必要。
5. **CondMDI** — 3D姿勢推定器ではない。図録のキーフレームや疎な姿勢列の間を複数の動作候補で補完する別段階の候補。

**推奨実験順**: VideoPose3Dで入出力と評価を固める → MotionBERT-LiteとPoseMamba-Sを比較 → BioPoseの関節構造補正を検討 → CondMDIでキーフレーム間を補完。

## 2. 手法比較

| 手法 | 主な入力 | 主な出力・役割 | データ・評価 | 実装状況 / 留意点 | odorahnyaでの位置づけ |
|---|---|---|---|---|---|
| VideoPose3D (CVPR 2019) | 2D関節時系列 | 3D関節時系列 | Human3.6M。公式READMEは243フレーム受容野・MPJPE 46.8mm等を報告 | 公式PyTorch実装・事前学習重みあり。古典的で比較基準に適する | **最初のベースライン** |
| MotionBERT (ICCV 2023) | 2D関節時系列。事前学習は不完全・ノイズのある2D観測を利用 | 3D姿勢・モーション表現。下流タスクへ転移 | Human3.6M、AMASS、PoseTrack等。公式Model ZooはH36M fine-tuned 37.2mm MPJPEを掲載 | MotionBERT-Lite 61MB、in-the-wild推論手順あり。AlphaPose等の前処理を前提とする | **軽量比較候補** |
| PoseMamba (AAAI 2025) | 2D関節時系列 | 3D関節時系列 | Human3.6M、MPI-INF-3DHP。公式READMEはH36M 243 frames / detected 2DでPoseMamba-L 38.1mmを掲載 | Apache-2.0リポジトリ。Selective Scan CUDA拡張が必要。公式READMEはPyTorch 1.13.1 + CUDA 11.7を例示 | **新しい有力候補。ただしGPU環境で評価** |
| BioPose (WACV 2025) | 単眼RGB動画 | 生体力学的に整合した3D関節・身体姿勢 | Human3.6M等のベンチマーク | MQ-HMR、NeurIK、2D-informed refinement。コード・重み・ライセンス・実行条件は追加確認 | **関節の解剖学的妥当性を検討** |
| CondMDI (SIGGRAPH 2024) | 疎なキーフレーム・空間制約・テキスト条件 | キーフレーム間の多様なモーション | HumanML3D | 公式コードはMIT。PyTorch/GPUと複数依存関係。HumanML3Dのライセンスも別途確認 | **図録の姿勢間を補完する候補** |
| PoseMamba / MotionBERT以外のTransformer系 | 2D関節時系列 | 3D関節時系列 | 手法・データセット別 | 追加比較対象。結果を同じプロトコルで揃える必要 | 第2ラウンド |
| Diffusion-based 3D HPE | 2D関節・画像・動画 | 可能な3D姿勢仮説の分布 | 論文ごとに異なる | 多峰性・複数候補の表現が可能だが推論コストと評価設計が課題 | 奥行き曖昧な動作の候補保持 |
| SMPL / SMPL-X系HMR | 単眼RGB画像・動画 | 身体メッシュ・関節・形状パラメータ | 3DPW等、手法ごとに異なる | メッシュの見た目と関節位置精度は別。モデル・データライセンス確認が必要 | アバター骨格への橋渡し候補 |

## 3. 重要な一次資料

### VideoPose3D
- Paper: Pavllo et al., CVPR 2019, “3D human pose estimation in video with temporal convolutions and semi-supervised training”
- Paper: https://arxiv.org/abs/1811.11742
- Official code: https://github.com/facebookresearch/VideoPose3D
- 243フレームの時間受容野を使った例でHuman3.6M Protocol 1 MPJPE 46.8mmを報告。
- 2Dキーポイントを入力とするため、2D抽出器の誤差が3D推定へ伝播する。
- まず再現性の高い基準系を作る用途に向く。

### MotionBERT
- Paper: Zhu et al., ICCV 2023, “MotionBERT: A Unified Perspective on Learning Human Motion Representations”
- Project: https://motionbert.github.io/
- Code: https://github.com/Walter0807/MotionBERT
- 2Dの部分観測・ノイズを含むデータから3Dモーション表現を事前学習する考え方。
- 公式READMEのModel ZooにはMotionBERT-Lite 61MB、H36M fine-tuned 37.2mm MPJPEが掲載されている。
- in-the-wild推論手順では2Dキーポイント抽出にAlphaPoseを使用。現在の骨格抽出器との関節定義・正規化の整合が必要。

### PoseMamba
- Paper: Huang et al., AAAI 2025, “PoseMamba: Monocular 3D Human Pose Estimation with Bidirectional Global-Local Spatio-Temporal State Space Model”
- DOI: https://doi.org/10.1609/aaai.v39i4.32401
- Official code: https://github.com/nankingjing/PoseMamba
- Official weights: https://huggingface.co/nankingjings/PoseMamba-weights
- Human3.6M / 243 frames / detected 2Dの公式表ではPoseMamba-S 41.8mm、B 40.8mm、L 38.1mm。別条件・別データの数値と混同しない。
- Selective Scan CUDA拡張を必要とする。CPU-onlyやブラウザー実行の第一候補ではない。

### BioPose
- Paper: Koleini et al., WACV 2025, “BioPose: Biomechanically-Accurate 3D Pose Estimation from Monocular Videos”
- Paper: https://openaccess.thecvf.com/content/WACV2025/papers/Koleini_BioPose_Biomechanically-Accurate_3D_Pose_Estimation_from_Monocular_Videos_WACV_2025_paper.pdf
- 構成: Multi-Query Human Mesh Recovery (MQ-HMR)、Neural Inverse Kinematics (NeurIK)、2D-informed pose refinement。
- SMPLのようなパラメトリック身体モデルが単純化する解剖学的構造を補う狙い。
- 実装・重み・利用条件の確認前にPoC採用を確定しない。

### CondMDI
- Paper: Cohan et al., SIGGRAPH 2024, “Flexible Motion In-betweening with Diffusion Models”
- Project: https://setarehc.github.io/CondMDI/
- Official code: https://github.com/setarehc/diffusion-motion-inbetweening
- MITライセンス（コード）。依存ライブラリ・学習データの利用条件は別確認。
- 任意の密・疎キーフレームや部分的な空間制約に沿って、多様で整合的な動作を生成する。
- **3D姿勢推定器ではない**。図録や写真から抽出した静止姿勢の間を補間する段階で検討する。
- HumanML3Dで学習・評価されているため、民踊への転用可能性は未検証。

## 4. 比較時の落とし穴

1. MPJPEはデータセット、関節定義、2D検出器、入力フレーム数、評価プロトコルで値が変わる。異なる表の数値を単純な順位にしない。
2. 既存ベンチマークは主に一般的な人間動作を対象とし、民踊・着物・扇・集団踊りでの精度を保証しない。
3. 2D検出器の誤差と3D liftingの誤差を分離して測る。可能ならGT 2D入力と推定2D入力の両方で評価する。
4. ルート位置・スケール・カメラ座標系を揃えずに3D座標を比較しない。
5. 関節位置の誤差が小さくても、足接地・重心・拍・文化的な所作が正しいとは限らない。
6. モーション生成器が滑らかな動作を生成しても、それが伝承された振付であることを意味しない。
7. モデルのコードライセンス、重みの利用条件、学習データライセンスを分けて確認する。

## 5. odorahnya向けPoC候補

### Candidate A — 低リスクの再現ベースライン
- 2D Pose extractor → VideoPose3D → 共通骨格形式 → アバター再生
- 目的: データ契約、前処理、座標系、評価指標、再現手順を先に固める。
- 弱点: 古い手法であり、衣装・遮蔽・民踊への汎化は保証されない。

### Candidate B — 精度・計算量比較
- 2D Pose extractor → MotionBERT-Lite / PoseMamba-S → 同一評価コード
- 目的: Transformer/事前学習表現とSSM系の差を同条件で比較。
- 制約: PoseMambaはCUDA拡張の環境構築が必要。16GB RAM・GPUなしのローカル環境ではColab等のGPU実行環境が現実的。
- 最初は推論のみ。民踊データでのfine-tuningは許諾・データ量・計算資源を確認してから。

### Candidate C — 図録からの復元
- 図版姿勢抽出 → キーフレーム骨格 → CondMDI等で複数補間 → 伝承者レビュー → アバター再生
- 目的: 映像がない資料の空白を、複数仮説として可視化する。
- 制約: HumanML3D由来の生成動作が民踊らしさを持つ保証はない。候補生成と伝承者確認を分離する。

### BioPoseの位置づけ
Candidate A/Bと並ぶ比較対象というより、関節の解剖学的整合性を重視する評価・補正候補として別途調査する。導入前にコード、重み、依存関係、ライセンスを確認する。

## 6. 次に実施する作業

- [ ] VideoPose3Dの入出力骨格定義とライセンスを確認する。
- [ ] MotionBERT-Liteの関節定義・推論前処理・重み条件を確認する。
- [ ] PoseMamba-SのColab推論可能性とCUDA依存を検証する。
- [ ] BioPoseの公式コード・重み・ライセンスの有無を確認する。
- [ ] CondMDIの入力骨格形式を調べ、図録姿勢のキーフレーム形式との変換案を作る。
- [ ] 2D入力の共通フォーマットと3D出力の共通フォーマットを定義する。
- [ ] 同一の許諾済み踊りで候補モデルを比較する。
- [ ] 一般ベンチマークと民踊PoCの結果を明確に分けて報告する。

## 7. 未解決の研究課題

- 民踊の足運び・すり足・踏み込み・回転は、一般的なHPEの関節誤差で評価できるか。
- 着物や袖で隠れた手首・肘を、身体構造だけでなく振付の文脈から推定できるか。
- 集団踊りで個人追跡を行わずに、複数人の動作を集合的な空間パターンとして記録できるか。
- 1つの振付に複数の伝承系統がある場合、モデルの出力を単一の「正解」に収束させずに表現できるか。
- 図録の静止姿勢しかない場合、復元できる情報と復元不能な情報の境界はどこか。

## 参考文献・出典

- Guo et al. (2025), Sensors, “A Survey of the State of the Art in Monocular 3D Human Pose Estimation: Methods, Benchmarks, and Challenges.” https://doi.org/10.3390/s25082409
- Neupane et al. (2025), Artificial Intelligence Review, “A survey on deep 3D human pose estimation.” https://doi.org/10.1007/s10462-024-11019-3
- Pavllo et al. (2019), CVPR, “3D human pose estimation in video with temporal convolutions and semi-supervised training.” https://arxiv.org/abs/1811.11742
- Zhu et al. (2023), ICCV, “MotionBERT: A Unified Perspective on Learning Human Motion Representations.” https://motionbert.github.io/
- Huang et al. (2025), AAAI, “PoseMamba.” https://doi.org/10.1609/aaai.v39i4.32401
- Koleini et al. (2025), WACV, “BioPose.” https://openaccess.thecvf.com/content/WACV2025/papers/Koleini_BioPose_Biomechanically-Accurate_3D_Pose_Estimation_from_Monocular_Videos_WACV_2025_paper.pdf
- Cohan et al. (2024), SIGGRAPH, “Flexible Motion In-betweening with Diffusion Models.” https://setarehc.github.io/CondMDI/
- Chen et al. (2025), Neurocomputing, “Real-time human pose estimation and tracking on monocular videos: A systematic literature review.” https://doi.org/10.1016/j.neucom.2025.131309
