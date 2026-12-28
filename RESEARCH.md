# Synthetic Intestine: anatomy and mechanics at a digital workbench

**Research notes, 2026-12-23 · evidence update 2026-12-24** · [Concept and human review gate](./CONCEPT-IDEA.md) · [Nine sources from the supplied survey](#the-nine-embedded-links) · [M0 measurement check](#m0-measurement-check)

**2026-12-24 follow-up:** [MRI slices and 3D anatomy](#mri-slices-and-3d-anatomy) · [Two independent AI reviews](#independent-ai-reviews)

**2026-12-26 follow-up:** [Camera visibility](#would-a-camera-see-the-same-spot) · [Muscle tension](#what-would-determine-muscle-tension) · [Surface stiffness and wall integrity](#surface-stiffness-and-wall-integrity) · [Microscopy](#10-what-microscopy-adds) · [Connected OR readers](./concepts/scene-replay/RESEARCH.md#8-one-review-interface-for-different-machines)

**2026-12-27 follow-up:** [Preoperative scan walkthrough](#preoperative-scan-walkthrough) · [Shared mucosa and inspection camera](#shared-mucosa-and-inspection-camera)

**Purpose: learn from a moving organ at a desk.** Like a physical anatomy model, the workbench lets a researcher examine structures that are normally hidden. Unlike a static model, it can replay a contraction, show what the simulated wall carries and compare alternative explanations under the same starting conditions. It should be useful with no capsule, specimen or live subject present.

A capsule pausing at a fold could reflect a narrowing, weak propulsion or resistance to sliding. A bright patch of dissolved material could reflect poor mixing, water loss or slow uptake. The useful result is a reproducible observation, a competing explanation and a question for later research, not a verdict about a procedure.

**Two cases share the same moving anatomy.** The passive case asks how much load the wall carries and where a dissolved tracer goes. The [active capsule with an enclosed needle](#active-capsule-with-an-enclosed-needle) adds two questions: can we reconstruct orientation relative to the moving wall, and can the evidence distinguish a deposit within tissue from a loss of wall integrity?

| Observation | What it can establish | What remains unknown |
| --- | --- | --- |
| Capsule position and orientation over time | Passage, dwell, reversal and observable rotation in a stated reference frame | Orientation relative to a particular fold unless that fold is tracked too |
| Wall shape, internal and external pressure, capsule reaction | Deformation and contact; constraints on possible tissue stresses | Unique muscle force, tensile strength or tissue injury |
| Independent record of the enclosed mechanism | Which device states were actually observed, and when | Which tissue layers were involved, where material was deposited or whether leakage occurred |
| Dissolved concentration near the lining over time | Local exposure after release and mixing | Mass crossing the epithelium |
| Water balance and independent recovery of the solute | Net fluid movement and, with other losses accounted for, apparent transfer | Exact route through the tissue or delivery to the circulation |

This is a targeted source review, not a systematic review, a clinical protocol or results from a simulation. The source audit below distinguishes the records checked from the interpretations proposed here. Sections [3](#3-wall-mechanics) through [6](#6-wall-integrity) explain the physics; [7](#7-the-first-comparison) describes what could falsify the idea.

## 1. Source audit

The starting document, *A digital GI tract: Where the open anatomical data is, what it will and won't give you* (23 December 2026), is a survey of geometry. Its nine linked papers are not nine independent measurements of living tissue. All nine DOI records and abstracts were checked against Europe PMC. **Text** below means relevant full-text passages were also inspected; **record** means the claim is limited to the publication record or abstract. Release pages, asset headers and label files are separate evidence. The survey refers to a **GI simulation report** that was not in the supplied folder. Its quantitative claims are assessed independently below.

### M0 measurement check

**T-002 · 2026-12-24 · review of page 2, section 4.** The missing report was neither a separate project file nor an attachment or linked target in the survey. The following two open tables independently locate the numbers. They do not establish which sources the missing report used. The original study abstracts were checked for conditions; the numerical rows below were read in the cited reviews, not transcribed from the original full papers.

| Survey claim | Source and measurement conditions | Decision for the workbench |
| --- | --- | --- |
| Jejunal wall thickness 0.9-1.2 mm | [Möller et al., 2025, Table 5](https://pmc.ncbi.nlm.nih.gov/articles/PMC12129437/#T5), Nylund rows, **Jejunum** column: **0.9 mm mean, 0.2 mm SD** at both 8 and 12 MHz. [Nylund et al., 2012, ref. 57](https://pmc.ncbi.nlm.nih.gov/articles/PMC12129437/#B57): 122 healthy adults, overnight fast, transabdominal ultrasound. The 0.9-1.2 mm span compares regional means through the sigmoid colon. | Reject that span as a within-jejunum range. The ultrasound observation is context, not a stress-free wall dimension, five layer thicknesses or a strength measurement. |
| Fasting 0.73 mL/min and fed 3.0 mL/min | [Mudie, Amidon and Amidon, 2010, Table 6](https://pmc.ncbi.nlm.nih.gov/articles/PMC3025274/#T6), **Flow rate - jejunum**, footnote h. Both are means; [the narrative](https://pmc.ncbi.nlm.nih.gov/articles/PMC3025274/#P45) pools the three fasting motor phases. [Kerlin et al., 1982, ref. 93](https://pmc.ncbi.nlm.nih.gov/articles/PMC3025274/#R93): ten healthy volunteers in the study, indicator dilution over 20 cm, six hours fasting followed by a 400 mL, 600 kcal liquid meal. | The pair is traceable as **jejunal luminal flow**, not flow through the wall, a capsule speed or a continuous input for a particular proximal loop. The primary abstract does not give the numeric pair, regional sample sizes or uncertainty on those means. |

**Why keep these out of defaults?** The 8 and 12 MHz entries are two views of the same study, not independent cohorts. A mean flow hides bursts and pauses. [Van Trijp et al., 2021, "Intestinal sample volumes"](https://pmc.ncbi.nlm.nih.gov/articles/PMC8408849/#sec4-6-2-1) summarize estimates from a different literature base of about 2.2 mL/min in fasting jejunum and 10 mL/min in proximal jejunum after a meal. That is not a replication under matched conditions. Nor is the 3 mL/min **imposed** in [Lennernäs et al., 1992, ref. 13](https://pmc.ncbi.nlm.nih.gov/articles/PMC4540729/#CR13) a second measurement of fed flow.

**Disposition:** Keep all of these values as attributed observations only. Do not average unlike studies, allocate the total thickness equally across layers, or use any of these values as a physiological preset. In the first desk exercise, label chosen inputs **synthetic assumptions**. If the missing report becomes available, compare its original locators, sites, study populations, timing and variability before reconsidering that decision. [OQ-04](./SPECIFICATION.md#12-open-questions-carried-forward) remains open for matched geometry, release and state evidence.

### The nine embedded links

| Survey link and scope checked | Finding | What to use it for |
| --- | --- | --- |
| 1. [Mitsuhashi et al., 2009, BodyParts3D](https://doi.org/10.1093/nar/gkn613) · text, construction | One male volunteer's MRI-based model, with segmentation, illustration and editing to supply detail. The paper is not a manifest for a later mesh release. | Secondary orientation reference. A smooth contour is not necessarily an observed boundary. The [archive license](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html), updated 2025-02-27, specifies CC BY 4.0 and attribution. Do not assume this settles terms for other mirrors. |
| 2. [Börner et al., 2025, HuBMAP Human Reference Atlas](https://doi.org/10.1038/s41592-024-02563-5) · text, reference objects | The paper describes HRA **2.0**, including 65 reference objects. The survey cites **2.3** counts. [Release notes](https://humanatlas.io/release-notes/v2.3), object versions, ontology entries and mesh counts are distinct. | Preferred map. Use the two specific objects checked below, not a headline count of structures. |
| 3. [Halle et al., 2017, Open Anatomy Browser](https://doi.org/10.3389/fninf.2017.00022) · text, CT atlases | Primarily a viewer and interoperability paper. The [SPL Abdominal Atlas record](https://www.openanatomy.org/atlas-pages/atlas-spl-abdomen.html) describes a clinical CT, label maps and reconstructions, with 3D Slicer license section B. | Compare a surface to its source slices. One abdomen does not establish population variation or motion. |
| 4. [Spitzer et al., 1996, Visible Human Male](https://doi.org/10.1136/jamia.1996.96236280) · record | This paper covers the male dataset. [NLM](https://www.nlm.nih.gov/research/visible/visible_human.html) documents both donors, cryosections, CT, MRI, public-domain status and removal of the access license in 2019. | Cross-sectional relationships and color in preserved anatomy. Not living tone, perfusion or endoscopic appearance. Not independent validation of a derivative atlas. |
| 5. [Fedorov et al., 2023, NCI Imaging Data Commons](https://doi.org/10.1148/rg.230180) · text, access | A repository and standards paper. The [collection documentation](https://learn.canceridc.dev/data/organization-of-data/files-and-metadata) distinguishes attribution and noncommercial collections. | Locate appropriate scans later. Verify cohort, acquisition, label origin and rights per collection. Public cancer imaging is not a healthy reference cohort. |
| 6. [Wasserthal et al., 2023, TotalSegmentator CT](https://doi.org/10.1148/ryai.230024) · record | The study used **1,204 CT exams and 104 structures**. The [v2.0.1 dataset](https://zenodo.org/records/10047292) lists **1,228 and 117**, CC BY 4.0. Both figures can be correct for different releases. | Coarse abdominal context. The [pinned label map](https://github.com/wasserth/TotalSegmentator/blob/88060518cc3d556fbcf1894d05f1d1e65de52277/totalsegmentator/map_to_binary.py) distinguishes `small_bowel`, `duodenum`, `stomach` and `colon`, not individual jejunal loops or layers. |
| 7. [Akinci D'Antonoli et al., 2025, TotalSegmentator MRI](https://doi.org/10.1148/radiol.241613) · record | Targets 80 structures; the reported internal mean Dice of 0.839 spans the structures. MRI and CT were used in development. | Cross-modality context, not a jejunal wall accuracy score. The survey's sequence-specific duodenal range of 0.43-0.77 needs its own source. |
| 8. [Yu et al., 2022, abdominal CT segmentation](https://doi.org/10.1038/s41598-022-21206-3) · text, results and figures | Mean contrast CT Dice: 0.80 duodenum, 0.89 small bowel, 0.90 large bowel. Clinicians could accept different junction contours for radiation planning. | An excellent warning about intended use: ambiguity tolerable for one decision can locate a capsule in the wrong region for another. |
| 9. [Wang et al., 2023, BowelNet](https://doi.org/10.1109/TMI.2022.3225667) · record | Dice 0.764 duodenum, 0.848 **combined jejunum-ileum**. Variable filling and poorly defined boundaries matter. A skeleton is one learning target. | Does not establish an ordered, continuous lumen with a known inside surface. Different cohorts and labels preclude ranking this against Yu by subtraction. |

Dice measures overlap between regions, not whether the path turns into the wrong adjacent loop. Even perfect agreement on a shared "small bowel" mask would not give the unloaded wall thickness or identify the material law.

### A direct check that changes the survey's conclusion

The statement that **no public dataset distinguishes jejunum from ileum** is too broad. Browne and Schlehlein's HuBMAP **v1.2** objects (2024, CC BY 4.0) are explicit counterexamples for *reference anatomy*. Both [female metadata](https://doi.org/10.48539/hbm784.fbxb.245) and [male metadata](https://doi.org/10.48539/hbm789.xtdk.794) describe a constructed centerline, distance marks and a marked jejunoileal junction. These are not measurements of an individual living subject's current route.

| Direct inspection | Jejunum | Ileum | What the file actually contains |
| --- | --- | --- | --- |
| [Female GLB](https://cdn.humanatlas.io/digital-objects/ref-organ/small-intestine-female/v1.2/assets/3d-vh-f-small-intestine.glb) · [crosswalk](https://cdn.humanatlas.io/digital-objects/ref-organ/small-intestine-female/v1.2/assets/crosswalk.csv) | `VH_F_jejenum` (source spelling) | `VH_F_ileum` | 11 nodes, 9 meshes |
| [Male GLB](https://cdn.humanatlas.io/digital-objects/ref-organ/small-intestine-male/v1.2/assets/3d-vh-m-small-intestine.glb) · [crosswalk](https://cdn.humanatlas.io/digital-objects/ref-organ/small-intestine-male/v1.2/assets/crosswalk.csv) | `VH_M_jejunum` | `VH_M_ileum` | 12 nodes, 10 meshes |

Inspection covered the glTF JSON headers and the published crosswalks, not surface accuracy or watertightness. Both map jejunum to `UBERON:0002115` and ileum to `UBERON:0002116`. Matching on the English spelling alone would miss one. The metadata describes markers; this check did **not** establish a machine-readable centerline suitable for simulation. The two objects depend on Visible Human material. Checking one against its own source is a consistency check, not independent validation.

Nor is path tracing impossible: [Shin et al., 2022, section 2.1](https://pmc.ncbi.nlm.nih.gov/articles/PMC10140652/) describe 30 CT scans, 10 with manually annotated paths and masks and 20 with masks only. They report a day of annotation per path. This is evidence of feasibility and cost, not a guarantee that the data are reusable or that nearby loops are resolved automatically.

**Other leads in the survey.** [AMOS](https://zenodo.org/records/7262581) has 500 CT and 100 MRI scans. Its [15 targets](https://zenodo.org/records/6361922) include the duodenum, not the jejunum or ileum. It cannot independently test their separation. The [archive metadata](https://zenodo.org/api/records/7262581) says CC BY 4.0, whereas the survey says BY-SA; resolve terms for any actual files before reuse. Slicer and format converters are tools, not further evidence. Neither exhibits nor unlicensed anatomical art are measurements.

## 2. Anatomy by scale

**The map answers "where"; the section answers "what happened here."** Connect them by named segment, proximal-to-distal direction, distance from a stated landmark and uncertainty in that distance. A map marker denotes a region, not a precise three-dimensional location in a person. Avoid a false hard boundary at the jejunoileal transition.

- **Duodenum:** the curved, largely retroperitoneal first segment receives gastric contents and biliary and pancreatic secretions. It is not a freely mobile jejunal loop.
- **Jejunum:** begin downstream of the duodenojejunal flexure. Represent curvature, the mesenteric attachment on one side, a variable lumen and prominent circular folds. Describe the side opposite the attachment as well. A circular tube with clamped ends is a comparison case, not normal anatomy.
- **Ileum:** distinct distal context, including terminal ileum and the ileocecal junction. Do not copy the jejunal fold density, transport behavior or muscle timing into this region.

See [OpenStax, Anatomy and Physiology 2e, section 23.5](https://openstax.org/books/anatomy-and-physiology-2e/pages/23-5-the-small-and-large-intestines), [Leeds Histology Guide](https://histology.leeds.ac.uk/home/digestive/small_intestine/) and the measurements below. Use gross anatomy references for landmarks, not as a source for one universal surface area.

### MRI slices and 3D anatomy

**Start with [Zhong et al., Fig. 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC11897216/figure/Fig1/).** Panels A, C and D show the relationship we want: a magnetic resonance enterography (MRE) image, the physician-reviewed outlines and a 3D view of the labeled structures. Keep the original grayscale slices available alongside the 3D surface. A surface made from the bowel label alone hides the surrounding tissue and can make an uncertain boundary look exact.

**Two meanings of muscle matter here.** An abdominal scan can show nearby skeletal muscles, such as the iliopsoas, in the same coordinate system as bowel loops. The thin circular and longitudinal smooth muscle layers *inside the bowel wall* are a different target. A label for the former is not evidence for the latter.

| Source checked 2026-12-24 | What it offers | Best use and limit |
| --- | --- | --- |
| [Zhong et al., 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC11897216/#Sec4) · [Zenodo release](https://zenodo.org/records/13839321), CC BY 4.0, 441.5 MB | The [archive index](https://zenodo.org/records/13839321/preview/A%20comprehensive%20dataset.zip) lists **114 matched NIfTI image and label pairs**. The [two protocols](https://pmc.ncbi.nlm.nih.gov/articles/PMC11897216/#Tab2) report 27 or 29 coronal sections, 4 mm thick, with [1.2 or 1.4 mm in-plane sampling](https://pmc.ncbi.nlm.nih.gov/articles/PMC11897216/#Tab1). | First choice for slice-to-surface comparisons. [Label 2 is duodenum; 3 combines jejunum and ileum](https://pmc.ncbi.nlm.nih.gov/articles/PMC11897216/#Sec5). The cohort had Crohn's disease, included adolescents, and was imaged with bowel filling and suppressed peristalsis. Not a healthy, resting or motion reference. |
| [TotalSegmentator MRI v3.0.0](https://zenodo.org/records/22688334), CC BY 4.0, 15.2 GB | The release reports 1,296 MR images and 50 structures. Its [MRI task labels](https://github.com/wasserth/TotalSegmentator/blob/88060518cc3d556fbcf1894d05f1d1e65de52277/totalsegmentator/map_to_binary.py#L232) include small bowel, duodenum, colon, left/right iliopsoas, deep back muscles, spine and major vessels. These are not the 80 targets of the earlier paper. | Best candidate for **surrounding anatomy**. Select adult abdominal coverage with the relevant labels present in the same exam. Not every exam covers the abdomen. No dedicated mesentery or bowel muscle-layer labels in that task. Check source provenance before reuse. |
| [Lee et al., 2024, example axial slices](https://pmc.ncbi.nlm.nih.gov/articles/PMC11663993/figure/fig0001/) · [UW-Madison release](https://www.kaggle.com/datasets/happyharrycn/uw-madison-gi-tract-image-segmentation-dataset), CC BY-NC-SA 4.0 | [467 scans from 107 people](https://pmc.ncbi.nlm.nih.gov/articles/PMC11663993/), mostly 144 axial slices at 1.5 x 1.5 x 3 mm. The release uses 16-bit PNG slices and CSV contours. | Useful for **changes between days** during radiotherapy, not contractions within a run. Preserve scan grouping, ordering and spacing. Do not assume the original DICOM orientation can be recovered from PNGs alone. Check noncommercial terms. |
| [Van Harten et al., 3D cine MRI](https://pmc.ncbi.nlm.nih.gov/articles/PMC11896920/figure/jmri29571-fig-0001/) · [Video S1](https://pmc.ncbi.nlm.nih.gov/articles/PMC11896920/#jmri29571-supitem-0001) | Fourteen healthy adults and ten adults with Crohn's disease. One 3D volume per second during an 18-second breath hold, covering a **35 mm slab**, not the whole abdomen. Published examples and supplement verified; open access to the raw series was not established. | Use [motion along a segment](https://pmc.ncbi.nlm.nih.gov/articles/PMC11896920/figure/jmri29571-fig-0005/) to think about pauses, direction changes and motion out of plane. Estimated motion of contents is not tracking a specific wall patch or measuring contact force. |

The original leads remain useful for different tasks. [Visible Human](https://www.nlm.nih.gov/research/visible/visible_human.html) is a preserved-anatomy cross-check: the fine color sections are **cryosections**, not MRI. [AMOS labels](https://zenodo.org/records/6361922) do not separate jejunum and ileum. For healthy segment dimensions see [Cronin et al.](https://doi.org/10.1016/j.ejrad.2009.04.066) below. For wall detail, [Kramer et al., 2009](https://doi.org/10.1055/s-0028-1109389) compared specialized high-resolution MRI of mixed human and porcine GI specimens with histology. That shows what a different imaging setup can resolve, not that routine MRE separates our five display layers.

**Recommendation for the build:** preserve the link between a point in a slice, its 3D location and the evidence for its label. For a later, cleared reference case, use [3D Slicer](https://slicer.readthedocs.io/en/latest/user_guide/modules/volumes.html) to inspect the original volume and its matching label map in linked coronal, axial, sagittal and 3D views. Retain orientation, spacing, acquisition state and version. Distinguish acquired planes from interpolated ones. Neither interpolation nor a smooth mesh recovers missing detail. Do not transfer a muscle mask from a different person onto the bowel and present it as a measured relationship.

**Recommendation for evaluation:** keep the synthetic model independent of the reference images. Reserve whole people, including every visit, before tuning. Compare synthetic sections at the same orientation, spacing and filling state against independently reviewed boundaries. Check organ ordering, visible loop caliber and clearances to named landmarks in millimeters; report boundary disagreement and ambiguous loop crossings. Separately test whether a known synthetic patch stays selected when the camera or the bowel moves. Do not score tissue identity, layer thickness, force, tensile strength or absorption against a whole-bowel mask. This review checked publications, release metadata and the MRE file index, not individual clinical volumes. No scans are bundled or required for v1.

### Preoperative scan walkthrough

**[T-079](./BACKLOG.md#t-079-review-criteria) · Future research, not a v1 clinical feature.** A surgeon could explore a reconstruction of **one person's anatomy as imaged**, with the source slices beside it. That is a different claim from locating the same loop at surgery. Even a scan made minutes earlier is not a live surface map. Start with one unambiguously visible stretch, not a complete synthetic replacement for the bowel.

There is a precedent for the view. [Tanabe et al., 2017, results and Video S1](https://pmc.ncbi.nlm.nih.gov/articles/PMC5423330/#upi0005) produced virtual small-bowel views from a specialized CT study, with 10 of 13 cases evaluable. [Furukawa et al., 2025](https://doi.org/10.17235/reed.2024.10405/2024) describe linked CT-derived enteroscopy, curved sections and an unfolded view. Neither establishes that routine scans recover every surface or that these reconstructions match the operative field.

| What the reviewer wants to see | Input needed | What to do when evidence is missing |
| --- | --- | --- |
| Shape and surroundings at scan time | An authorized original 3D MR enterography or suitable existing CT series, not screenshots. Keep source frame IDs, [position, orientation and pixel spacing](https://dicom.nema.org/medical/dicom/current/output/chtml/part03/sect_C.7.6.2.html), slice positions, thickness, units, acquisition times and phase. Record posture, breathing, distension, motion artifacts and coverage. | Review the available slices. Do not infer spatial scale from a display or fill missing planes with generic anatomy. |
| A continuous inside view | Radiologist-reviewed lumen boundaries, outer wall where distinguishable, segment endpoints, ordered centerline and landmarks. Include mesentery, vessels, adjacent loops and relevant findings only where visible. Retain [segmentations linked to source frames](https://dicom.nema.org/medical/dicom/current/output/chtml/part03/sect_A.51.html), corrections, version and uncertain regions. | An outer mask alone allows an exterior view, not a fly-through. Stop at an unresolved gap. [Shin et al., Fig. 3](https://pmc.ncbi.nlm.nih.gov/articles/PMC10134031/figure/F3/) show how a route can cross a wall into an adjacent loop. |
| Actual lining appearance or movement | For color and fine surface detail, matching optical imagery with calibration and independently verified location. For motion, a time-resolved series such as cine MRI or calibrated, spatially located ultrasound with timing and coverage. | Keep unregistered imagery side by side only. A single scan supplies neither motion nor the five teaching layers, villi, muscle activation or tensile strength. Do not apply the generic wave or mechanics as patient data. |
| Correspondence at a later time | Separate, current internal observations with a reviewed spatial and temporal match, checks on independent landmarks and a defined validity interval. Reassess after a change of position, filling or tissue deformation. | Retain the earlier scan as history. Withhold any current overlay when the loop or position is ambiguous, even if the external pose matches. See [the two-room evidence limits](./concepts/scene-replay/RESEARCH.md#why-the-intestine-is-a-hard-test). |

**Why timing matters.** In [Damen et al., 2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC13375926/#tbl1), estimated head-to-foot motion spanned at least 5 mm in half or more of the bowel volume in 17 of 18 radiotherapy cases during 7.5 minutes of MRI. That is not a surgical tolerance. Review takes time too: [Zhong et al., Fig. 2](https://pmc.ncbi.nlm.nih.gov/articles/PMC11897216/figure/Fig2/) report correction work on the order of tens of minutes per case, even with automated assistance. Their coarse small-bowel label is useful for testing orientation, not a verified lumen path. Measure time from acquisition to reviewed display rather than assuming “right before” means current.

**What changes in the workbench.** Reuse the linked views and camera controls, not the [fixed-length route](./src/model/journey.js), circular rings or fold IDs. A separate read-only scan scene would supply the calibrated image volume, reviewed surfaces, allowed path intervals and a mapping from each camera stop to source frames. Label observed, reconstructed and unavailable content separately. Keep the synthetic scene available for comparison but never use it to hide an unsupported interval.

**First evaluation.** Agree on the review task and tolerances with the imaging and surgical reviewers before evaluating a held-out case. Test the [T-079 failure cases](./BACKLOG.md#t-079-review-criteria) on known synthetic geometry first. Any retrospective data needs separate permission, controlled local storage and [de-identification checks](https://dicom.nema.org/medical/dicom/current/output/chtml/part15/chapter_E.html) including image pixels and derived assets. No patient files in Git, Pages or the public viewer. Clinical use or live alignment would need separate intended-use review, validation and approvals.

### From the lumen outward

| What the cutaway should show | Physical role and model boundary |
| --- | --- |
| Contents, mucus and fluid next to the lining | A capsule can be wet without touching tissue. Local fluid can mix, stagnate or move past it. The fluid film affects sliding and how solute reaches the surface. |
| Mucosa: epithelial cells, villi, crypts, lamina propria, muscularis mucosae | A selective living interface. Capillaries and lymphatic vessels are downstream of the epithelial surface. The thin muscle here is distinct from the main propulsive muscle. |
| Submucosa | Connective support with load-bearing fibers. Large folds include mucosa **and** submucosa; they can change clearance and fluid access. |
| Muscularis externa | Inner circular muscle narrows the lumen; outer longitudinal muscle shortens the segment. Both carry passive load as well as generating active tension. |
| Serosa and mesenteric border | Outer covering and asymmetric support. External pressure, sliding against surroundings and longitudinal restraint affect deformation. |

**Scale decides which detail matters.** A fold that changes clearance belongs in the mechanics. Villi influence exchange area and local mixing; microvilli belong to the cell surface, not a second row of large ridges. A magnified inset should say when a structure is illustrative rather than resolved. Use the same wall state for the capsule view, cutaway and external view. Pair each with a timestamp, scale, direction and a readable trace that does not depend on color.

**Two checks for the teardown drawing.** The ridge of a circular fold contains mucosa and submucosa; the main muscle coat does not run up inside that ridge ([Möller et al., small intestine, Fig. 21](https://pmc.ncbi.nlm.nih.gov/articles/PMC12129437/#s3-12)). All layers can move with the organ, but a model that copies the same ridge into all five layers would teach the wrong structure. Also, the five bands seen on ultrasound include interface echoes; they are not the same five parts as the workbench's lining, supporting layer, two muscle layers and outer covering ([Fig. 2](https://pmc.ncbi.nlm.nih.gov/articles/PMC12129437/#F2); [Atkinson et al., 2017](https://pmc.ncbi.nlm.nih.gov/articles/PMC5658311/)).

### Dimensional evidence, not interchangeable defaults

| Observation and source | Interpretation for a synthetic section |
| --- | --- |
| [Nylund et al., 2012](https://doi.org/10.1055/s-0031-1299329): overnight-fasted ultrasound in 122 healthy adults. Mean wall thicknesses **from jejunum through sigmoid colon** spanned 0.9-1.2 mm, with SD at most 0.3 mm. Duodenum 1.6 mm (SD 0.3). | The PDF turns a range of regional means into a jejunal interval. It is neither a distribution of individual jejuna nor a stress-free thickness. Probe frequency, weight and age mattered. |
| [Cronin et al., 2010](https://doi.org/10.1016/j.ejrad.2009.04.066): 65 selected normal MR enterography exams. Jejunal diameter 24.5 mm (SD 4.2); terminal ileum 18.7 mm (SD 3.6). Mean folds per 25 mm: 4.6 versus 1.5. Small-bowel wall reported as 1.5 +/- 0.5 mm. | Useful for a comparable enterography view. Confirm the measurement boundaries before calling a reported diameter the free bore. Do not combine a distended MR diameter and a fasting ultrasound thickness as if acquired simultaneously. |
| [Atkinson et al., 2017](https://doi.org/10.3748/wjg.v23.i38.6931) describe dependence of ultrasound thickness on distension, contraction and measurement boundaries. | For each dimension record modality, segment, distension, muscle state, loading, edges measured and statistic. Disagreement across protocols is not solved by taking the mean. |
| The survey's 500 micrometers is at the low end of the textbook 0.5-1 mm villus illustration. [Corazza et al., 1985](https://doi.org/10.1136/jcp.38.7.765) found distorted villi prevented linear measurement in two control biopsies. [Helander and Fändriks, 2014](https://doi.org/10.3109/00365521.2014.898326) distinguish enlargement by folds from that by villi and microvilli. | Use the scale for orientation, not a universal villus height, effective uptake area or extra wall thickness. Regional morphometry and the permeability convention must agree. |

**Appearance in life:** [Smedsrud et al., 2021, Kvasir-Capsule](https://doi.org/10.1038/s41597-021-00920-z) offers real capsule footage with annotated frames. Compare fold silhouettes, wet reflections, changing lumen opening, obscuration and camera rotation, not just a pink texture. A single moving camera lacks a reliable ruler and confounds camera motion with wall motion. A normal-looking frame is not proof of a healthy proximal jejunum. [Provider terms](https://datasets.simula.no/kvasir-capsule/) specify research/education, citation, and prior written permission for commercial or competition use. No frames are incorporated here.

## 3. Wall mechanics

**A pressure, a force, a stiffness and a strength answer different questions.**

| Quantity | Unit | Meaning |
| --- | --- | --- |
| Transmural pressure | Pa | Lumen pressure minus surrounding pressure, not a direct measurement of muscle force |
| Cross-sectional compliance | Area/Pa | How much the lumen opens per pressure change under stated restraint and tone |
| Stretch and strain | Dimensionless | Length relative to a declared reference; distinguish around the circumference from along the axis |
| Membrane tension | N/m | Force per unit length across a cut, integrated through the thickness |
| Tissue stress | Pa | Internal force per unit area in a specified direction |
| Tangent modulus and ultimate tensile stress | Both Pa | Local slope of a stress-strain curve versus maximum stress in a particular tensile test |
| Resistance to crack growth | J/m² | Energy per new fracture area for a specified test; not determined by a picture or by one modulus |

### What the mechanical literature supports

1. **Human, excised tissue.** [Egorov et al., 2002](https://doi.org/10.1016/S0021-9290%2802%2900084-2) report different axial and transverse responses and attribute much of the bowel's tensile strength to submucosa and muscle. In their transverse small-bowel specimens, the reported maximum stress was 0.9 MPa and destructive strain 140%. These are *endpoints of a strip test*, not a modulus, a normal operating strain, a measured proximal jejunal population limit or a local puncture criterion. [Bourgouin et al., 2012](https://doi.org/10.1007/s11517-012-0964-y) analyzed 43 rapid tensile tests from four fresh and four embalmed human intestines. Preservation altered the response. Forty-three strips do not represent 43 independent people.
2. **Human, living bowel.** [Soffer et al., 1999](https://doi.org/10.1023/A:1026693815029) measured jejunal pressure-volume relations in ten healthy subjects. [Rouillon et al., 1991](https://doi.org/10.1152/ajpgi.1991.261.2.G280) observed changes of proximal jejunal volume at constant pressure in response to distension elsewhere. A local section therefore has inputs from outside its field of view. Neither paper gives a complete, layer-specific material law. A bag's volume is not a local lumen diameter.
3. **Nearby, not interchangeable.** In six people, [Gregersen et al., 1992](https://doi.org/10.1152/ajpgi.1992.263.5.G795) reported different **duodenal** cross-sectional areas at the same bag pressure in different fasting motor phases. [Frøkjaer et al., 2006](https://doi.org/10.1007/s10620-005-9015-y) found nonuniform thickness around the human duodenum and a more circular shape with increased load. These challenge a fixed circular bore but do not calibrate jejunal strength.
4. **Animal evidence for model form.** [Bellini et al., 2011](https://doi.org/10.1016/j.jmbbm.2011.05.030) tested porcine bowel biaxially; averaging specimens masked some directionality. [Sokolis, 2021](https://doi.org/10.3390/bioengineering8030032) found regional variation in rat inflation-extension tests and showed that added material parameters could be redundant. These support testing nonlinear, direction-dependent behavior, not importing animal coefficients into a human reference.
5. **Limits of the evidence.** [Durcan et al., 2024, tables 7-8 and discussion](https://pmc.ncbi.nlm.nih.gov/articles/PMC10901955/) report that only 8% of the small-intestine studies they considered investigated human tissue. Time- and layer-dependent measurements were sparse. [Patel et al., 2022](https://doi.org/10.1016/j.matdes.2022.110576) identify gaps in human data and validation of active muscle models. These are findings within the reviews' coverage, not claims that no other studies exist.

### What "physics" would mean in the first case

**Proposed interpretation, not fitted properties.** Start from a reference configuration, identify which length and thickness were observed under load, and carry uncertainty in residual stress, axial prestretch and external restraint. Track circumferential and axial stretches separately. A plausible passive wall stiffens as fibers become recruited. A held deformation may relax in stress; loading and unloading may differ. If time dependence is not identifiable, compare bounded alternatives rather than assigning a relaxation time by eye.

Muscle activation adds directional stress to this passive response. A simple conceptual balance is `total stress = passive response + active muscle response + constraint stress`. If tissue is approximately volume preserving, a locally uniform thin patch should satisfy `current thickness / reference thickness ~ 1 / (circumferential stretch x axial stretch)`. This is a consistency check, not an assumption that folds, perfused tissue and fluid exchange preserve local thickness.

For a thin, circular, uniformly distended, unsupported cylinder away from contact, `hoop tension ~ transmural pressure x radius` and `mean hoop stress ~ hoop tension / current thickness`. The dimensions are Pa x m = N/m, then N/m divided by m = Pa. This special case checks units and signs. It breaks down at a fold, local contact, collapse, bending or eccentric support. [Gregersen, Kassab and Fung, 2004](https://europepmc.org/article/MED/16783932) explicitly address the noncylindrical case. A pressure trace alone cannot resolve the split between passive tissue and active muscle.

The wall must respond to pressure **and** contact. Fluid and wall forces change the capsule's translation and rotation; displacement of the capsule changes the gap, flow and load in return. Normal contact resists overlap; tangential traction resists sliding. Fluid pressure and shear act on wetted regions. Do not count the same support twice. A dry friction constant or assigned forward velocity would hide the phenomenon under study.

**A useful thought experiment:** two sides of the bowel press equally on a stationary capsule. The vector forces can cancel while both sides carry load. Capsule acceleration alone would suggest no net force, not no contact. For a passive capsule of fixed mass, `mass x acceleration = fluid force + tissue contact force + weight`, including buoyancy in the fluid pressure contribution. Rotation follows the sum of moments about the center of mass. Report the summed compressive load on a sensor separately from the net force driving motion.

### Passive ring check

**2026-12-26 · [One-page result](./review/ring-comparison.pdf) · [offline calculation](./review/ring-comparison.js).** The same radius can accompany different tensions. This check uses an ideal circular membrane, not the enlarged wall in the viewer. Its round input values were chosen for arithmetic checks, not fitted to a person, section or scan.

**One change.** In `uniform-passive-ring` 1.0, start stress-free at radius `R0 = 0.010 m` and hold the axial length at `0.050 m`. The neighbors are uniform. There is no end-cap load, activation, contact, capsule or flow. Subtract outside from inside pressure on a common datum. Both start at 20 Pa; for the two loaded cases only the inside rises to 120 Pa. Between those cases change only hoop stiffness `K`.

The assumed membrane law gives tension `N = K (r/R0 − 1)` in N/m. Equilibrium requires `N = p r` at the **loaded** radius `r`, with pressure difference `p` in Pa. Therefore `r/R0 = 1/(1 − q)` where `q = p R0/K`. Restrict this exercise to `0 ≤ q < 1`. A prescribed loaded radius conflicts with pressure control. Negative pressure differences, collapse and folds need other models.

| Synthetic equilibrium | p (Pa) | K (N/m) | Radius (mm) | Hoop stretch | Tension (N/m) |
| --- | ---: | ---: | ---: | ---: | ---: |
| Equal pressures | 0 | 10 | 10.0000 | 1 | 0 |
| Baseline | 100 | 10 | 11.1111 | 10/9 | 1.1111 |
| Twice the stiffness | 100 | 20 | 10.5263 | 20/19 | 1.0526 |

**Why the second change matters.** Solve a separate control with `K = 20 N/m` and **220 Pa inside, 20 Pa outside**. Both `p` and `K` are twice the baseline, so `q` and radius are unchanged. Tension doubles to 2.2222 N/m. The [test](./tests/ring.test.js) checks these states individually. The paired comparison rejects both changes by name and returns no paired readings. Shape alone cannot identify the load, even for this simple law.

**What the scripted desk can test.** The [intact coordinate measurement](./src/model/teaching.js) follows the outer perimeter at F03 and sums the curved axis between A and B. Between Combined samples 0 and 60, circumference changes from 91.561 to 73.249 mm and axial span from 12.000 to 11.400 mm. Ratios from the unrounded lengths are 0.80 and 0.95. These are not inputs to the pressure calculation. Moving the camera or separating layers does not change them.

**Verification, not physiological validation.** Run `node .\review\ring-comparison.js` for the two independent examples and the rejected pair. The [predeclared tolerance](./PLAN.md#first-mechanical-comparison-for-m2) is `1e-8` on dimensionless ratios. A separate check bisected `K (r/R0 − 1) − p r` over `[R0, 12 R0]` for 60 iterations across 324 combinations of radius, stiffness, outside pressure and `q` from 0 through 0.9. The largest absolute stretch difference was `1.07e-14`. This checks the calculation, not whether the assumed law describes a living wall. The result gives neither a tissue strength nor a muscle activation.

### Linked ring comparison

**2026-12-26 · M2 · [calculation](./src/model/segment.js) · [desktop exercise](./README.md#try-the-calculated-comparison).** Applying the same pressure and imposing the same muscle inputs need not produce the same *local* pressure. Deformation changes the space available to liquid. The resulting pressure changes the wall response and drives liquid between neighboring pockets. This is an illustrative coupled model, not a fitted loop of bowel.

**Inputs and decisions.** `linked-rings` 1.0 has 37 stations at 2 mm spacing. The effective tube is 72 mm long with an unloaded radius `R0 = 0.010 m`. End pockets own half an interval. The reference is stress-free at zero pressure difference; neither the observed shape of a person nor the enlarged wall in the illustration defines it. For each pair, only hoop stiffness `K` changes, from 10 to 20 N/m. The following assumptions make the example reproducible:

1. **Imposed signals.** Over six seconds, `u = sin²(πt/6)`. Applied pressure difference `d` is zero or `100 u` Pa above the outside datum of 20 Pa. When enabled, circular input `A = 2.5 u exp(−0.5 (x / 0.012)²)` N/m varies with reference position `x` in meters from F03. Longitudinal input `Z = 1.5 u` N/m is uniform. These are applied tension terms, not measured activation or prescribed motion.
2. **Equilibrium.** With no end-cap thrust, axial stretch `z = 1 − Z/(10 + S)` balances 10 N/m axial stiffness and `S = 5 N/m` support. Axial tension is `S (1 − z)`. The [hoop balance](./src/model/ring.js) gives `h = (K − A)/(K − p R0)` and `r = R0 h`. Total hoop tension is `K (h − 1) + A = p r`. The signed elastic term is a linear restoring approximation, not a claim about compressive tissue stress or buckling.
3. **Space and pressure.** For reference cell width `w`, `V0 = π R0² w` and current capacity `C = V0 z h²`. Start with liquid `V = V0/2` or zero. Use `p = d + 300 Pa × max(0, (V − C/2)/V0)`. This one-sided compliance represents slack space, not a calibrated gas law. Bisect the local pressure residual between `d` and the pressure estimated at the uncorrected shape. Reject an unsupported branch, pressure residual above `1e-7` Pa or insufficient capacity. Free volume is `C − V`; unobserved volume is not zero.
4. **Liquid update.** Across each interior face move `π R0² M (p_left − p_right) Δt / Δx` cubic meters, with assumed mobility `M = 6e-8 m²/(Pa·s)` in reference coordinates. Equal and opposite updates conserve liquid. Both ends are sealed; there is no secretion, absorption or tracer. At each 0.01 s step, check nonnegative amounts and the total, then solve again with the updated amounts. Five steps separate displayed frames. The initial half fill contains **11.310 mL** in the full segment. Returning the drive to zero does not instantly undo redistribution.
5. **Display.** Interpolate the solved hoop ratios to the 0.5 mm display grid and apply the uniform axial ratio to the curved reference axis. The [landmark test](./tests/segment.test.js) checks the rendered mapping at all five named rings. Only ratios transfer. Display gaps, layer spacing, and the old illustrative amber fill are not solver inputs. The strip shows effective pocket occupancy, not the fluid surface or tissue wetting.

**Reference observations, F03 at 3.00 s.** All rows have the same applied 100 Pa. Compare stiffness within a condition; changing the inputs or fill creates a separate experiment.

| Condition | K (N/m) | Local p (Pa) | Hoop stretch | Axial stretch | Hoop tension (N/m) | Axial tension (N/m) | Pocket liquid (mL) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Passive, half full | 10 | 100.0 | 1.1111 | 1.0000 | 1.111 | 0.000 | 0.314 |
| Passive, half full | 20 | 100.0 | 1.0526 | 1.0000 | 1.053 | 0.000 | 0.314 |
| Both inputs, half full | 10 | 139.1 | 0.8712 | 0.9000 | 1.212 | 0.500 | 0.297 |
| Both inputs, half full | 20 | 127.6 | 0.9346 | 0.9000 | 1.192 | 0.500 | 0.305 |
| Both inputs, dry | 10 | 100.0 | 0.8333 | 0.9000 | 0.833 | 0.500 | 0 |
| Both inputs, dry | 20 | 100.0 | 0.9211 | 0.9000 | 0.921 | 0.500 | 0 |

The more compliant ring expands more under passive load and narrows more under the combined drives at F03. With both inputs on, liquid opposes narrowing relative to the dry control. The stiffer run can have a larger radius **and** lower tension because its local pressure is lower. Neither result ranks the strengths of the five layers.

#### Numerical challenge

Run `node .\review\segment-check.js`. The [audit](./review/segment-check.js) checks 16 pairs: both independent drive switches, two applied loads and two fills, each at both stiffnesses. Compare all 121 times and 37 common stations. Fill fraction, not the amount in a cell of changing width, is the comparable quantity. The maximum absolute differences below are against the 2 mm, 0.01 s run.

| Refinement | Hoop stretch | Pressure (Pa) | Hoop tension (N/m) | Fill fraction |
| --- | ---: | ---: | ---: | ---: |
| Time only, 0.005 s | 0.0000211 | 0.0191 | 0.000211 | 0.000133 |
| Space only, 1 mm | 0.0015042 | 1.3587 | 0.015042 | 0.011061 |
| Both | 0.0014959 | 1.3512 | 0.014959 | 0.011154 |
| [Predeclared limit](./PLAN.md#m2-implementation-decisions-2026-12-26) | 0.002 | 2 | 0.025 | 0.02 |

Axial stretch and axial tension differences were zero, as expected for the spatially uniform algebraic restraint. Every reported difference passed. The greatest observed liquid drift at output times on the base grid was `7.11e-15` mL; dry runs stayed at zero. The no-drive equilibrium did not drift. A missing pressure at 3.00 s leaves 2.95 s available but withholds 3.00–6.00 s: subsequent volumes depend on the missing update. A separate capacity failure test also preserves only the valid prefix.

**Sensitivity, not certainty.** With both drives and initial half fill, changing axial support to 0, 5 and 20 N/m gives peak F03 axial stretches 0.85, 0.90 and 0.95, and baseline hoop stretches 0.8761, 0.8712 and 0.8665. No grid or support comparison against the nominal case reversed the stiffness ordering with both hoop differences above 0.002 in magnitude. Smaller differences are unresolved by this check. The effect of restraint exceeds the discretization change at this example; restraint matters to interpretation.

**Independent evidence still missing (OQ-05 / T-070).** The [human and animal records](#what-would-determine-muscle-tension) do not provide an eligible held-out series for this example. The human jejunal records lack a matched combination of local geometry, inside and outside pressure, axial restraint, passive reference and uncertainty. Human duodenal observations and animal results are different populations or regions. No active/passive split, pressure response or contact prediction has been validated in people.

## 4. Muscle, fluid and capsule motion

**Do not put the intestine on a metronome.** Electrical slow waves organize opportunities for contraction. Neural input, muscle state and load influence the resulting motion. Local mixing contractions can shuttle contents back and forth; a traveling narrowing can propel them. During fasting, the migrating motor complex (MMC) alternates relative quiescence, irregular activity and organized bursts. After a meal, mixing and propagating events can coexist. [Sanders, 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC7035145/) explains the pacemaker role of interstitial cells of Cajal.

| Evidence | What it rules out |
| --- | --- |
| [Kerlin and Phillips, 1982, motility](https://europepmc.org/article/MED/6277722): in 11 people, rhythmic contractions **during activity fronts** declined distally, from 12.5 to 10.5 cycles/min in jejunal recordings and 10.0 to 8.6 in terminal ileal recordings. | The survey's 10-12 proximal and 8-9 distal shorthand is not a continuous contraction schedule, a force or a verified duodenal-to-ileal prescription. |
| [Baker et al., 2019, tables 1-2](https://pmc.ncbi.nlm.nih.gov/articles/PMC6326202/): 23 phase III complexes in eight controls. Mean contractile frequency 10.92 cycles/min; the complex moved 4.20 cm/min within clusters. Individual forward contractions moved at 2.35 cm/**second**. Some coupled events went backward. | The front of a burst, an individual squeeze, fluid velocity and capsule velocity are four different things. A simulated wave can have the right frequency and still transport the capsule incorrectly. |
| [Alcala-Gonzalez et al., 2021](https://doi.org/10.1111/nmo.14240): high-resolution jejunal recordings in 18 healthy adults before and after a meal. Phase III complexes moved at 7 +/- 3 cm/min; individual contractions at 75 +/- 37 cm/min. Nonpropagated activity increased after the meal. | Do not average incompatible sensor spacing, region, phase definitions or event selection across studies. A mixing-dominant case is not a complete model of feeding. |
| [Nylund et al., 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9507588/): one-minute ultrasound observations could include no visible movement even during fasting in healthy volunteers. The study preferentially selected active loops. | A short quiet record need not mean an immobile gut. Count the same events over the same observation window before comparing ultrasound and manometry. |
| [Kerlin et al., 1982, flow](https://europepmc.org/article/MED/7060888): simultaneous flow and motility in ten volunteers. Activity fronts accounted for about half the fasting flow in less than one-third of recording time. Post-meal flow fluctuated. | [The published jejunal means](#m0-measurement-check) are not a time history. Neither a constant flow nor a perfusion apparatus setting reproduces the observed intermittency. |
| [Mudie et al., 2014](https://doi.org/10.1021/mp500210c): MRI in 12 fasted volunteers found a mean **43 mL in the entire small bowel** at rest. Water was distributed in pockets, changing after a drink. [Lindahl et al., 1997](https://doi.org/10.1023/A:1012107801889) found variation in fasted upper jejunal fluid chemistry, including within individuals. | Do not fill every loop uniformly or put a whole-bowel volume into one segment. Record wetting, gas or void assumptions, viscosity, pH, osmolality and release state separately. |
| [Nandhra et al., 2023](https://doi.org/10.3390/jcm12165272): 17 studies reported small-intestinal transit, with study estimates spanning **3.3-7 h**. [Sulaiman et al., 2022](https://doi.org/10.3390/pharmaceutics14020270) tracked a coated capsule in ten volunteers by MRI at 45-minute intervals; loss of capsule integrity was seen in eight. | Four hours is context, not the dwell time at a fold or an individual's prediction interval. Capsule opening, release of dissolved material and uptake are distinct events. Imaging intervals bound timing precision. |

### What does the capsule feel?

[Ahluwalia et al., 1994](https://doi.org/10.1136/gut.35.5.625) recorded pressure and downstream **traction** in 19 healthy volunteers. Traction events could accompany stationary as well as propagating contractions. [Francisco et al., 2016](https://doi.org/10.1109/TBME.2015.2479607) measured a different quantity: wall **contact force per axial length** on a sensor. The reported human mean was 0.18 +/- 0.33 N/cm (five participants), compared with 1.20 +/- 0.08 N/cm in four porcine tests. Neither is a pressure, a strength or a universal force on a free capsule. The small human sample and sensor conditions matter.

[Terry et al., 2011](https://doi.org/10.1115/1.4005168) separated pressure, force, friction and adhesion in a preliminary single-animal study. This is a useful measurement distinction, not a human coefficient of friction. For any comparison specify the sensor footprint, axial normalization, orientation, sampling and filtering. The size **000** example on page 3 of the PDF is a scale suggestion, not a verified device. Dimensions, shell behavior, mass, buoyancy, surface condition and release history need their own provenance.

### Passive capsule controls

**2026-12-26 · [Offline arithmetic checks](./review/passive-capsule.js), not a motion model.** `passive-clearance` 1.0 is a sealed, inert synthetic spherocylinder at rest on the centerline of a straight test tube. All dimensions, mass and imposed loads are test choices, not measurements of a product, a patient or suitable operating conditions. The viewing camera is unrelated to this body.

For T-031, hold the object coaxial at the F03 reference position. Use the uniform passive radius ratio from M2, not the enlarged display. Introduce a triangular annular ridge for the clearance check only: each half is a conical frustum. Scale both the unloaded throat and the rest of the bore by the same hoop ratio. **This is prescribed geometry at a fold**, not a local equilibrium law there. The circular barrel spans the throat, so its radial gap at the throat is the minimum for this centered case. Tilt, eccentricity and active nonuniform shapes are outside this check.

Subtract the solid volume (cylinder plus two hemispheres) once. Start half full **after** exclusion, keeping 10.877241 mL of liquid in both snapshots. This inventory is not the previous no-body run's 11.310 mL. A separate 50,000-slice midpoint sum agreed with the analytic bore and solid volumes to within `1e-6` mL.

For T-032/033, at 100 Pa the example still has a positive gap and zero direct contact. A separate geometric control narrows the test throat until the surfaces coincide. Treat gaps within `1e-12` m as geometric touch, not a measured load. Reject overlap rather than assigning a force. Opposing **imposed** 1 mN loads give 2 mN summed compression but zero net force. An asymmetric check verifies the opposite net reaction on the wall. No reaction magnitude is derived from a material law, no tracer is released and no trajectory, wall feedback or transit time has been calculated.

## 5. What crosses an intact wall

**Osmosis is net water movement driven by differences in water chemical potential across a selective barrier.** It does not draw a capsule through the wall. An osmotic mechanism *inside* a capsule, if one were later studied, would affect its release, not prove tissue uptake.

The path to follow is: **capsule inventory → released material → dissolved, available solute → fluid next to mucus → epithelium → tissue → possible vascular or lymphatic removal**. Some material may remain undissolved, bind, degrade, return to the lumen or leave downstream. A local model should stop at its declared receiving compartment.

1. **Water.** In a simplified passive membrane balance, define positive flux from lumen to tissue and differences as lumen minus tissue. Then `Jv = Lp (delta p - sum_i sigma_i delta pi_i)`. Here `Jv` is volume per area per time (m/s), `Lp` hydraulic permeability (m/Pa/s), `delta p` the hydrostatic difference, `delta pi_i` the osmotic pressure difference of solute *i*, and `sigma_i` its reflection coefficient. A higher effective luminal osmotic pressure opposes outward water movement. The relevant pressures are at the barrier, not automatically the pressure across the entire bowel wall. This [Kedem-Katchalsky framework, 1958](https://europepmc.org/article/MED/13522722) is a limiting model, not a measured coefficient set for a living jejunum.
2. **Solute.** For an ideal passive neutral tracer with consistent concentration references, start with `Js = Ps (C_lumen_surface - C_tissue)` in mol/m²/s. `Ps` is permeability in m/s. A separately justified solvent-drag contribution can couple solute and water. Do not infer that every solute follows water. Charge, partitioning, saturation and active transport need different evidence. For example, sodium-coupled glucose entry and basolateral exit can establish gradients that move water even when bulk concentrations appear similar. See [Fordtran et al., 1968](https://doi.org/10.1172/JCI105781) and [Koepsell, 2020](https://doi.org/10.1007/s00424-020-02439-5).
3. **Selectivity.** Passage through cells, passage between cells, transporter-mediated uptake and efflux are not one route. Mucus, enzymes, unstirred fluid, the epithelium and downstream clearance can each limit observed transfer. [Lundquist and Artursson, 2016](https://doi.org/10.1016/j.addr.2016.07.007) review these barriers. [Horowitz et al., 2023](https://doi.org/10.1038/s41575-023-00766-3) distinguish regulated junctional pathways from loss of epithelial integrity.
4. **Area.** Compute transfer over the accessible wetted surface and over time. An effective permeability inferred using the gross cylindrical area already reflects that convention and the study's mixing conditions. Multiplying it by an explicit villus multiplier again can count the same effect twice. [Olivares-Morales et al., 2015, methods and Eq. 6](https://pmc.ncbi.nlm.nih.gov/articles/PMC4540729/) compare area conventions and water-corrected measurements. Use **either** a compatible effective coefficient and reference area **or** an independently supported local coefficient with resolved geometry.

### A human counterexample and a check anyone can do

[Lennernäs, Ahrenstedt and Ungell, 1994](https://doi.org/10.1111/j.1365-2125.1994.tb04309.x) studied eight healthy volunteers. Net water flux changed from secretion to absorption, reported as **+1.2 to -3.7 mL per hour per cm** in their sign convention, the reverse of the one above. That is flow per length of bowel, not flux per area: a comparison requires integrating `Jv` over the wetted area and dividing by segment length. They found no significant group change in the permeability of the three compounds, despite individual variability. This is not proof of zero coupling for every solute. [Fine et al., 1995](https://europepmc.org/article/MED/7698614) found an apparent permeability **ratio** changed with perfusion flow. Water crossing the lining and liquid flowing along it are different variables.

**Illustration, not physiological data:** a closed pocket contains 100 arbitrary tracer units in 10 mL. If only water leaves and 8 mL remain, concentration rises from 10 to 12.5 units/mL. The wall has taken up **zero** tracer. Conversely, if 20 tracer units also leave the lumen, concentration is still 10 units/mL. The same concentration can conceal a mass change. That missing mass cannot be called absorption until other destinations are accounted for.

For an open segment compare inflowing and outflowing **amount per time**, not concentration alone. Track upstream reflux too. [Lennernäs et al., 1992](https://doi.org/10.1023/A:1015888813741) illustrate repeated regional measurements, marker recovery and the difference between luminal and plasma estimates. [Helman and Barbezat, 1978](https://doi.org/10.1136/gut.19.2.155) address a nonabsorbed volume marker. These are evidence for measurement logic, not data for an unspecified formulation.

## 6. Wall integrity

The surgical-puncture question concerns a **change in the continuity of tissue**. It is not the high end of a slider labeled "absorption." Three distinctions are essential:

| State or event | Physics and physiology | What would count as evidence |
| --- | --- | --- |
| Intact wall under contact | Reversible indentation, stretching, fluid displacement, sliding and time-dependent recovery can all alter the view. | Synchronized deformation and load, plus independent evidence of integrity. A shape returning to normal does not by itself establish that the barrier remained intact. |
| Local loss of continuity or a deposit within tissue | Local irreversible damage and separation involve energy dissipation, fiber direction, prestress, loading history and interfaces between layers. Material already in tissue has a different starting compartment; it can remain local, move back or be cleared. | Independent evidence of tissue state and where material ended up. Neither luminal disappearance nor a change in stiffness identifies the layer reached. |
| Full-thickness communication | A continuous route through the wall would allow pressure-driven leakage outside the bowel. This is an adverse integrity outcome, not successful absorption. An epithelial defect alone does not prove such a connection. | An independently adjudicated integrity and leakage endpoint, distinct from uptake or a blood measurement. |

### Active capsule with an enclosed needle

**Active describes the internal mechanism, not necessarily locomotion or steering.** The bowel may still carry, turn and compress the capsule. The question of whether a needle crosses the main muscle layers or the entire wall belongs in the research record as an outcome to establish independently, not a prerequisite for delivery.

**Orientation has more than one meaning.** A reviewer needs to distinguish the following observations at the same time:

| View | What to distinguish | When the answer is unknown |
| --- | --- | --- |
| Body view | Where the capsule is, which way its long axis points and whether it has rolled about that axis | A center point or direction of travel does not identify roll. A round housing can look unchanged as it turns. |
| Tissue-following cutaway | Whether the same patch of lining remains beside the capsule, or a fold slides, flattens or turns | A nearby point in the image may belong to a different fold a moment later. A fixed anatomical map cannot resolve this. |
| Device record | Orientation and containment of the enclosed needle, distinguished from the housing and the camera's view | Without independent evidence of how the component relates to the housing, its direction or state cannot be read from the camera alone. |

The distinction is observable in real tracking research. [Worsøe et al., 2011](https://pmc.ncbi.nlm.nih.gov/articles/PMC3295650/) studied eight healthy participants, reporting three position coordinates and two angles for a magnetic marker. They noted that motion of the intestine itself affects the readings. Tracking the marker's axis does not resolve roll about that axis or follow a particular tissue patch. [Zeising et al., 2022](https://doi.org/10.3390/diagnostics12061333) evaluated orientation along a curved **laboratory model**. Its tracking performance is not evidence of orientation against contracting human tissue. Neither study establishes a needle-use orientation.

**Which muscle, and what counts as crossing the wall?** The thin muscularis mucosae lies within the mucosa. The main muscle coat, the muscularis externa, has inner circular and outer longitudinal layers. In the jejunum the outer covering is the serosa. Evidence of involvement of one muscle layer does not prove involvement of the other, and muscle involvement alone does not establish a full-thickness defect. A deposit within the wall is *intramural*. A defect through the entire wall is a *perforation* with potential for leakage and peritonitis ([Jones et al., 2025](https://europepmc.org/article/MED/30725909)). A defect and observable leakage are separate findings; failure to observe leakage does not exclude a defect.

**What can be learned about strength?** Compare the visible deformation, recovery and load history with the [passive wall evidence](#3-wall-mechanics). Circular contraction, longitudinal shortening and unfolding can change the same patch's apparent thickness without changing the underlying tissue's strength. Two walls with similar reversible stiffness need not resist local damage equally. Even a confirmed tissue event would describe that particular loading history, not establish a universal strength for living bowel.

Work done on a deforming patch can be stored elastically, dissipated through sliding and time-dependent deformation, or consumed in irreversible damage. A drop in measured force might indicate slip or relaxation rather than loss of integrity. [Yamamoto et al., 2024](https://doi.org/10.1007/s11548-023-03026-6) measured elasticity and tearing energy separately in **porcine duodenum**. A correlation in that preparation is not a rule for living human jejunum. Converting the strip-test stress in section 3 into a local breach prediction would ignore differences in geometry, load distribution and failure mode.

There is relevant human precedent. [Dhalla et al., 2022, study 1 and Fig. 4](https://pmc.ncbi.nlm.nih.gov/articles/PMC8677648/) defined successful delivery for a particular robotic pill by detectable drug in at least one plasma sample. The reported bioavailability estimate was conditional on successful deliveries in a subset of groups. Study 2 evaluated deployment timing, not actual delivery. The manufacturer funded the study and the authors reported being employees during the work. This is evidence for separating deployment, detection and exposure, not independent validation of local wall mechanics or a general safety conclusion.

**Proposed case record:** show relative orientation, contact, mechanism state, tissue layers involved, deposit location and leakage as separate findings. Label each **observed**, **inferred**, **synthetic** or **unknown**, with its source and time interval. A blood result cannot fill blank entries. If material is independently documented within tissue, account separately for local retention, return to the lumen, external loss and clearance. Do not count that deposit a second time as absorption across intact epithelium.

Case A assumes an intact wall; it does not predict integrity. Case B can examine existing evidence of an event without simulating how to produce it. Neither case selects a deployment orientation or treats contact as permission to act. Prediction of tissue failure would require its own intended use, human-relevant evidence, independent clinical and ethics review, and validation of failure and leakage, not just deformation.

## 7. The first comparison

### The desk exercise

Begin with a synthetic, partly filled jejunal segment **without a capsule**. Pick a fold and follow the same patch of tissue in the outside view, lengthwise cutaway and cross-section. Pause at the same instant in all three. Compare the distance around the wall with the distance between two landmarks along it. A narrowing in cross-section and a shortening along the bowel are different observations; neither identifies muscle force by itself.

1. **Inspect.** Hide a layer or turn the organ. The recorded dimensions, loading and time must stay unchanged. This is like lifting a removable part off a teaching model to see what lies beneath.
2. **Compare.** Rewind and change one stated assumption, such as whether a modeled muscle contraction is present. Compare that replay with the original before introducing the capsule. A change resulting from an imposed contraction illustrates the model's response; it does not independently confirm the cause of a contraction in a person.
3. **Explain.** For one paused frame, distinguish a published observation, an assumed input, a calculated result and an unknown. For example, a study reports a diameter, the scene assumes a muscle state and the model calculates a change in shape. None of those tells us the local strength of a living bowel wall.

Keep the starting conditions, view, time, comparison and source labels with the observation so another reader can reproduce it. Compare what reviewers can explain from the replay against what they can explain from an annotated still or video. No new tissue measurements are required for this learning exercise.

**Matched M1 comparison, 2026-12-26.** The [teaching packet](./M1-REVIEW.pdf) uses images and readings from the same capsule-free scene as the replay. Unlike the M0 evidence brief, it marks both the ring and A–B. The [facilitator instructions](./README.md#teaching-comparison-t-020) separate study from the two sets of unnamed examples. Both [owner-reported summaries](./BACKLOG.md#t-020-teaching-comparison) confirmed narrowing and shortening. The results do not establish a benefit over a still.

**What the reviewers' strength questions change.** Keep three questions separate:

- **Structure:** Which components might carry load? [Sokolis](https://pmc.ncbi.nlm.nih.gov/articles/PMC7996941/) found that the orientation of collagen fiber families mattered to a passive rat model, yet a reduced parameter set fit as well as a larger one. Molecular composition and orientation can inform a hypothesis; they do not select a unique human material law. [Abu-Ata et al.](https://pmc.ncbi.nlm.nih.gov/articles/PMC9825628/) did not find an association between their collagen signal and ultrasound stiffness metrics in pediatric ileal strictures.
- **Load:** How much tension is required by this assumed equilibrium? M2 reports whole-ring tension in N/m. Its stiffness is a slope with respect to dimensionless stretch, not a failure measurement. Peeling the display does not allocate those values to layers.
- **Strength:** What independent evidence establishes a failure stress? That requires compatible layer coverage, loading direction, preparation, geometry, measurement conditions and uncertainty. The [available evidence](#surface-stiffness-and-wall-integrity) does not support five human jejunal strength values. Neither tensile failure nor surface stiffness supplies a local probe requirement. Keep those fields unknown rather than converting a displayed tension into a damage threshold.

### Independent AI reviews

**T-001 · 2026-12-24.** At the owner's request two AI subagents reviewed the [same M0 brief](./M0-REVIEW.pdf) in parallel, without seeing one another's answers. Their individual judgments are summarized separately below. These are domain-focused critiques, not human or credentialed specialist sign-offs, independent datasets, or results of a completed learning test.

#### AI-A: Imaging and anatomy

- **Decision:** Keep the still for teaching layer order. Test a small, scripted capsule-free replay for the harder question: has the same fold changed shape, or has a different fold entered the view?
- **Evidence that would change it:** Give reviewers equal time with each aid, varying which they see first. On unfamiliar paired frames, distinguish narrowing alone, shortening alone and camera rotation with neither. This reviewer would favor the interactive model if both learners corrected a previous error, explained all three cases after replay and identified an imposed assumption and a limit of inference. Equal explanations favor the still.
- **Assumption challenged:** A ridge in the same screen position need not be the same tissue. Mark correspondence unknown when it is lost.
- **Blocking concern:** None for the proposed illustration. Reject a depiction that carries the ridge into the main muscle coat or silently switches patches. [Möller et al., Fig. 21 and text](https://pmc.ncbi.nlm.nih.gov/articles/PMC12129437/#s3-12) support the fold distinction; [Fig. 2](https://pmc.ncbi.nlm.nih.gov/articles/PMC12129437/#F2) explains ultrasound interfaces. Neither validates tracking.

#### AI-B: Mechanics and physiology

- **Decision:** Test a labeled replay before investing in calculated mechanics. A pause beside a fold is insufficient evidence of load.
- **Evidence that would change it:** Match landmarks, reference dimensions and source labels between still and replay. On new cases, look for corrections supported by changes in distances around and along the wall, without new unsupported causal explanations. Separate the layers, advance a frame and compare the reassembled patch and readings to the intact view at that instant. Equal performance favors the still.
- **Assumption challenged:** Narrowing alone does not identify muscle action. In a later synthetic comparison hold load and restraint fixed, turn activation off and vary only compliance. [Rouillon et al., 1991](https://doi.org/10.1152/ajpgi.1991.261.2.G280) report jejunal volume changes at constant pressure, not a fold-specific material law. [Ultrasound measurements](https://pmc.ncbi.nlm.nih.gov/articles/PMC12129437/#T5) are not unloaded dimensions.
- **Blocking concern:** None for the proposed educational comparison. Lost patch identity or measurements taken across the artificial spacing of a teardown invalidate that view.

**Use in the M1 review:** Include a camera-only change as a negative control. Check the measurements before asking a learner to interpret them. If a learner already answers everything correctly with the still, record no demonstrated gain rather than counting a failure to improve as a model error. These are proposed comparison methods, not changes to the approved acceptance thresholds.

### Case A: Passive mechanics and transport

**Decision:** Is it worth measuring the load on a capsule and the motion of the wall together, or would a simple transit-and-mixing calculation lead to the same research decision?

**Proposed case, not a result.** Use one defined adult proximal jejunal segment with folds and one passively carried capsule. Start with an intact wall and a documented, partly filled initial state. A fixed release history of a hypothetical, dissolved neutral tracer isolates transport from formulation chemistry. The capsule remains a solid object in this first comparison. No particular product, patient or therapeutic effect is represented.

### What changes and what stays fixed

1. Start with a quiet reference and a **no-capsule** case. Describe pressure outside the wall, axial restraint, end conditions and available fluid. Allow displaced liquid somewhere to go. Do not independently prescribe incompatible pressure, flow and volume histories.
2. In paired cases, keep the same geometry, wall properties, capsule, starting pose, fluid, release clock and observation window. Keep the local activation amplitudes, durations and number of pulses matched. Change their **relative timing along the segment** to contrast a traveling pattern with local mixing. This isolates coordination; it is not a claim to reproduce the full fed/fasted transition.
3. Compare a responsive wall with a simpler replay of the no-capsule motion under the same activation scenario. A prescribed wall can be useful for mixing but cannot yield to a capsule. If the replay would intersect the capsule, label the replay mechanically infeasible rather than inventing a force. A well-mixed compartment is a separate baseline for transport.
4. Run the tracer comparison with no wall transfer, then with a stated passive-transfer assumption. Keep water exchange separate. No measured coefficient means a sensitivity case, not a prediction about a real solute.

**Primary mechanical comparison:** a time-resolved normal contact load in a defined sensor frame. Integrate compressive contact over the sensor footprint, normalize by its axial length only if the reference does, and apply its sampling window. Report contact duration, uncovered intervals and uncertainty. A mean alone can hide intermittent loads. Show hoop and axial stretch at a tracked patch of wall, not just at a fixed point in space.

**Separate, later test of predictive value:** if suitable independent records exist, compare the responsive model with a simple empirical pressure-to-load relation estimated on the same calibration records. Give both the same pressure information; it cannot then serve as a validation outcome. Withhold the contact recording for each test case. Compare mean absolute errors over the same time window, including intervals without contact. If the more complex model cannot reduce the error beyond the uncertainty of the paired difference, it has not demonstrated added predictive value. The observation exercise remains useful even if no such prediction can be supported.

**Linked transport comparison:** show concentration at that same patch over time, its time integral, cumulative amount transferred and fluid volume. Distinguish dry or unevaluated regions from measured zeros. A large area under the concentration-time curve need not mean large transfer. Record a capsule still present at the end as "not observed to exit"; do not substitute the end time for transit.

**Illustrative readout:** two traces agree on exit time. One has a longer contact episode, but fluid takes the tracer around the other side. The correct conclusion could be "measure the fluid gap," not "increase contact." This outcome is hypothetical. The comparison is useful if it can also show no detectable difference or an unresolved ranking.

### Active capsule replay check

**Case B tests interpretation, not penetration.** Can reviewers distinguish rotation of the capsule from movement of the wall? Compare a capsule-only view with the same interval shown alongside a tissue-following cutaway. Use synthetic scenes with a closed housing and independently known motion. Keep the reference answer hidden during review. A cutaway generated from the same uncertain camera data is an interpretation, not independent confirmation.

| Synthetic replay | What the reviewer should report |
| --- | --- |
| Capsule rolls in place; the tracked patch stays still. | Relative orientation changes despite zero forward movement. No evidence of needle movement relative to its housing. |
| Housing stays still; a fold moves past it. | The adjacent tissue changes even though the capsule did not turn. The new fold cannot inherit the old patch's load history. |
| Capsule and tracked patch turn together without slipping. | Their orientation in the body changes while their orientation relative to each other stays the same. This says nothing about wall strength. |
| A fold hides the patch while a device status message appears. | Relative orientation is indeterminate during the gap. A message by itself confirms neither physical needle movement nor any tissue outcome. |

Score the four interpretations separately from unsupported claims about the needle or tissue. A correct "unknown" in the obscured scene counts as success. Report both views' results, including cases where the cutaway adds no information. Passing all four would show that the presentation conveys the distinctions, not that a device is safe or that human tissue behavior has been validated.

### Prior work to beat, not duplicate

| Precedent | What it already demonstrates | Remaining question here |
| --- | --- | --- |
| [Slawinski et al., 2015](https://doi.org/10.3109/03091902.2014.973619) | A physical simulator separates capsule traction and contact. | Does a responding, region-specific wall explain a load trace better than a prescribed waveform? |
| [Wang et al., 2026](https://doi.org/10.1007/s11071-025-12175-z) | Coupled fluid, viscoelastic wall and actively driven capsule, checked under laboratory conditions. | Can one account for passive movement driven by the bowel rather than a motor, and validate it in the relevant setting? |
| [Naranjani et al., 2026, discussion](https://pmc.ncbi.nlm.nih.gov/articles/PMC12777773/) | A computational comparison of segmentation and peristalsis found different concentrations at the lining under prescribed motion and **zero wall absorption**. | Does a change in surface exposure persist with wall response and finite transfer? The paper's concentration differences are not absorbed fractions. |

### How a future result could fail

The following are proposed scientific checks, not tests already passed. The [FDA's 2023 credibility guidance](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/assessing-credibility-computational-modeling-and-simulation-medical-device-submissions) is a useful framework for relating evidence to the consequence of a wrong answer. No regulatory qualification is implied.

| Check | Evidence of success | Reason to withhold a claim |
| --- | --- | --- |
| Numerical verification | Equilibrium without driving forces; no contact load across a clear gap; equal and opposite contact reactions; cylindrical limiting case; no transfer of a nonpermeating tracer. Refine time and spatial resolution until numerical changes are smaller than the differences being interpreted. | Drift, artificial overlap, mass creation, negative volume or an effect that reverses under refinement. |
| Conservation | For tracer: initial inventory plus all entries equals amount still in capsule, lumen and receiving compartment plus all exits and documented losses. Release is an internal transfer, not a second input. Apply a separate water balance including secretion and absorption. | Proposed residual limit: 1% of initial plus incoming amount for each nonzero budget. For zero inventory use an absolute numerical tolerance set before the run. A numerical pass is not physiological validation. |
| Mechanical validity | Compare matched pressure-volume or pressure-area and recovery before contact. Then compare contact time series with a withheld sensor record under matching conditions. Use mean absolute error in the sensor's units against a predefined baseline, with the same time origin. | Only group means, different regions or incompatible instruments are available; the apparent improvement is smaller than combined uncertainty; or the measured output was itself prescribed. |
| Transfer validity | Compare independently recovered, water-corrected mass for the same solute and area convention, including timing and uncertainty. | A model fits concentration but cannot explain volume or recovery. A plasma value alone cannot validate every intervening step. |
| Robustness | Vary plausible wall stiffness, tone, reference shape, restraint, wetting, friction and permeability separately and jointly. Keep related observations together. State which uncertainties change the decision. | A conclusion depends on an unmeasured input, pooling animal and human values, or an arbitrary end condition. Report competing explanations instead. |

Keep every observation from a given donor, participant or run on the same side of calibration and evaluation. A trace used to prescribe activation is not independent evidence that the model predicts activation. Compare like with like: a balloon experiment, an imaging slice, a pressure port and a contact sensor observe different aspects of the same physics. A laboratory comparison supports a laboratory claim; it does not automatically transfer to living bowel.

## 8. Evidence still needed

**For a claim about real tissue**, the most valuable missing evidence is a time-aligned record of wall shape, pressure and contact in a known segment, with instrument response, filling state, uncertainty and reuse rights. For the active case, capsule orientation, local tissue motion and independent observations of the mechanism and wall integrity must also be distinguished. No source checked here establishes that all these channels are available together for a living human jejunum.

| Priority | Evidence to obtain or clarify | Decision if unavailable |
| --- | --- | --- |
| 1. Source provenance | Two [open review tables](#m0-measurement-check) located. Reconcile the original studies with the missing GI simulation report if supplied. | Leave unsupported inputs unknown; use clearly labeled synthetic comparisons only. |
| 2. Mechanics | Identify matched human jejunal pressure-size data, axial restraint and time dependence; separate fit data from independent contact measurements. | Limit the claim to measured observables or a characterized nonliving analog. Do not report a human strength margin. |
| 3. Transfer | Establish capsule identity, release history, fluid chemistry, accessible area, recovery data and one appropriate reference solute. | End at local exposure and accounting; do not estimate absorbed fraction. |
| 4. Active capsule orientation | Identify which rotations and which tissue landmarks were actually observed over the same interval. Check whether component state was independently recorded. | Mark unobserved motion or state unknown. Never infer it from travel direction or apparent stillness. |
| 5. Integrity | Define the intended receiving compartment with a clinical reviewer. Seek independently adjudicated evidence of muscle involvement, full-wall integrity, deposit location and leakage. | Do not infer an anatomical outcome from device status, contact load or a blood measurement. |

For each future input retain source and locator, version and rights, species, segment, condition in life or after removal, participants versus repeated samples, direction, imposed load, measurement method, units, statistic and spread, transformations, uncertainty and role (assumption, calibration or independent check). Keep missing values missing. Never turn an illustrative range into a population distribution by default.

### What tissue evidence could add

The project owner anticipates extensive comparisons with real intestines outside the body (*ex vivo*) long before any consideration of a live subject. This is a distinction between kinds of evidence, not an experimental protocol or an approved progression. The current project stops at the first row.

| Setting | What could be learned | What cannot be concluded |
| --- | --- | --- |
| Digital workbench, current scope | Whether the anatomy is understandable, the same scene can be replayed, water and tracer are accounted for and changing an assumption changes the explanation. | A simulated response is not an observation of living tissue. |
| Separate studies of porcine intestine outside the body | Whether a modeled mechanical response agrees with that preparation, and how much specimens differ. | Agreement in porcine tissue does not supply a human value. The [human and porcine contact study](https://doi.org/10.1109/TBME.2015.2479607) found different loads even in living subjects. |
| Separate studies of donated human intestine after death | Whether human anatomy and passive mechanical behavior agree with the model under documented conditions. [Bourgouin et al.](https://doi.org/10.1007/s11517-012-0964-y) show why preservation matters. | A specimen alone cannot establish normal coordinated muscle activity, circulation, net absorption or healing in life. |
| Any eventual research involving living people | Safety and efficacy would be separate clinical questions, far beyond the workbench. | Neither the number of specimen comparisons nor their agreement authorizes human use. |

Any future specimen work would require appropriate sourcing, donor authorization where applicable, and institutional oversight. Keep porcine, postmortem human and published living-human evidence separate. If the model agrees with one and disagrees with another, retain the discrepancy and restrict the claim to the setting actually supported.

**What deserves the name "digital twin"?** The [National Academies, 2024](https://doi.org/10.17226/26894) emphasize a physical counterpart, dynamic updates, prediction and feedback to decisions. A family of literature-informed synthetic segments is a useful model, not yet a twin of any person. A defensible first counterpart could be a measured physical analog whose observations update the model and whose next measurement is informed by its predictions. Even that would be a twin **of the analog**. Human predictive claims would still need their own evidence.

## 9. Constraints on one moving fold

**2026-12-26 · Exploratory design, not a change to the desk.** Start with a small, identifiable patch of lining and a clock. For the camera, we need to know whether that patch was actually visible. For mechanics, we need to know what load accompanied its motion. For integrity, we need independent evidence of what happened to the tissue. A sharper picture does not supply the other two answers.

### Would a camera see the same spot?

**Fold 03 is a ring, not a point.** In a virtual replay, name a patch by its reference station, circumferential position, surface and extent. Follow that material as it deforms. A point defines where to look; a finite patch with known detail lets us decide whether the image is sharp enough. The [Lumen view](./src/views/viewport.js) normally looks downstream near the selected station. With the inspection camera active it looks through the moving lens instead. Neither represents a camera mounted in a capsule.

**Fly-through, 2026-12-26.** The [inspection path](./src/model/journey.js) runs from −32 to +28 mm in material coordinates, nominally 24 seconds at 1×. The displayed distance starts at the entry, not at F03. Interpolate the centers and tangents of neighboring rings at the current wall sample. The camera moves off axis for three closer views and turns back near the distal end. The [generated villi](./src/views/tissues.js) use the inner boundary as their base. Their sizes, density, lighting and color are illustrative, not a measurement or an exchange-area multiplier. No camera pose selects a new measurement patch. Speed, field of view and digital zoom are viewing choices, not transport or calibration data.

#### Shared mucosa and inspection camera

**2026-12-27.** The four projections and camera feed use one set of synthetic villus sites on the lumen-facing wall. Each root follows a triangle of the mucosa between adjacent stations. A longitudinal cut keeps only the displayed half; a transverse cut shows profiles where the section intersects the illustrated bases. A lifted piece takes its sites with it. The main muscle coat, outer covering and artificial cut faces do not acquire villi. Lower detail at a distance changes tessellation, not the material addresses.

The marker and field of view are projected through the overview, not a rendering of a solid instrument. The preview and expanded lens retain position, direction and vertical field of view; changing the viewport aspect ratio changes horizontal coverage. A dashed marker denotes an off-plane camera in Cross-section. An invalid sample withholds both views.

**Which opening does the lens see?** Lengthwise removes a half cylinder for display. The lens uses the same remaining half, including any window or ring gap. Automatic passes aim toward the retained side rather than empty space; manual look-around still works. In Exterior the lens sees the attached wall, not the inspection pieces lifted away from it. A partial peel does not open a visible inner layer. Cross-section is a measurement plane, so it does not erase the rest of the volume from the camera.

The original lens always drew an intact tube to separate teardown from the simulated material. That made the picture inconsistent. Only the **calculation** needs the intact reference: display cuts do not change pressure, tension, fluid inventory or the measurement path. Physical removal would require separate boundary conditions, conservation checks and validation, not just hiding geometry.

**Undulating wave** is an optional scripted example, not the M2 solver. A raised cosine with 15 mm half-width moves along the reference axis in six seconds. It imposes up to 20% radial reduction, 5% local axial reduction and 0.16 rad of tangent rotation. Integrating the segment directions keeps bending distinct from shortening. At F03, 3.00 s, the circumference is 20.0% smaller while A–B shortens by 4.4%: the two landmarks span more than the peak of the wave. Camera travel and timing do not enter either measurement. The [microscopy atlas](#microscopy-atlas) remains a separate reference.

| Question for a recorded or virtual view | Data needed | What to report |
| --- | --- | --- |
| Is the camera facing the patch? | Time-aligned capsule position and three-axis orientation, including roll; lens position and orientation relative to the housing; patch position, local surface normal and uncertainty in the same frame. | Separate the offset from the optical axis from the angle at which the surface is seen. A centered patch can be nearly edge-on. Motion downstream does not establish either angle. |
| Is the patch actually in sight? | Calibrated field of view and distortion, active sensor area, current folded surface, occlusion by intervening tissue and obscuration by contents. | Projected footprint, fraction in the sensor image, unobstructed fraction and reason for any loss. A fold can hide a patch whose projection is centered. |
| Is the detail in focus? | Sharpness versus object distance and field position for the lens, window and surrounding medium; exposure time, relative motion, illumination, glare, bubbles and compression of the recorded image. | Resolved detail or contrast at a declared feature scale. Separate defocus, motion blur, saturation and obstruction. Enlarging pixels does not recover missing detail. |
| Is it still the same patch? | Capture timestamps, skipped/duplicated frames, clock alignment with wall tracking, independent landmarks and alternative matches after a gap. | Usable time, longest uninterrupted view, missing time and wrong re-identifications. Report ambiguous identity as unknown, not a new measurement at the old patch. |

Compare **forward-looking and side-looking virtual cameras on the same recorded motion**. Roll can turn a side-looking camera away from the patch. For a centered, rotationally symmetric forward lens it can instead rotate the image without changing the central ray. Compare visibility and sharpness separately; do not infer a physical steering maneuver or the orientation of another component from a good image.

**A check on the actual viewer.** I compared the intact `jejunum-desk` v1.0 Lumen camera at home zoom with the same material samples on two canvas shapes. These are counts of 80 equally spaced *angular samples* on the lining at F03, not percentages of surface area or clinical detection rates.

| Combined motion | Inside 800 × 450 frame | Inside 450 × 800 frame | Of those in frame, behind nearer tissue (wide / tall) |
| --- | ---: | ---: | ---: |
| Sample 0, 0.00 s | 80 | 37 | 2 / 2 |
| Sample 60, 3.00 s | 80 | 44 | 4 / 4 |

Reproduction: [reference station](./src/model/teaching.js) 72, innermost boundary 5, sectors 0–79, all layers visible, no teardown or camera offsets. Count points inside the camera's clip volume. For those points count any nearer [wall mesh](./src/views/wall.js) along the line of sight, ignoring the illustrative fluid and overlays. The counts agreed between an independent projection calculation and the actual Three.js camera in Edge. The center ray met tissue **beyond** the selected ring at both times. No optical blur or sensor was simulated.

This is expected for a responsive viewer with a fixed vertical field of view. **A future capsule replay should preserve the original sensor frame and mark any display crop.** Turning a phone or zooming the viewer must not change which tissue the source camera recorded.

**Useful sources, each answering a different question:**

- **Pose and geometry:** [EndoSLAM v1](https://data.mendeley.com/datasets/cd2rtzm23r/1) ([CC BY 4.0 record](https://api.datacite.org/dois/10.17632/cd2rtzm23r.1)) includes synchronized six-degree-of-freedom poses for excised porcine GI recordings, plus synthetic depth and pose. The [published abstract](https://doi.org/10.1016/j.media.2021.102058) lists five small-intestine subsets among 35 ex vivo subsets. Check the actual camera and calibration per sequence. Pose truth is not moving human wall truth. In contrast, [Worsøe et al.](https://pmc.ncbi.nlm.nih.gov/articles/PMC3295650/) measured three coordinates and two angles in eight people, not complete roll.
- **Real image quality:** [Galar](https://pmc.ncbi.nlm.nih.gov/articles/PMC12092661/) labels good, reduced and absent views, dirt and bubbles. The authors selected 80 recordings with pathology from 449, extracted unique frames and removed a visible PillCam timestamp. Do not treat frame index as elapsed acquisition time. The [v2 release](https://doi.org/10.25452/figshare.plus.25304616.v2) lists corrected labels separately from the large videos. The metadata, not clinical videos, was checked here.
- **Visibility is not guaranteed:** [Selby and colleagues, 2011, abstract](https://doi.org/10.1097/MEG.0b013e3283410210) identified a known **duodenal** landmark in only 9 of 50 SB2 examinations. This is a counterexample, not a jejunal detection rate. [Nam et al., 2020, Fig. 2](https://pmc.ncbi.nlm.nih.gov/articles/PMC7138835/figure/Fig2/) illustrate stereo reconstruction; their [31-person study](https://pmc.ncbi.nlm.nih.gov/articles/PMC7138835/) explicitly leaves independent human shape and size confirmation open. [Zhang et al., 2016, abstract](https://doi.org/10.1364/JOSAA.33.001970) address optical focus separately.

### What would determine muscle tension?

**Highest-value missing record:** a synchronized, capsule-free series from the *same* identified jejunal segment with local lumen geometry, pressure inside and outside, axial motion and restraint, and a passive comparison. Keep the measurement boundaries, original timestamps, uncertainty, filling, fasting/fed and motor state, and what is known about surrounding support. A pressure trace from one person plus a diameter from another is not that record.

1. **Measure deformation in material coordinates.** Track circumferential and axial stretches, thickness under load, curvature and the mesenteric side. Distinguish a loaded starting frame from an unloaded or stress-free reference. A fold can unfold without its constituent tissue stretching by the same amount.
2. **Ask what total load is consistent with the motion.** For the [ideal thin cylinder only](#what-physics-would-mean-in-the-first-case), circumferential membrane tension `Nθ ≈ (p_inside − p_outside) × r` is force per unit length, in N/m. If radius falls to 0.8 of baseline, pressure differences of 1, 1.25 or 1.5 times baseline imply tension ratios of **0.8, 1.0 or 1.2** respectively. The same narrowing can accompany less, unchanged or more tension. This dimensionless example is not a fit to F03. A supported, folded wall needs a local force balance; pressure alone does not determine longitudinal loading.
3. **Separate passive tissue from active muscle.** Seek paired directional stress–stretch curves, unloading, relaxation and repeat cycles at known rates and axial constraints. Characterize passive fiber recruitment and time dependence before attributing a residual to muscle. Compare at matched stretch, stretch rate and history. Separate sustained tone from transient contractions. An active component estimated by subtraction is model-dependent, not a direct measurement of either muscle layer. If several combinations fit, retain their range or report the split as unresolved.
4. **Check a prediction that was not prescribed.** Withhold a full run or participant. Compare the predicted area history, timing, recovery and axial motion against measured values and a simpler baseline. Only later compare a separate capsule contact trace. [Contact force per axial length](#what-does-the-capsule-feel) can have the **same dimensions** as membrane tension without measuring it.

**A second check on the picture.** In the [script](./src/model/teaching.js), F03 at sample 60 has 0.80 of its initial outer circumference and 0.95 of its initial A–B **axis** span. I also summed distances along the innermost surface between those same reference stations, at each of 80 fixed sector angles, using the 0.5 mm station grid. Those folded paths retained **0.8767–0.8915** of their own starting lengths, not 0.95. All 400 radial spacings between adjacent boundaries at F03 retained **0.80**. In Camera only, all these ratios stayed at 1.

As a counterexample, a *uniform*, volume-preserving patch with in-plane stretches 0.80 and 0.95 would **thicken** by a factor `1 / (0.80 × 0.95) ≈ 1.316`, not thin to 0.80. The ring and axis measurements are not that patch's local strains, and radial spacing is not necessarily normal thickness. Do not apply 1.316 as a correction. The check shows why the enlarged teaching layers cannot be used as measured loaded geometry.

| Evidence for a constraint | Limit on its use |
| --- | --- |
| [Seidl et al., 2010, abstract](https://doi.org/10.1159/000259040): simultaneous jejunal manometry and impedance in 12 healthy volunteers included bolus transport without recorded contractile activity. [Rouillon et al.](https://doi.org/10.1152/ajpgi.1991.261.2.G280) observed proximal jejunal volume changes at constant bag pressure. | Pressure, movement of contents and tone need separate channels. These studies do not supply the local pressure–area–restraint history above. |
| [Gao et al., 2003, abstract](https://doi.org/10.1152/ajpgi.00456.2001): in seven healthy volunteers the estimated active tension–strain relation differed in shape from the passive relation. [Gregersen et al., Fig. 6 C–D](https://pmc.ncbi.nlm.nih.gov/articles/PMC4087802/figure/F6/) show pressure–area and tension–radius loops. | Human **duodenum**, not proximal jejunum. Borrow the comparison and plot, not coefficients. |
| [Zhao et al., 2008, abstract](https://doi.org/10.1007/s10620-008-0277-z): longitudinal stretch changed active and passive circumferential responses in rat jejunum and ileum. [Bellini et al.](https://doi.org/10.1016/j.jmbbm.2011.05.030) found averaging porcine biaxial curves masked directionality. | Keep both directions, specimen identity and restraint. [Sokolis, 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC7996941/) shows why adding more fiber parameters need not identify more physics. |

### Surface stiffness and wall integrity

**Which stiffness?** For reversible surface deformation, a local slope of load versus displacement (N/mm) describes a contact arrangement. It depends on the contact footprint, tissue backing, curvature, prestress and time. A fitted indentation modulus (kPa), an in-plane tangent modulus (kPa) and a shear-wave speed (m/s) are different observables. Keep method, side of the wall, direction, spatial resolution, load history and time scale with every value.

**A usable dataset with an important catch.** [Stewart et al., 2018, Fig. 4](https://pmc.ncbi.nlm.nih.gov/articles/PMC6040714/#pone.0200377.g004) report mucosal-side indentation of excised bowel from people with inflammatory bowel disease. I checked their [S2 Table](https://pmc.ncbi.nlm.nih.gov/articles/PMC6040714/#pone.0200377.s003), filtering columns A and C to `Human` and `Ileum`, grouping by D and summarizing column E. The row-level means and sample SDs reproduce the published values. The ranges below are observation minima and maxima, **not** healthy reference intervals.

| Ileal region | Indentations / people (Fig. 4) | Steady-state modulus, mean ± SD (kPa) | Observed span (kPa) |
| --- | ---: | ---: | ---: |
| Unaffected in this cohort | 21 / 5 | 0.641 ± 0.342 | 0.139–1.434 |
| Inflamed | 12 / 4 | 0.991 ± 0.379 | 0.431–1.478 |

The spans overlap. The 33 measurements are not 33 people. [Figure 7](https://pmc.ncbi.nlm.nih.gov/articles/PMC6040714/figure/pone.0200377.g007/) explains why column F's elastic contact model gives different values from the relaxed response in E. This is a test of how a reader preserves the meaning of a measurement, **not** a proximal jejunal preset or an isolated mucosal modulus.

For comparison, [Zhao et al., 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8107296/#t1) report shear-wave speed **1.08 ± 0.25 m/s**, observed range 0.60–2.11 m/s, in the anterior terminal ileum of 139 healthy adults. The reported modulus was derived from speed, not an independent validation. [Nitta et al.](https://pmc.ncbi.nlm.nih.gov/articles/PMC8578095/) explain dependence on tissue size, shape, direction, viscoelasticity and processing. [Abu-Ata et al.](https://pmc.ncbi.nlm.nih.gov/articles/PMC9825628/) found associations with smooth muscle hypertrophy and inflammation but not their collagen measure in pediatric ileal strictures. None of these measures is a direct readout of current muscle tension.

**What about a needle or incision?** Reversible indentation, tensile failure, tear propagation and a local discontinuity under a particular instrument are distinct outcomes. Travel relative to a housing is not depth within a wall that moves and deforms. A force change alone does not identify a layer. The evidence here cannot supply a force, depth, angle or stopping rule for an intervention.

- [Kiseleva et al., 2024, abstract](https://doi.org/10.1002/jbio.202400086) compared optical coherence elastography and histology in 36 stretched samples from nine minipigs. They grouped longitudinal muscle with serosa. [Hasselbeck et al., 2026, abstract](https://doi.org/10.1016/j.actbio.2026.08.007) compared regional, directional and layer-group responses in porcine small intestine, including jejunum. Their serosal, muscular and mucosal groups are **not** five independent measurements of our five display layers. Neither study measured a living human jejunal needle threshold.
- For retrospective evidence, link each independently reviewed finding to the **loaded** geometry, region, time and method that support it. Record surface deformation, which layers could actually be resolved, continuity of each resolved layer, full-wall communication and leakage separately. Keep unresolved boundaries unknown. A correlation between elasticity and [tearing energy in a specific preparation](https://pmc.ncbi.nlm.nih.gov/articles/PMC11358311/) cannot turn a stiffness image into a penetration map.

### Visual comparisons to try outside the desk

| Research view | What would make it informative |
| --- | --- |
| **Camera coverage** | Unroll the reference lining with station along one axis and circumferential position along the other. For each patch distinguish outside frame, occluded, imaged but unresolved, usable and unknown. Compare two views over identical times; count unique area and uninterrupted dwell, not just frames. |
| **Muscle and wall load** | Synchronize pressure–area loops with separate hoop and axial traces. Show passive, total and inferred active components only when identifiable. Use fixed axes and an uncertainty band labeled as measured spread or model scenarios, never both. With geometry alone, show stretch and leave tension unavailable. |
| **Surface response** | Plot observations grouped by person and method, with summary spans like those above. Separate loading from relaxed response. Show whole-wall measurements once, not copied onto each peeled layer. |
| **Integrity evidence** | Pair a section with independent layer findings and timing. Use explicit `observed`, `inferred`, `not seen` and `not assessable` labels. Hatch missing areas; never use green to imply a safe location. |

**First decision:** Can two reviewers distinguish a missed view from lost patch identity, and a change in apparent shape from a change in material response? Try the two numerical checks above and a masked interval with known synthetic truth. If no independent pressure and geometry record becomes available, keep the mechanics comparison synthetic. If layer continuity cannot be resolved, stop at the coarser observation. Neither exercise requires a new workbench control.

## 10. What microscopy adds

**2026-12-26 · Yes, first as a check on what the layers represent.** A section can reveal which tissues make up a ridge, where the thin muscle within the lining ends and which way the main muscle bundles run. A capsule sees the exposed surface; MRI supplies surrounding context. Neither can substitute for a microscopic section, and a section does not measure the force in the living wall.

### Three views worth comparing

1. **Find the fold.** In [Histology Guide, jejunum slide MHS 248](https://histologyguide.com/slideview/MHS-248-jejunum/14-slide-1.html), follow the submucosa into a large circular fold. The smaller projections above it are villi. Compare the thin muscularis mucosae with the inner circular and outer longitudinal coats. The scale bar measures distances in this section, not normal dimensions of the living proximal jejunum.
2. **Look inside a human crypt.** [Hickey et al., 2023, Fig. 2i–j](https://pmc.ncbi.nlm.nih.gov/articles/PMC10356619/figure/Fig2/) pair a schematic with **human proximal jejunum** fluorescence microscopy (50 µm scale bar). This is a useful detail view of the lining. It is not the whole wall. [Figure 1e](https://pmc.ncbi.nlm.nih.gov/articles/PMC10356619/figure/Fig1/) is **mid**-jejunum, not the same region.
3. **Compare section with volume.** [Kaufman et al., Fig. 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC5735056/figure/joa12711-fig-0001/) shows successive optical planes from longitudinal muscle through circular muscle, submucosa, crypts and villi in **mouse** jejunum. [Figure 3](https://pmc.ncbi.nlm.nih.gov/articles/PMC5735056/figure/joa12711-fig-0003/) shows an oblique volume. [Planchette et al., 2023, Fig. 2b–h](https://pmc.ncbi.nlm.nih.gov/articles/PMC10066397/figure/Fig2/) link the inside surface, a cross-section, a higher-resolution view and a virtually unfolded map of the same mouse tissue. Borrow this way of showing correspondence, not mouse dimensions.

### Which data could be reused?

The [human atlas](https://pmc.ncbi.nlm.nih.gov/articles/PMC10356619/) distinguishes proximal jejunum, mid-jejunum, duodenum and ileum. Nine individuals contributed to the broader study; the principal multiplexed imaging comparison used **64 sections from eight donors across eight regions**, not 64 jejuna. Its [coverage note](https://pmc.ncbi.nlm.nih.gov/articles/PMC10356619/#Sec25) matters more than the cell count: four sections were not representative cross-sections, and the fixed field favored the mucosa, so the amount of muscularis externa varied. An absent edge may mean the image stopped, not the muscle.

| Resource checked | Good first use | Do not infer |
| --- | --- | --- |
| [HuBMAP collection HBM692.JRZB.356](https://doi.org/10.35079/HBM692.JRZB.356) and [article data index](https://pmc.ncbi.nlm.nih.gov/articles/PMC10356619/#notes3) | Locate an image and its source region. Check the individual dataset DOI, [attribution and usage terms](https://hubmapconsortium.org/acknowledgement-in-publications/), orientation and coverage before reuse. | Registration of a tissue block to an atlas is not registration to a living person or to synthetic F03. |
| Dryad processed fluorescence images [part 1](https://datadryad.org/dataset/doi:10.5061/dryad.76hdr7t1p) and [part 2](https://datadryad.org/dataset/doi:10.5061/dryad.gmsbcc2sq) | The two February 2023 releases list about 219 and 235 GB respectively. Use the region key, not a folder name: some arrays mix small bowel and colon. | **Channels and imaging cycles are not successive depths.** A stacked TIFF of markers from one section is not a 3D wall or a time history of contraction. |
| [Processed cell table](https://datadryad.org/dataset/doi:10.5061/dryad.pk0p2ngrf), September 2023 revision, and [data dictionary](https://zenodo.org/records/7311360/files/README.md?download=1) | About 2.6 million cell records. Match array and region, check `Tissue_location` and `unique_region`, then relate cell labels to the image. Treat `x,y` as image coordinates pending physical calibration. | Cell centers are neither tissue boundaries nor independent people. Fluorescence intensity is not activation, tension or permeability. |

**Collection identifier check, 2026-12-27.** Hickey et al. and the [HuBMAP collection page](https://portal.hubmapconsortium.org/browse/collection/074df152c7d3dc2e09ec2400e947bc0c) associate `HBM692.JRZB.356` with the human intestine. The [DataCite registration](https://api.datacite.org/dois/10.35079/HBM692.JRZB.356) returned a kidney study title for the same DOI. Keep the identifier as cited, not as proof of tissue origin. Check the individual dataset IDs against Supplementary Table 10 and the region metadata before reuse.

The three Dryad dataset records specify CC0-1.0. HuBMAP's portal policy specifies CC BY 4.0 for covered data. Check rights separately for published figures and teaching slides. This review used published figure descriptions, study text, release inventories and the dictionary, not individual donor files or the large image archives. No human micrographs are bundled.

### Microscopy atlas

**Value to the desk:** the atlas lets a reader compare the thin muscle inside the mucosa with the main muscle coat, or a villus with the microvilli on one cell. Its images are static references, not model inputs. The [fold spacing comparison](#t-069-fold-comparison) used a different source, MHS 248. Neither supplies material properties for the synthetic layers.

**2026-12-26 · [Open microscopy](https://yorkerhodes3.github.io/synthetic-intestine/?view=microscopy).** Dykstra, M. *Small Intestine*, [Jejunum, figures 6–9](https://ntp.niehs.nih.gov/atlas/us/alimentary-system/small-intestine). In Herbert RA, Szabo KA, Singletary E (eds.), National Toxicology Program *Rodent Ultrastructure Atlas*, [doi:10.22427/NTP-OTHER-1006](https://doi.org/10.22427/NTP-OTHER-1006). See the [chapter PDF, pages 7–10](https://ntp.niehs.nih.gov/sites/default/files/2025-03/Feb2025-US%20Atlas-Small-Intestine-FINAL.pdf#page=7). The [NTP reuse policy](https://ntp.niehs.nih.gov/support/policies) places unmarked material in the public domain. No image-specific copyright was indicated for these figures. The atlas is a source, not an endorsement.

| Source JPEG | What to look for | Printed scale / approximate native pixels | Source SHA-256 prefix |
| --- | --- | --- | --- |
| [Fig. 6](https://ntp.niehs.nih.gov/sites/default/files/2023-08/usatlas-sm_intestine-figure-006-45555-16-14-jejunum-15x_large.jpg) | Toluidine blue O section, 0.5 µm thick. Distinguish the muscle within the lining (5) from the partly visible main coat (7). | 200 µm / 317 px | `547f274af4e8` |
| [Fig. 7](https://ntp.niehs.nih.gov/sites/default/files/2023-08/usatlas-sm_intestine-figure-007-dykstra-jejunum-455-b32-45555-16-14a-1900x-0001_large.jpg) | Electron micrograph of a villus. The intestinal lumen (1) and a capillary lumen (7) are distinct. | 20 µm / 513 px | `aee1a99cdf85` |
| [Fig. 8](https://ntp.niehs.nih.gov/sites/default/files/2023-08/usatlas-sm_intestine-figure-008-dykstra-jejunum-455-b32-45555-16-14a-4800x-0004_large.jpg) | Electron micrograph of connective tissue in the villus. The collagen fibrils (4) do not give a material law. | 5 µm / 313 px | `c3f3f929a9ed` |
| [Fig. 9](https://ntp.niehs.nih.gov/sites/default/files/2023-08/usatlas-sm_intestine-figure-009-dykstra-jejunum-455-b32-45555-16-14a-68000x-0015_large.jpg) | Electron micrograph of the brush border. Microvilli (1) are cell projections, not whole villi. | 500 nm / 456 px | `5ce855561982` |

The [local files](./src/views/microscopy) are WebP display conversions at the original 1800-pixel width, without cropping or redrawing any annotation. The [ruler](./src/views/microscopy.js) scales the source bar by displayed width divided by native width, then selects a convenient labeled distance. Reading the bar endpoints is approximate; use the originals for source review. The image number in a lower corner is a figure number, not a structure. Zoom changes display size only.

**Correspondence: illustrative.** These are prepared rodent jejunal fields, not observations of a particular human fold. Exact rodent species, proximal location, shared specimen identity, axes relative to the bowel, mechanical loading and registration between fields are not established here. They do not form a depth stack. The atlas does not calibrate the fly-through, active input, surface area or layer strength. The separate teaching slide MHS 248 remains link-only.

### Which constraints could change?

| Question | What microscopy can test | What else is needed |
| --- | --- | --- |
| Is the teardown anatomically plausible? | Compare a section through a ridge and an adjacent trough. Track continuous layer boundaries, crypts at the villus base and whether the main muscle coat stays below the fold. [Leeds](https://histology.leeds.ac.uk/home/digestive/small_intestine/) distinguishes folds, villi and microvilli. | A calibrated, appropriately oriented section with the relevant boundaries in view. A mucosal biopsy cannot verify the outer coat. |
| Where might the wall resist stretch differently by direction? | Map muscle bundle orientation and the spread of connective-tissue directions. [Ricard et al., Fig. 2B](https://pmc.ncbi.nlm.nih.gov/articles/PMC3458633/figure/fig02/) show submucosal second-harmonic signal and both muscle coats in mouse tissue. [Human ultrastructure](https://doi.org/10.1159/000145676) also shows oblique bundles between the main coats. | Matching directional mechanical measurements, prestretch, restraint and time history. Two display layers need not be mechanically independent. [An ileal study](https://pmc.ncbi.nlm.nih.gov/articles/PMC9825628/) did not find an association between its collagen signal and ultrasound stiffness metrics. |
| How much lining is available for exchange? | Distinguish the smooth envelope, explicitly folded area, villous surface and cell brush border. [Helander and Fändriks](https://doi.org/10.3109/00365521.2014.898326) separate the contribution of folds from that of villi and microvilli. | Match the area convention to the transport coefficient. If a coefficient already incorporates microscopic area per unit folded surface, multiplying by it again double-counts area. Geometric area alone does not establish wetting, flux or uptake. |
| Was a particular layer continuous? | A reviewed section can document the local tissue state **in that plane**. Distinguish a finding from a sectioning artifact or an unobserved region. | Independent location and timing, adequate coverage and separate [evidence of integrity and leakage](#surface-stiffness-and-wall-integrity). A still does not supply an instrument force, depth or safe path. |

**Measurement caution:** [Ferguson et al., 1977](https://pmc.ncbi.nlm.nih.gov/articles/PMC476654/) reported villus and crypt lengths about twice as large by one method as by measuring stained sections of the same specimens. That is evidence of method dependence, not a universal correction. Preserve the section plane, sampling interval, scale, preparation, loading state and uncertainty. Reject truncated or oblique profiles for measurements that require a complete normal section.

### T-069 fold comparison

**2026-12-26 · [Two-page comparison](./review/fold-comparison.pdf) · anatomy review pending.** The fold in this field and the model both have a submucosal core covered by mucosa. The main muscle coat runs beneath the ridge. The model places adjacent crests much farther apart than this section does. **Keep the teaching geometry unchanged:** one section with an unknown cut angle and loading state cannot set the scale of a human proximal jejunum.

**What was compared.** [MHS 248, detail](https://histologyguide.com/slideview/MHS-248-jejunum/14-slide-1.html?x=17634&y=5357&z=5.000) and the [wider field](https://histologyguide.com/slideview/MHS-248-jejunum/14-slide-1.html?x=17634&y=5357&z=3.600) are two views of **one** stained jejunal section, not independent specimens or readers. Follow the broad blue connective tissue continuously from the submucosa into two neighboring folds. Color alone is insufficient: the lamina propria inside each villus can also stain blue. Pick the core ends A and C, not the villus tips, and the intervening low point B on the mucosa–submucosa boundary. These letters are local to the plate, not the desk's axial A–B landmarks.

| Section | Calibration | A–C span | Relief at B |
| --- | --- | ---: | ---: |
| MHS 248, `z=5.000` | 1 mm bar, 394 displayed image pixels | ~1.25 mm | ~1.53 mm |
| Same field, `z=3.600` | 1 mm bar, 284 displayed image pixels | ~1.30 mm | ~1.47 mm |
| Intact M1, preceding ridge to F03 | Synthetic surface coordinates in mm | 4.53 mm | 1.73 mm |

Span is the straight distance A–C. Relief is the perpendicular distance from B to the line A–C, with the projection between the crests. Neither measures wall thickness, distance along the curved axis or unfolded surface length. The manual reads differ by about 0.06 mm in each quantity. The extra digits allow arithmetic checks; this is not a precision estimate or a population range.

**Source record.** T. Clark Brelje and Robert L. Sorenson, Histology Guide, MHS 248, accessed 2026-12-26. The slide information reports Masson's trichrome, a 40x objective and 0.3171 µm per **source** pixel. Species, donor grouping beyond this slide, exact jejunal site, fixation and shrinkage, section orientation relative to the bowel, load and slide revision are unconfirmed. The two cores, trough, villous lining and underlying muscle band are visible; this does not verify the outer surface or the thickness of all five teaching parts. Correspondence to F03: `illustrative`. Under the [publisher's terms](https://histologyguide.com/about-us/license.html) the plate links to the viewer; it contains original diagrams and measurements, not micrographs or traced outlines.

**Reproduce the check.** Run `node .\review\fold-profile.js` from the project root. The [offline calculation](./review/fold-profile.js) prints the manual picks and model results as JSON. The picks are `(x,y)` pixels from the upper left of the 1046 x 1468 captured viewer field, not native slide coordinates. Use the length of the 1000 µm **line**, not the surrounding padded box. Re-read the bar if the viewport changes. The script repeats the arithmetic, not the visual selection.

1. **Section shape.** In [M1 revision 62a0e44](https://github.com/yorkerhodes3/synthetic-intestine/commit/62a0e44eca0ba3cb52730dc6cf3e542e898e041a), `jejunum-desk` 1.0, Combined sample 0, take the [intact surface](./src/model/teaching.js) at angle 0 and boundary 4. Compare all 11 vertices from −5 to 0 mm along the reference axis. The deepest sampled point relative to the chord is at **−2.0 mm**. The thinnest radial submucosal spacing is at **−2.5 mm**, where relief is **1.71 mm**. Using that minimum as B would select a different point.
2. **Layer composition.** At each named ring and each of 80 angles, compare radial spacings over the 11 stations within half a fold pitch on either side. At maximum versus minimum submucosal spacing, the mucosa is also thicker; the serosa and both main muscle spacings are unchanged in all 400 comparisons. This tests how the ridge is drawn, not whether real tissue behaves that way.
3. **Tracking.** The widest core occurs at the named station in 230 profiles, 0.5 mm before it in 85 and 0.5 mm after it in 85. At F03 only 46 of 80 coincide. These are discrete model samples, not independent biological observations. Keep station, angle, layer and extent fixed when tracking a patch; do not select a new maximum each frame.

**Anatomy review.** Independently identify the core ends and trough, or mark them unresolved. Distinguish the plica from villi, the [crypts between their bases](https://histologyguide.com/slideview/MHS-219-jejunum/14-slide-1.html?x=3483&y=3707&z=50.000) and the [microvilli of the brush border](https://histologyguide.com/EM-view/EM-079-brush-border/02-photo-1.html). These last two examples are separate illustrations, not increasing magnifications of MHS 248. Check three limits:

- Hickey Fig. 2j: `same region only` relative to the desk. The proximal crypt field cannot establish whether the main muscle coat is absent.
- Hickey Fig. 1e: `illustrative`. A mid-jejunal cell map is not a proximal match.
- Dryad CODEX: keep marker identity, but reject a channel or imaging cycle relabeled as spatial depth.

Only `same specimen and registered` supports a local overlay within verified coverage. None of these examples qualifies. This comparison supplies no tissue strength, force or transport coefficient. See the [research addendum](./PLAN.md#research-addendum).
