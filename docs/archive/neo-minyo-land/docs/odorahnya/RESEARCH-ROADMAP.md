# odorahnya Research Roadmap

## Current status (2026-11-19)

- Initial technical literature screen committed: [LITERATURE-SURVEY-INITIAL.md](research/LITERATURE-SURVEY-INITIAL.md)
- Natural-language PoC pipeline and shared data contract drafted: [POC-PIPELINE-PLAN.md](research/POC-PIPELINE-PLAN.md)
- Implementation follow-up: [Issue #48](https://github.com/bonsai/neo-minyo-land/issues/48)
- Candidate roles identified: VideoPose3D baseline; MotionBERT-Lite and PoseMamba for comparative 3D lifting; BioPose for biomechanical pose; CondMDI for keyframe in-betweening.
- This is an initial screen, not the completed 15-paper / 8-method review.

## Workstreams

### A. Monocular 3D human pose estimation
- Compare 2D-to-3D lifting, video-based temporal models, body-model/mesh methods, and biomechanical constraints.
- Record inputs, outputs, datasets, evaluation protocols, metrics, limitations, code/weights, inference requirements, and licences.
- Prioritize occlusion, clothing, archival video quality, camera motion, and non-standard dance poses.
- Compare a reproducible baseline (VideoPose3D) with MotionBERT-Lite and PoseMamba under the same 2D input and evaluation protocol.

### B. Dance motion reconstruction and retargeting
- Survey dance-specific reconstruction, motion generation, and temporal completion.
- Compare skeleton formats, joint conventions, root trajectory, foot contact, timing, and retargeting.
- Define an intermediate motion representation replayable by an avatar before robot execution.
- Treat robot motion as constrained retargeting, not direct playback of human joint coordinates.

### C. Illustrated-source reconstruction
- Identify dance manuals, illustrated choreography books, photo sequences, museum catalogues, and local archives.
- Extract depicted poses as observations; infer transitions as multiple hypotheses with confidence and provenance.
- Keep observed, inferred, and tradition-bearer-verified motion separate.
- Evaluate CondMDI-like keyframe in-betweening separately from monocular 3D pose estimation.

### D. Rights and provenance
- Catalogue work, performance, recording, music, image, database, and platform rights separately.
- Track viewing, embedding, download, pose extraction, research, ML training, derivative skeleton publication, and commercial use independently.
- Default unknown permissions to HOLD. Record source URL, access date, licence notice, rights holder/contact, evidence, and review status.

### E. Privacy by design
- Do not build face recognition or identity features.
- Exclude face landmarks by default; retain motion-relevant body landmarks.
- Separate source media from derived skeleton sequences; use sequence IDs, not person IDs.
- Document that skeletal motion can still be identifying in some contexts.

## Research matrix

For each paper/model, record citation/DOI/year; task and assumptions; input (single image/video/camera count/calibration); output (2D joints, 3D joints, SMPL/SMPL-X, rotations, motion); temporal context; dataset/domain; metrics/protocol; reported results with dataset/protocol; occlusion/clothing limitations; code/weights/inference requirements; licence/commercial constraints; folk-dance relevance; reproducibility notes.

## Evaluation protocol

1. Capture a rights-cleared folk dance with a reference setup (multi-view or motion capture where feasible).
2. Give only one camera view to the monocular model.
3. Compare reconstructed motion using MPJPE / PA-MPJPE, joint-angle error, foot-contact F1, and temporal error.
4. Stratify by frontal/oblique/side view, resolution, occlusion, frame-rate reduction, and camera movement.
5. Conduct tradition-bearer review for cultural correctness; numerical pose error is not a substitute.
6. Report uncertainty and failure cases, not only averages.

## Seed references

- Guo et al. (2025), Sensors, monocular 3D HPE survey: https://doi.org/10.3390/s25082409
- Neupane et al. (2025), deep 3D HPE survey: https://doi.org/10.1007/s10462-024-11019-3
- Pavllo et al. (2019), VideoPose3D: https://github.com/facebookresearch/VideoPose3D
- Zhu et al. (2023), MotionBERT: https://motionbert.github.io/
- Huang et al. (2025), PoseMamba: https://github.com/nankingjing/PoseMamba
- Koleini et al. (2025), BioPose: https://openaccess.thecvf.com/content/WACV2025/html/Koleini_BioPose_Biomechanically-Accurate_3D_Pose_Estimation_from_Monocular_Videos_WACV_2025_paper.html
- Cohan et al. (2024), CondMDI: https://setarehc.github.io/CondMDI/
- Chen et al. (2025), real-time monocular HPE systematic review: https://doi.org/10.1016/j.neucom.2025.131309

This is a seed list, not a completed systematic review. Verify metadata, protocols, code, weights, and licences before implementation decisions.

## Definition of done

- At least 15 relevant papers/models screened.
- At least 8 methods compared in a structured matrix.
- At least 3 candidate pipelines selected for a controlled pilot.
- Rights-cleared pilot source identified.
- Evaluation protocol and data schema documented.
- Avatar playback demonstrated for one complete dance sequence.
- Open questions and negative results recorded.
