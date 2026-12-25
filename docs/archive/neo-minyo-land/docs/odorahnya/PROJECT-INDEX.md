# ODORAHNYA — Project Index

- Status: Working index v1.0
- Updated: 2026-11-24
- Monorepo: [bonsai/neo-minyo-land](https://github.com/bonsai/neo-minyo-land)
- Purpose: Keep the dance-related applications, research workstreams, repositories, and decisions connected without conflating their responsibilities.

## 1. Position in MINYO LAND

ODORAHNYA is the dance-motion reconstruction application within the MINYO LAND application ecosystem.

MINYO LAND is a monorepo for independently useful cultural applications. Applications remain independently developable, testable, and deployable; shared data contracts and infrastructure support exchange but must not turn the applications into one tightly coupled product.

See [Apps worldview](../APPS-WORLDVIEW.md).

## 2. Project and repository map

| Project | Location | Purpose / responsibility | Main inputs | Main outputs | Dependency on ODORAHNYA |
|---|---|---|---|---|---|
| **ODORAHNYA** | This monorepo: app entry and `docs/odorahnya/` | Reconstruct folk-dance motion from authorized video, photographs, illustrated sources, and choreography materials | Rights-cleared source media/materials; source metadata; human observations and reference capture | 2D/3D pose; inferred motion hypotheses; confidence, provenance and review records; avatar playback | Core application; owns reconstruction records and their provenance |
| **bondance-test** | MINYO LAND monorepo; app inventory entry | Experiment with VLM-based dance-video comparison and scoring | Dance videos/clips; model and prompt settings; comparison criteria | Comparison outputs, scores and experiment records | None. May evaluate approved examples, but scores are not motion verification |
| **vlm-dance** | [bonsai/vlm-dance](https://github.com/bonsai/vlm-dance) | Research whether VLMs can observe, describe and evaluate dance video reliably | Rights-cleared video; human annotations; timestamps/frame ranges; model and prompt configuration | Structured observations, interpretations, uncertainty and evaluation results | None. Research methods may be reused if compatible; not the canonical motion store |
| **dance-symphony** | [bonsai/dance-symphony](https://github.com/bonsai/dance-symphony) | Interactive audiovisual MVP: body movement influences music, and musical events influence visuals | Webcam pose landmarks and motion features sent over OSC/UDP | Motion-reactive Processing visuals; Pure Data audio; OSC event stream; planned session recording/replay | None. Can optionally consume a suitable motion stream through an adapter |
| **zanzou** | [bonsai/zanzou](https://github.com/bonsai/zanzou) | Real-time dance emphasis and psychedelic pose projection | Camera frames and MediaPipe Pose landmarks | Skeleton tracking, colored motion trails, body ripple/outline effects and projection visuals | None. Visualization may optionally consume approved derived pose data |
 
The names and repository links above are a navigation map, not a claim that all projects currently share code, data, or release dependencies. Inputs and outputs are summarized from the current repository documentation; verify implementation details before designing an integration.

## 3. Inputs, outputs, and integration boundaries

- **ODORAHNYA** accepts source material only after the intended rights and operations are checked. Its outputs distinguish directly observed motion, illustrated poses, inferred motion, and verified motion; estimates must retain uncertainty and provenance.
- **bondance-test** and **vlm-dance** produce evaluation evidence. Their scores or descriptions must never be silently relabelled as verified choreography.
- **dance-symphony** is a live interactive performance system: motion features drive sound and visuals. Its current documented interface is OSC/UDP, not an ODORAHNYA-specific import contract.
- **zanzou** is a live pose-effects/projection application. Its current documented input is camera-based MediaPipe tracking; ODORAHNYA file import is not documented.
- No project is a mandatory runtime dependency of another. Any future exchange should use an explicit, versioned adapter/contract and separately checked source-media permissions.

## 4. Responsibility boundaries

### ODORAHNYA owns

- Source catalogue and provenance for folk-dance materials used in reconstruction.
- Rights and permission status for each intended operation.
- Observed pose/motion extracted from authorized sources.
- Inferred 3D pose, motion hypotheses, confidence, and supporting evidence.
- Tradition-bearer/researcher verification records and alternative regional variants.
- Evaluation of reconstruction quality and avatar playback.
- The intermediate motion representation and its versioned schema, subject to future review.

### bondance-test owns

- VLM comparison/scoring experiments.
- Prompt/model/evaluation configuration and experiment results.
- Evidence about what VLMs can and cannot judge reliably.

It must not silently convert a VLM score into a verified traditional-motion label.

### vlm-dance owns

- General dance-video observation, description, and VLM evaluation research.
- Reusable evaluation methods where licensing and technical compatibility permit.

It is a research neighbor, not the canonical store for ODORAHNYA motion sequences.

### dance-symphony and zanzou own

- Their respective audiovisual expression and visualization experiments.
- Any adapters needed to consume versioned, approved motion exports.

Neither project should become a hidden prerequisite for ODORAHNYA's core reconstruction workflow.

## 5. Research question and target outcome

**Research question:** How far can 2D video, photographs, and illustrated choreography sources support reconstruction of folk-dance movement as machine-readable 3D motion?

Target progression:

1. Catalogue a source and its rights/provenance.
2. Extract 2D body landmarks from authorized video or pose observations from authorized still/illustrated material.
3. Estimate 3D pose and temporal motion, recording uncertainty and alternatives.
4. Validate against suitable reference capture and tradition-bearer review.
5. Replay one complete dance sequence with an avatar.
6. Treat robot retargeting as a later, separate constrained-motion problem.

A smooth animation is not by itself evidence of culturally correct movement.

## 6. Evidence classes — never conflate these

| Class | Meaning |
|---|---|
| `observed_motion` | Motion directly observed in source video |
| `illustrated_pose` | A pose depicted in a photograph, drawing, or choreography source |
| `inferred_motion` | Motion estimated by a model or researcher between observations |
| `verified_motion` | Reviewed by an identified, appropriately authorized tradition-bearer/researcher |
| `alternative_hypothesis` | One of multiple plausible interpretations retained rather than forced into a single answer |

Every derived sequence should retain source reference, timestamp/page/frame where applicable, method/model version, confidence, reviewer status, and transformation history.

## 7. Rights, privacy, and cultural safeguards

- Research the movement, not the identity of the person performing it.
- Do not add face recognition or identity matching.
- Exclude face landmarks by default; retain only motion-relevant body landmarks.
- A skeleton can still be identifying in some contexts; do not claim it is automatically anonymous.
- Track permission separately for viewing, embedding, downloading, pose extraction, research use, ML training, derived-data publication, and commercial use.
- Unknown permission means **HOLD**, not permission.
- Track copyright, performance rights, recording rights, music rights, image rights, database rights, and platform terms separately.
- Preserve regional, group, and historical variants; do not normalize them into one canonical choreography without evidence.

## 8. Current research workstreams and GitHub tracking

| Workstream | Tracking | Purpose |
|---|---|---|
| Initial literature survey | [Issue #45](https://github.com/bonsai/neo-minyo-land/issues/45) | Survey prior work and methods |
| 3D reconstruction accuracy PoC | [Issue #46](https://github.com/bonsai/neo-minyo-land/issues/46) | Compare reconstruction quality under a controlled protocol |
| Illustrated-source reconstruction | [Issue #47](https://github.com/bonsai/neo-minyo-land/issues/47) | Reconstruct pose/motion hypotheses from illustrated materials |
| PoC pipeline implementation | [Issue #48](https://github.com/bonsai/neo-minyo-land/issues/48) | Implement the natural-language PoC pipeline and shared data contract |

Research references:
- [Research roadmap](RESEARCH-ROADMAP.md)
- [UDC 2026 working hypothesis](UDC-WORKING-HYPOTHESIS.md)
- [Initial literature survey](research/LITERATURE-SURVEY-INITIAL.md)
- [PoC pipeline plan](research/POC-PIPELINE-PLAN.md)

The roadmap describes the literature screen as preliminary, not a completed systematic review. Do not treat candidate model names or benchmark results as validated on folk-dance data until the controlled pilot is run.

## 9. Integration rules

1. ODORAHNYA is the owner of its reconstructed motion records and their provenance.
2. Related projects exchange data only through documented, versioned exports or APIs.
3. Do not share source media merely because a derived skeleton is shared; check each permission independently.
4. VLM scores, pose estimates, and tradition-bearer verification remain separate fields.
5. Keep optional visualization or scoring projects out of the critical path for the core reconstruction MVP.
6. Any cross-project integration proposal must state the user need, data exchanged, rights basis, owner, and failure behavior.

## 10. Suggested near-term order

1. Reconcile the app inventory in the monorepo README and [Apps worldview](../APPS-WORLDVIEW.md) so ODORAHNYA's placement and name are consistent.
2. Complete and record the literature/method comparison under Issue #45.
3. Select a rights-cleared pilot dance and document the exact permitted operations.
4. Run the controlled 3D reconstruction PoC under Issue #46.
5. Test illustrated-source reconstruction under Issue #47.
6. Demonstrate one complete avatar-playback sequence.
7. Only then decide which outputs should be consumed by bondance-test, vlm-dance, dance-symphony, or zanzou.

## 11. Maintenance

Update this index whenever:
- an app or repository is added, renamed, split, archived, or changes responsibility;
- an integration or shared data contract is approved;
- a research milestone changes status;
- a rights or privacy rule changes.

For each change, record the date, decision, rationale, affected paths/issues, and whether it is proposed, accepted, or implemented.

This index is a navigation and responsibility map. The linked app READMEs, research documents, issues, and implementation remain the detailed sources of truth for their respective subjects.


## 12. External comparable projects — watchlist (2026-11-24)

These projects are outside Neo MINYO LAND. They are included as deliberately broad comparables: some overlap directly with motion reconstruction, while others are useful adjacent references for robot retargeting, VLM interpretation, scoring, or movement-driven music. They are not dependencies, endorsements, or evidence that the same methods will work on folk dance.

| External project | What it does | Closest MINYO LAND comparison | Why it is worth tracking | Caveat |
|---|---|---|---|---|
| [MotionMind](https://github.com/rohitacharyams/MotionMind) | Converts video into structured 3D body motion (SMPL/SMPL-X), retargets it to VRM avatars, and adds language-model motion interpretation/coaching | ODORAHNYA + vlm-dance | Strong end-to-end reference for video → 3D motion → avatar, with a semantic layer | General human movement; validate dance-specific and cultural accuracy independently |
| [g1-dance](https://github.com/supat-roong/g1-dance) | Converts a person's dance video into motion for a Unitree G1 humanoid in MuJoCo simulation | ODORAHNYA robot-retargeting goal | Direct reference for the later-stage video → motion → humanoid robot pipeline | Simulation-only according to its README; not proof of safe physical-robot execution |
| [MoCapAnything](https://github.com/zhengchengdong/MocapAnything) | Monocular-video motion capture for arbitrary skeletons, with pose/rotation output and a Dance Anything demo | ODORAHNYA | Useful comparison for skeleton-independent motion extraction and retargeting | Repository describes itself as an unofficial reimplementation; verify against the paper and code before relying on results |
| [OpenJustDance](https://github.com/diegoperea20/OpenJustDance) | Turns dance videos into playable choreography and scores webcam performance using pose estimation | bondance-test | Practical reference for time-aligned pose comparison, feedback, and scoring UX | Game scoring is not the same as validating traditional choreography or regional variants |
| [everybodyDance](https://github.com/rtavasso/everybodyDance) | Uses tracked body movement to generate structured, repeatable music in real time | Dance Symphony | Relevant reference for mapping movement features to musical structure rather than only visual effects | Focuses on movement-driven music, not historical dance reconstruction |

### Suggested comparison questions

1. What motion representation is exported (2D landmarks, 3D joints, SMPL, BVH, GLB, VRM, or robot-specific joints)?
2. Does the pipeline preserve timestamps, confidence, missing observations, and source provenance?
3. Can the output be retargeted to a different avatar or skeleton without losing important movement?
4. How are timing, rhythm, repeated motifs, and multi-person formations represented?
5. Does evaluation compare observable movement, or does it make unsupported claims about cultural meaning?
6. What are the compute, model-weight, license, and source-media constraints?

### Initial priority for hands-on review

- **First:** MotionMind and MoCapAnything — compare video-to-3D motion and avatar export.
- **Second:** g1-dance — inspect robot retargeting as a downstream experiment, not part of the first reconstruction MVP.
- **Third:** OpenJustDance — borrow ideas for synchronized comparison and feedback, not its score as a cultural truth label.
- **Fourth:** everybodyDance — compare movement-feature-to-music mappings with Dance Symphony.

Status: candidate watchlist only. No code, model, dataset, or media has been imported into MINYO LAND. Recheck repository activity, licenses, model/data terms, and reproducibility before adoption.
