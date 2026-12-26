# Research: from the imaging room to the operating room

**2026-12-25 | Updated 2026-12-26 | Draft, not a clinical protocol.** Companion to the [scene replay concept](./CONCEPT-IDEA.md). This is a review of public device records, standards and studies, followed by a proposed information exchange. No hospital, patient, specimen or robot was connected. The [approved workbench](../../SPECIFICATION.md) remains a separate teaching tool.

**The case can travel even when the anatomy cannot be reproduced.** Send the original evidence, the circumstances in which it was obtained and a question for the receiving team. Ask the receiver to return what it could open, what it could verify locally and what remains unknown. In particular, a perfect match of the outside of the body does not identify a particular patch of moving bowel.

The best first recipient is an imaging or planning workstation, including a robot's visualization software **if that specific product supports the exchange**. It can show prior MRI next to current ultrasound even when it cannot justify putting one on top of the other. None of the product records below documents a common external JSON language for directing surgery.

[Device inputs](#1-what-systems-actually-consume) | [Repositioning](#2-what-can-be-reproduced) | [Acquisition record](#3-what-to-record-at-each-visit) | [Standards](#4-what-already-exists) | [Care loop](#5-the-information-loop) | [Example exchange](#6-two-json-messages) | [First tests](#7-how-to-test-the-idea) | [Connected OR plugins](#8-one-review-interface-for-different-machines)

**How to read the evidence.** The numbered device records describe the system in that filing, not every later version. Page numbers count from the first page of each PDF. The CONFIRM comparison (PMID 41698810) and the rigid registration result (PMID 9874293) use indexed abstracts; the IEEE and IEC entries use public scope statements. An interface not described in these sources is **unconfirmed**, not necessarily absent.

## 1. What systems actually consume

There are at least four different meanings of *input*: something the operator sees, something used to build a plan, evidence relating that plan to the current subject, and a live operator or system input. The receiving component matters as much as the file format.

| System and primary record | Before the procedure | In the room and back to the operator | What the record establishes |
| --- | --- | --- | --- |
| **Intuitive da Vinci Xi, IS4000** — [FDA K161178, PDF p. 4](https://www.accessdata.fda.gov/cdrh_docs/pdf16/K161178.pdf#page=4), [FDA console overview](https://www.fda.gov/medical-devices/surgery-devices/computer-assisted-surgical-systems) | The cited description identifies a surgeon console, patient-side cart, vision cart, endoscope and instruments. It does not specify a required patient scan or imported plan. | The surgeon sees the endoscopic view and supplies live control at the console. [Woo et al., 2014](https://pmc.ncbi.nlm.nih.gov/articles/PMC4008309/) separately report simultaneous additional scope video on a da Vinci using TilePro in three abdominal cases. | A second image can inform the surgeon without being registered to the first or driving the system. The case series is not an interface specification for every Xi configuration. |
| **Medtech ROSA Surgical Device** — [FDA K101791, PDF pp. 1–2, 6](https://www.accessdata.fda.gov/cdrh_docs/pdf10/K101791.pdf#page=6) | The 2010 filing explicitly names **CT or MRI DICOM 3.0 images** for preoperative planning. The neurosurgeon develops a plan in 3D imaging software. | A separate registration relates the head to the image space using fiducials or optical information. The arm assists with positioning a guide. | Evidence for an image input and a separate patient registration, not a published external plan format. The filing identifies the historical product, not the software release installed on a modern ROSA ONE. |
| **Stryker Mako Total Knee Application** — [FDA K241011, PDF p. 5](https://www.accessdata.fda.gov/cdrh_docs/pdf24/K241011.pdf#page=5), [manufacturer overview](https://www.stryker.com/se/en/joint-replacement/systems/mako-total-knee.html) | Patient CT informs a 3D implant plan. | Optical detection, intraoperative navigation, joint assessment and haptic guidance assist the surgeon. | A useful comparison with rigid teardown: a bone can supply a relatively stable reference. Nothing here validates the same assumption for two adjacent bowel loops. |
| **Intuitive Ion IF1000 and PlanPoint** — [FDA K240135, PDF pp. 3–5](https://www.accessdata.fda.gov/cdrh_docs/pdf24/K240135.pdf#page=3) | PlanPoint on a planning laptop uses patient CT to create a 3D lung plan and navigation pathways. | The system has its own controller and endoscopic visualization for physician-assisted navigation. The [CONFIRM study](https://doi.org/10.1136/thorax-2025-223272) describes integrating current cone-beam CT to address divergence from earlier CT. | A planned map and the currently observed anatomy can disagree in a soft organ. The lung study does not establish a bowel method or an interchangeable pathway file. |
| **AquaBeam System** — [FDA De Novo DEN170024, PDF pp. 3–4, 7](https://www.accessdata.fda.gov/cdrh_docs/reviews/DEN170024.pdf#page=3) | The reviewed system has a dedicated planning unit. The record describes user input and ultrasound video, not a generic prior MRI import. | The unit displays live ultrasound, generates a treatment profile from clinician input and communicates with its console. Progress and advisories return to the user. | This is stronger than displaying video: a specific system can use a locally created plan. That internal exchange is not evidence of a third-party command interface or an indication outside its prostate application. |
| **Philips UroNav 4** — [FDA K250800, PDF p. 7](https://www.accessdata.fda.gov/cdrh_docs/pdf25/K250800.pdf#page=7) | Prior imaging such as MRI. | Live 2D ultrasound video, 3D reconstruction, electromagnetic measurements and clinician interaction. The filing describes image-to-image and image-to-patient registration. | A close **navigation and fusion** comparator for the proposed MRI/ultrasound handoff, not an autonomous surgical robot. The filing alone does not specify an import contract for our data. |

These are examples, not a market census. In a [systematic review by Lee et al., 2024, Fig. 3](https://pmc.ncbi.nlm.nih.gov/articles/PMC11053143/#Fig3), the authors classified 49 systems in their 2015–2023 US clearance search: 42 assisted continuously, four automated specific tasks and three had conditional autonomy. None reached the two highest levels of **their** scale. These are not FDA-assigned levels or a count of systems on sale today.

**Closest bowel precedent.** [Saeidi et al., 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC8992572/) studied STAR on phantoms and porcine intestine. The operator selected among proposed plans; the research system also needed imaging and tissue tracking in a deforming field. That is evidence for the importance of fresh observations even in experimental automation, not evidence for carrying a human jejunal patch identity from MRI into an operating room (OR).

### What a real format answer looks like

[Brainlab's Surgery DICOM Conformance Statement, revision 8, Table 4-25 and notes, pp. 53–54](https://assetmanagement.brainlab.com/Documents/00_2026_DICOM-Conformance-Statement-Surgery%20Rev.%208.pdf#page=53) lists **Cranial Navigation**, not every Brainlab product. For CT, Enhanced CT, MR and Enhanced MR Image Storage the table lists receiving support (SCP), not sending support (SCU). Segmentation Storage is listed in both roles. Spatial Registration has a sending-version qualification, starting with Cranial Navigation 4.1. The table does not list Deformable Spatial Registration. Even two types of "registration" are not interchangeable.

For any candidate site, obtain the [statement for the installed application](https://www.brainlab.com/dicom/), model, options, release and intended use. Compare sender and receiver by exact object class, direction, encoding, multi-frame support, required metadata, semantics retained on import and evidence exported on return. Ask how partial imports, unsupported objects and revised plans are reported. A successful file transfer proves none of these. [DICOM PS3.2 N.3.3](https://dicom.nema.org/medical/dicom/current/output/chtml/part02/sect_N.3.3.html) explicitly distinguishes comparing conformance statements from testing the actual pair.

## 2. What can be reproduced

| Claim | Evidence that could support it | A counterexample |
| --- | --- | --- |
| Same digital observation | Same model version, material ID, sample, projection and view settings; recomputed values agree. | Two rounded percentages match at different samples. |
| Same equipment setup | Recorded table/support identities, geometry, calibration, indexing and an independent repeat measurement. | The same displayed table setting has a different origin after changing rooms. |
| Same external pose | Current surface or landmarks compared with the reference, including residuals outside the points used for fitting. | The surface agrees, but the bowel has moved beneath it. |
| Same internal region | Current internal imaging, sufficient overlap, distinct local landmarks and a reviewed time-specific correspondence. | Both views show small bowel, but not necessarily the same loop. |
| Same material patch | Independent evidence that distinguishes that patch through deformation, including explicit gaps or competing matches. | A nearby fold looks identical; the original left the imaging plane. |

**Transfer options to compare, not positioning instructions:**

- **Bring imaging to the subject.** [Zaidi et al., 2016, AMIGO suite](https://pmc.ncbi.nlm.nih.gov/articles/PMC4992957/) describe a movable MRI system in a neurosurgical OR. It removes one transport problem, not time, physiological motion or equipment compatibility constraints.
- **Transfer with a common support.** [Brandenberger et al., 2007](https://doi.org/10.1088/0031-9155/52/23/020) found docking-related image shifts and height-dependent scaling in a CT/table prototype using a phantom. A shared physical platform is worth testing; its coordinate repeatability still needs measurement.
- **Reconstruct the setup in another room.** A versioned description of supports, body configuration and surface geometry is more useful than a posture name. [AAPM TG-302](https://pmc.ncbi.nlm.nih.gov/articles/PMC9314008/) discusses where the surface is a poor surrogate for an internal structure. This is a radiotherapy analogy, not a surgical tolerance. Record incompatible or intentionally different setups rather than asking a site to reproduce an unsuitable pose.

### Why the intestine is a hard test

1. **Even without transfer, the bowel moves.** [Damen et al., 2026, methods and Table 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC13375926/#tbl1) analyzed 18 of 20 abdominal radiotherapy patients; two lacked sufficient loop visibility. During 7.5 minutes of MRI with abdominal compression, the estimated head-to-foot motion amplitude reached at least 5 mm in half or more of the bowel volume in 17/18 cases. The measure was the 2.5th-to-97.5th percentile positional range per voxel, estimated by deformable registration. It is **not** the trajectory of a known fold, a healthy reference value or a permissible error.
2. **Modalities can agree on a region and disagree on its measurements.** [Hameed et al., 2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC13602877/) analyzed 284 people in the METRIC cohort with MR enterography and intestinal ultrasound within four weeks. Among 158 with disease identified on both, the reported 95% limits of agreement for terminal ileal wall thickness were −4.0 to +6.3 mm. The tests were not simultaneous. This is neither a jejunal estimate nor a spatial registration error. Retain both measurements and their conditions, not an automatic average.
3. **Observation and environment can change shape.** [Pheiffer et al., 2014](https://pmc.ncbi.nlm.nih.gov/articles/PMC3943567/) studied ultrasound probe compression in soft tissue. [Nainamalai et al.](https://pmc.ncbi.nlm.nih.gov/articles/PMC12881121/) found liver position and shape changes in 15 patients between preoperative and intraoperative CT despite alignment to spinal landmarks. These identify failure mechanisms, not bowel correction factors.
4. **A new observation is different from a predicted one.** [Mitra et al., 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC12110320/) evaluated motion-compensated *virtual* MRI from MRI and ultrasound in three healthy volunteers' livers. Label such a view as a warped estimate, never as a new MRI. [Olthof et al., 2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC13194304/) instead built models from intraoperative liver ultrasound. Of 20 cases after workflow development, four lacked evaluable accuracy data due to sensor detachment or recording error. Count unavailable cases in the record, not just successful comparisons.

## 3. What to record at each visit

**Proposed minimum for review.** Keep an independent record per acquisition, even for two instruments used in one room. Distinguish *requested*, *actually observed* and *inferred*. A missing item is unknown with a reason; never copy the last value into a new observation.

| Record | Contents and limits |
| --- | --- |
| Subject and visit | Subject kind (virtual phantom, specimen or person), scoped identity and issuing domain, episode, site, room, purpose, permitted readers, source version and responsible reviewer. Do not use name, time or position as the join key. |
| External setup | Table and support identifiers and versions, reference origin, axes, units, gravity direction, measured orientation, support contact configuration and relevant body landmarks or surface capture. Retain coverage, occlusion, measurement uncertainty, pose differences and source of each assertion. A protocol name is not a measurement. |
| Internal state | Anatomical coverage, visible landmarks, respiration or phase if known, filling/distension, motion, relevant preparation, contact/compression and elapsed time. Record changes between observations, including support, orientation or environment changes and tracking interruptions. |
| MRI or CT | Original images, series/sequence or reconstruction identity, acquisition intervals, native image geometry and quality limits. Keep slices alongside any surface. Cine means a time series, not a thicker stack. CT is an additional source **when already justified**, not a requirement for this concept. |
| Ultrasound | Original frames or clip, region calibration and units, mode, field of view, probe and calibration identity, plane/volume localization evidence, timestamps, contact effects and missing coverage. Pixel distances alone do not locate a 2D plane in MRI. |
| Surface and optical views | Separate the external surface, the endoscopic field and any tracked reference. Record camera calibration and timing if making a spatial comparison. A field of view may be occluded; a video input alone does not provide depth or tissue identity. |
| Interpretation | Link each finding to exact source frames, segment or landmarks, reader, method/version and uncertainty. Keep original, segmented, inferred, simulated and displayed forms distinguishable, including rejected alternatives. |
| Transfer and return | Departure/arrival events, changes and gaps; fresh destination evidence, its own clocks and frames, comparison result, limitations, reviewers and any later corrections. Keep the old observation available as history. |

**A specimen is not a relocated person.** Record specimen and parent identifiers separately from container and support, source region, orientation evidence, preparation history, elapsed time and condition at each observation. A subdivision gets its own identity. A linked specimen does not inherit the original body coordinates, muscle activity or circulating physiology. See [DICOM Specimen Module](https://dicom.nema.org/medical/dicom/current/output/chtml/part03/sect_C.7.6.22.html), [FHIR Specimen](https://hl7.org/fhir/R5/specimen.html) and [the parent project's evidence boundaries](../../RESEARCH.md#what-tissue-evidence-could-add).

**Keep the type of evidence explicit.** The [MRI inventory](../../RESEARCH.md#mri-slices-and-3d-anatomy) includes a label combining jejunum and ileum, and a cine study estimating motion of contents. Neither supplies a persistent wall patch. [Loch et al., 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10167436/) studied MR **elastography** on ileal specimens from 12 people; this is different from MR **enterography**, although both can be abbreviated MRE. A stiffness-related measurement under those conditions is not tensile failure strength or the strength of a living jejunal layer.

### Space, time and uncertainty

Keep a graph of named spaces, not a single "patient XYZ" field. In a two-room case there may be an MR image grid and patient frame at A, a separate US plane at A, support and surface frames at each site, and a new US volume at B. The material coordinates of the digital model are **another** space. There is no default edge from an image voxel to `F03`.

Each claimed relationship needs source and destination, direction and convention, units, method and version, input references, time interval, spatial coverage, calibration, independent checks, reviewer and invalidating events. A new setup starts with no inherited live alignment. A rigid mapping changes position and orientation; a deformable mapping estimates local changes and may be undefined outside its measured region. Neither establishes biological identity. Keep disconnected spaces disconnected.

Record image acquisition, tracking, processing and display time separately, including clock domain, offsets and synchronization uncertainty. A late overlay has two histories: **the frame used to compute it** and **the frame on which someone saw it**. Both matter for replay. [DICOM's illustrative video example](https://dicom.nema.org/medical/dicom/current/output/chtml/part17/sect_PPPP.7.html) describes precisely this difference.

**Measure the error relevant to the claim.** A small residual on fitted points (fiducial registration error, FRE) can coexist with large error at an independent location (target registration error, TRE); see [Fitzpatrick et al., 1998](https://doi.org/10.1109/42.736021). For deformable images, evaluate independent local landmarks or contours as well as consistency and physical plausibility; [Bosma et al., 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11424976/) give a radiotherapy quality-assurance precedent. Report coverage and disagreements alongside error distributions. Do not collapse calibration, image resolution, annotation variation, time mismatch and ambiguous loop identity into one confidence percentage. Unknown local error is not zero.

## 4. What already exists

Use the relevant standards for the information they actually represent. DICOM links below refer to the current edition consulted (2026e); HL7 links are pinned to specific releases. A standard defining a field does not mean a scanner supplies it or a recipient interprets it.

| Information | Existing representation | Design consequence |
| --- | --- | --- |
| Case and imaging workflow | FHIR [ServiceRequest](https://hl7.org/fhir/R5/servicerequest.html) and [Task](https://hl7.org/fhir/R5/task.html); DICOM [Modality Worklist](https://dicom.nema.org/medical/dicom/current/output/chtml/part04/sect_K.6.html) and [Performed Procedure Step](https://dicom.nema.org/medical/dicom/current/output/chtml/part04/sect_F.7.html) | The request, assigned review work and performed imaging step are different records. None proves the result was seen or that the anatomy matches. |
| Cross-site identity and discovery | [IHE PIXm 3.1.0](https://profiles.ihe.net/ITI/PIXm/) for cross-domain patient identifiers; [XDS-I.b](https://wiki.ihe.net/index.php?title=Cross-enterprise_Document_Sharing_for_Imaging) for sharing imaging information | Resolve identity through the sites' authorized process. A manifest can reference images at their source; receiving it does not guarantee access to the instances. |
| Image inventory and selection | FHIR R5 [ImagingStudy](https://hl7.org/fhir/R5/imagingstudy.html) and trial-use [ImagingSelection](https://hl7.org/fhir/R5/imagingselection.html) | The former describes a study. The latter selects instances, frames, regions or segments in a **single study and series**. Use separate selections for MR and US. Do not assume an R4 site has this R5 resource. |
| Image handoff | IHE **Manifest-based Access to DICOM Objects** ([MADO trial supplement 1.2](https://www.ihe.net/uploadedFiles/Documents/Radiology/IHE_RAD_Suppl_MADO_Rev1-2_TI_2026-08-20.pdf#page=13), [FHIR R4 guide 1.0.0](https://profiles.ihe.net/RAD/MADO/index.html)) | Closest existing manifest pattern: DICOM Key Object Selection and FHIR ImagingStudy encodings with WADO-RS retrieval. The guide requires both specification components for conformance. Reuse the inventory; do not invent a competing image container. |
| Transport and display | [DICOMweb Studies Service](https://dicom.nema.org/medical/dicom/current/output/chtml/part18/chapter_10.html): QIDO-RS search, WADO-RS retrieval, STOW-RS storage. [DICOM JSON Model](https://dicom.nema.org/medical/dicom/current/output/chtml/part18/sect_F.2.html). [FHIRcast ImagingStudy-open](https://fhircast.hl7.org/STU3/3-5-1-ImagingStudy-open.html) | Resolve Study, Series and SOP Instance UIDs and frame numbers, not screenshots or "latest study". DICOM JSON uses hexadecimal tags as keys, such as `0020000D` for Study Instance UID, with a value representation. A context event tells a viewer which study is open; it does not register images. |
| Posture and setup | DICOM [Patient Position](https://dicom.nema.org/medical/dicom/current/output/chtml/part03/sect_C.7.3.html#sect_C.7.3.1.1.2), [Patient Positioning Module](https://dicom.nema.org/medical/dicom/current/output/chtml/part03/sect_C.34.8.html), [RT Patient Setup](https://dicom.nema.org/medical/dicom/current/output/chtml/part03/sect_C.8.8.12.html) | `(0018,5100)` such as `HFS` (head first, supine) is for annotation, not an exact transform. Procedure protocols can describe landmarks, references and performance of instructions; even the target frame here is for rough alignment. RT setup is an analogy for supports, not a general OR specification. |
| Geometry and timing | DICOM [Image Plane](https://dicom.nema.org/medical/dicom/current/output/chtml/part03/sect_C.7.6.2.html), [multi-frame groups](https://dicom.nema.org/medical/dicom/current/output/chtml/part03/sect_C.7.6.16.html), [Frame of Reference](https://dicom.nema.org/medical/dicom/current/output/chtml/part03/sect_C.7.4.html), [Synchronization](https://dicom.nema.org/medical/dicom/current/output/chtml/part03/sect_C.7.4.2.html) | Preserve position `(0020,0032)` in mm, row/column directions `(0020,0037)`, spacing `(0028,0030)` in row then column order, and per-frame overrides. Slice thickness is not spacing. In the biped patient convention axes increase left, posterior, headward. Spatial UID `(0020,0052)` and synchronization UID `(0020,0200)` answer different questions; neither asserts stationary tissue. |
| Ultrasound | [Region calibration](https://dicom.nema.org/medical/dicom/current/output/chtml/part03/sect_C.8.5.5.html), [Enhanced US volume frame](https://dicom.nema.org/medical/dicom/current/output/chtml/part03/sect_C.8.24.2.html) | Regions may encode distance, time or velocity. Volume-to-transducer and conditional volume-to-table information do not by themselves establish a relationship to a previous MR study. |
| Surfaces and mappings | [Surface Scan Point Cloud](https://dicom.nema.org/medical/dicom/current/output/chtml/part03/sect_A.69.html), [Spatial Fiducials](https://dicom.nema.org/medical/dicom/current/output/chtml/part03/sect_C.21.2.html), [Spatial Registration](https://dicom.nema.org/medical/dicom/current/output/chtml/part03/sect_C.20.2.html) and [Deformable Spatial Registration](https://dicom.nema.org/medical/dicom/current/output/chtml/part03/sect_C.20.3.html) | Even point clouds in one series need not share coordinates. Check direction: a spatial registration maps to the registered system; the deformable sampling convention finds a **source** location for a **registered** coordinate. Do not assume an inverse or chain two visits through a common table frame. |
| Findings and views | [DICOM SEG](https://dicom.nema.org/medical/dicom/current/output/chtml/part03/sect_A.51.html), [segment identifiers](https://dicom.nema.org/medical/dicom/current/output/chtml/part03/sect_C.8.20.4.html), [SR Measurement Report TID 1500](https://dicom.nema.org/medical/dicom/current/output/chtml/part16/chapter_A.html#sect_TID_1500), [Volumetric Presentation State](https://dicom.nema.org/medical/dicom/current/output/chtml/part04/chapter_FF.html) | A segment number is local to a segmentation instance. A tracking UID links assertions about a finding; it does not prove correspondence. Store measurements separately from cropping, color, annotations and viewpoint. DICOM does not promise identical rendered pixels across systems. |
| Review and outcomes | FHIR [Observation](https://hl7.org/fhir/R5/observation.html), [DiagnosticReport](https://hl7.org/fhir/R5/diagnosticreport.html), [Procedure](https://hl7.org/fhir/R5/procedure.html), [Provenance](https://hl7.org/fhir/R5/provenance.html), [AuditEvent](https://hl7.org/fhir/R5/auditevent.html) | Distinguish measurement, interpretation, what was done, who created or revised a record, and who accessed it. A device log alone does not establish an anatomical outcome. |

### The OR interface is a separate question

- [DICOM PS3.22](https://dicom.nema.org/medical/dicom/current/output/chtml/part22/chapter_1.html) addresses real-time metadata associated with video/audio. [OpenIGTLink](https://pmc.ncbi.nlm.nih.gov/articles/PMC2811069/) is a research precedent for exchanging images, transforms and status. Neither supplies a universal surgical plan or validates the meaning of a stream.
- [ISO/IEEE 11073 SDC research by Wickel et al., 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10491549/) proposed a modular arm profile for neurosurgery and orthopedics. The authors identified gaps in the core standards they evaluated. [IHE/HL7 SDPi 2.4.1](https://profiles.ihe.net/DEV/SDPi/) is a trial implementation specification for point-of-care device interoperability, not evidence that a named robot implements that profile.
- Specialized planning standards do exist: [DICOM TID 7000](https://dicom.nema.org/medical/dicom/current/output/chtml/part16/sect_ImplantationPlanSRDocumentTemplates.html) describes an implantation plan. Its scope matters. The public scope of [IEEE 3177-2024](https://standards.ieee.org/ieee/3177/10972/) separates perception, planning, navigation, human interface, execution and safety. [IEC 80601-2-77](https://webstore.iec.ch/en/publication/29933) addresses basic safety and essential performance including interface conditions. These scope descriptions are not vendor APIs or proof of conformity.

## 5. The information loop

**Proposed end state, not current capability.** "Full access" means all relevant, permitted source evidence at the needed fidelity, with missing or inaccessible items visible. Authorization is checked by the responsible systems at use time. Neither possession of a file nor an assertion in JSON grants access.

| Stage and owner | What crosses the boundary | What comes back or stops the comparison |
| --- | --- | --- |
| 1. Question — originating team | Scoped subject, episode, purpose, expected evidence and permissions. | Destination confirms the identity domain and supported use. Conflict or revoked access stops disclosure. |
| 2. Investigation — imaging team | Per-acquisition setup, original series, images, clocks, uncertainties and context. | Archive inventory distinguishes available originals from missing frames, previews and derived objects. |
| 3. Interpretation — qualified reader | Versioned observations, exact sources, competing matches and the question to review. A plan, if any, is a separate reviewed artifact with its own identity. | Reader records scope and disagreements. A change to a source invalidates dependent conclusions pending review. |
| 4. Handoff — sending and receiving systems | A frozen manifest and review request. The receiver resolves authorized originals and returns a per-object receipt. | Unsupported or missing inputs are named. No substitution of another series or a rendered thumbnail for spatial data. |
| 5. Transfer or elapsed time — destination team | A new setup record, differences from the old one, and independent current observations. | External match, local registration and same-patch evidence each get a separate result. A move, loss of tracking or changed conditions retires affected comparisons. |
| 6. OR review — clinician and supported display | Prior and current sources with acquisition times, uncertainty, provenance and display intent. A supported, independently checked alignment applies only to its stated region and interval. | Return what was displayed, any unsupported item and the reviewer's disposition. If only the appearance can be compared, show the views separately without a projected location. |
| 7. Separate clinical activity — clinical team and vendor system | Any real plan acceptance, operator input and device behavior belong to that system's validated workflow and accountable professionals, outside this exchange. | Where authorized, return a reference to the actual event record, not an inference from the requested plan. A declined or abandoned review is also a valid outcome. |
| 8. Follow-up — care and research reviewers | Link later findings, complications, unresolved questions and corrections to the versions actually seen. | Compare expectations with independently observed outcomes, including unavailable follow-up. Publish a new reviewed revision if justified; never overwrite history or silently update a model in use. |

For real data, separate care, research reuse and consent to a procedure. [FHIR R5 Consent](https://hl7.org/fhir/R5/consent.html) describes choices within a policy context and notes that only privacy is fully modeled there. [DICOM PS3.15 Annex E](https://dicom.nema.org/medical/dicom/current/output/chtml/part15/chapter_E.html) cautions that cleaning attributes alone does not de-identify an object. Review pixels, overlays, facial/body surfaces, identifiers, dates and linked derivatives under the relevant governance process. The local desk takes none of these data.

Clinical deployment would require separate intended-use, ethics, privacy, human-factors, vendor and regulatory review. In the US, [FDA's final interoperability guidance](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/design-considerations-and-pre-market-submission-recommendations-interoperable-medical-devices) addresses users, interface purpose, timeliness, failure behavior and testing. Calling a viewer "read-only" does not settle the status of medical image analysis; see [FDA's final CDS guidance](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/clinical-decision-support-software). The [September 2026 RAS premarket document](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/robotically-assisted-surgical-devices-premarket-submissions) is **draft, not for implementation**, and addresses certain teleoperated systems.

## 6. Two JSON messages

These are fictional records for a desktop exercise, not DICOM JSON, FHIR resources, vendor formats or extensions to `scene-observation`. The short identifiers stand for versioned entries in a synthetic catalog, **not** DICOM UIDs or network locations. No scans are included. Times are seconds from the same simulated clock; image frame numbers here are one-based, unlike the desk's zero-based samples.

**A sends the evidence and a question.** Two observations in the same room have distinct times and frames. The sender can identify a region in the prior MR image. It does not label that region as a permanently identifiable fold.

```json
{
  "format": "case-review",
  "formatVersion": "0.1",
  "id": "handoff-07-r1",
  "subject": { "kind": "virtual-phantom", "id": "abdomen-07" },
  "purpose": "synthetic-image-review",
  "clock": "demo-07",
  "setups": [
    { "id": "A1", "room": "A", "support": "deck-1", "pose": "supine", "surface": "surface-a1", "breathingPhase": "simulated-end-expiration" },
    { "id": "A2", "room": "A", "support": "deck-1", "pose": "supine", "surface": "surface-a2", "breathingPhase": "unknown" }
  ],
  "evidence": [
    { "id": "mr-a", "kind": "MR", "setup": "A1", "timeS": 10, "study": "study-a", "series": "mr-1", "instance": "mr-volume-1", "frameNumber": 12, "space": "mr-space-a" },
    { "id": "us-a", "kind": "US", "setup": "A2", "timeS": 75, "study": "study-a", "series": "us-1", "instance": "clip-1", "frameNumber": 8, "space": "us-plane-a" },
    { "id": "region-a", "kind": "segmentation", "instance": "mask-r2", "segmentNumber": 3, "source": "mr-a", "label": "small-bowel region" }
  ],
  "review": {
    "id": "question-07",
    "inputs": ["mr-a", "us-a", "region-a"],
    "presentation": "side-by-side",
    "question": "Is there independent evidence for the same wall patch at the destination?"
  },
  "provenance": { "role": "simulated-imaging-reviewer", "recordedAtS": 90 }
}
```

**B returns the answer and its limits.** The four exterior check points agree exactly by construction. Two loops remain plausible in the current US image; no validated relationship localizes that plane within the earlier MR frame. The files were accounted for, but the requested correspondence was not.

```json
{
  "format": "case-review-receipt",
  "formatVersion": "0.1",
  "id": "receipt-07-r1",
  "forHandoff": "handoff-07-r1",
  "forQuestion": "question-07",
  "subjectId": "abdomen-07",
  "clock": "demo-07",
  "accountedFor": ["mr-a", "us-a", "region-a"],
  "transfer": { "from": "A", "to": "B", "departedAtS": 120, "arrivedAtS": 300 },
  "setup": { "id": "B1", "room": "B", "support": "deck-1", "pose": "supine", "surface": "surface-b1", "breathingPhase": "unknown" },
  "current": { "id": "us-b", "kind": "US", "setup": "B1", "timeS": 315, "study": "study-b", "series": "us-2", "instance": "clip-2", "frameNumber": 6, "space": "us-plane-b" },
  "externalCheck": { "setups": ["A1", "B1"], "heldOutDistancesMm": [0, 0, 0, 0], "rmsMm": 0 },
  "internalCheck": {
    "inputs": ["region-a", "us-b"],
    "registration": "not-registered",
    "localErrorMm": null,
    "plausibleLoops": 2,
    "samePatch": "unknown",
    "reasons": ["no-verified-plane-to-volume-link", "ambiguous-loop"]
  },
  "display": { "mode": "side-by-side", "inputs": ["mr-a", "us-a", "us-b"], "crossSiteOverlay": "withheld" },
  "disposition": "hold-correspondence-claim",
  "provenance": { "role": "simulated-destination-reviewer", "recordedAtS": 330 }
}
```

The instructions are about **review**: which evidence to show, how to distinguish it and what question to answer. A consumer returns a receipt tied to the exact request revision. An unknown version, role, evidence source or unsupported instruction is reported, not executed or guessed. No field changes device state. If later evidence supports a regional match, a new dated receipt may say so without changing the old result or promoting it to a tissue-level match.

## 7. How to test the idea

**A check we can already make.** Reading the [existing teaching model](../../src/model/teaching.js) at `F03` gave these values on 2026-12-25. No human scans or registration were used.

| Script | Sample 0: circumference / A–B span | Sample 60: circumference / A–B span | What changed |
| --- | --- | --- | --- |
| Combined | 91.6 / 12.0 mm | 73.2 / 11.4 mm | The scripted shape changes while the camera stays fixed. |
| Camera only | 91.6 / 12.0 mm | 91.6 / 12.0 mm | The camera moves while the model's lengths do not. |

**Next experiment: two virtual rooms, two similar loops.** Keep the exterior identical. In one case keep a known local landmark visible; in another let two similar loops exchange places behind an occlusion. Hide the simulator's material IDs from the reader and use them only for scoring. Compare external setup alone, setup plus prior images, and setup plus independent current evidence. This needs no robot and is not implemented by today's single-segment desk.

| Challenge for a second reader | Expected result |
| --- | --- |
| Same catalog and unambiguous synthetic landmark | Resolve all named sources and recover the correct region. Score patch identity separately against hidden truth. |
| Identical surface, two plausible loops, or a feature leaving the field | Report unknown and withhold the disputed overlay, even with zero exterior error. |
| Missing plane calibration, reversed frame direction, unit or side mismatch | Name the failed spatial check. Never substitute an identity transform or a nearest fold. |
| Earlier frame shown after a tracking gap, transfer or setup change | Mark the old mapping stale. Preserve both acquisition time and what was actually displayed. |
| Subject conflict, permission change, missing object or new segmentation revision | Withhold disclosure on identity/permission failure. Otherwise report the missing or superseded source and invalidate affected comparisons. |
| Same receipt resent, or later review disagrees | Do not count a duplicate as a second observation. Preserve the previous verdict and link the new revision to it. |

Predeclare the cases. Report **correct matches, wrong matches, abstentions and unavailable inputs** out of all cases, then local error in mm only where independent truth exists. Require zero false same-patch claims in the deliberately ambiguous controls **and** correct recovery in the unambiguous controls; an always-unknown reader fails too. Compare the original and reconstructed review side by side. These test software behavior, not clinical acceptability. The open research question is whether independent, time-matched evidence of a particular jejunal wall patch exists at all in the intended setting.

## 8. One review interface for different machines

**Recommendation, 2026-12-26:** Put a small, versioned translation layer *outside* the anatomy desk. Give a reviewer one question, such as "show the ultrasound frame cited in this report beside the earlier MR image." Let different readers satisfy the same request. Never make the reviewer choose a driver. A reader must be able to say **I can show a picture, but I cannot establish when or where it was acquired**.

### Who has tried it

| Precedent | What was actually demonstrated or documented | Lesson for the proposed plugins |
| --- | --- | --- |
| **SCOT / OPeLiNK, Japan** — [Yoshimitsu et al., 2026](https://doi.org/10.1007/s11548-026-03793-y), [OPExPARK platform](https://www.opexpark.co.jp/en/product/opelink/) | The closest architectural match: device-specific providers, a common server for data and time synchronization, then applications. A separate testbed checked data structure, interruption and restart. The authors distinguish a simulated strategy desk from clinical integration logs. [Ogiwara et al., 2021](https://doi.org/10.1016/j.wneu.2020.12.114) report sharing endoscopy, navigation, monitoring and intraoperative MRI in 18 neurosurgical cases. | Borrow their distinction between connection, receipt, display and synchronization. A demonstration of coordinated information for people is not evidence of interchangeable robot behavior or better outcomes. |
| **OR.NET and ISO/IEEE 11073 Service-oriented Device Connectivity (SDC)** — [project](https://ornet.org/?page_id=5908&lang=en), [demonstrators](https://doi.org/10.1515/bmt-2017-0023), [OR-Pad](https://pmc.ncbi.nlm.nih.gov/articles/PMC9515014/) | OR-Pad separated the application displaying information from the system interpreting the surgical phase. The team exercised seven **simulated** orthopedic interventions and reported a vocabulary gap for context. [Wickel et al.](https://pmc.ncbi.nlm.nih.gov/articles/PMC10491549/#Sec14) identified gaps for matrices and plan exchange in the SDC model they assessed. | Standard messages can travel even when their clinical meaning is incomplete. Keep inferred phase, recorded event and verified finding distinct. Do not hide an unsupported plan in a generic measurement field. |
| **MD PnP [OpenICE](https://www.openice.info/docs/1_overview.html)** | A device adapter translates proprietary protocols into common data structures. A separate supervisor hosts apps and subscribes within a domain and patient context. The project includes simulators and describes itself as a [prototype](https://www.openice.info/). | Start with two synthetic sources and the same reader. A simulator must remain identifiable after translation. Context must match before combining sources. |
| **[PLUS](https://pmc.ncbi.nlm.nih.gov/articles/PMC4437531/) and OpenIGTLink** | PLUS offers a common imaging/tracking interface, calibration, recording and replay. Screen capture may omit imaging depth, zoom changes or freeze status. Its [Ultrasonix documentation](https://pluslib.readthedocs.io/en/latest/devices/DeviceSonixVideo.html) describes shared interfaces across models but dependencies on scanner software and SDK versions. | One plugin can cover a family; a software change can still break it. A video frame and a spatially calibrated ultrasound observation are different capabilities. |
| **[Vital Recorder](https://pmc.ncbi.nlm.nih.gov/articles/PMC5784161/)** | The [device catalog](https://vitaldb.net/docs/?documentId=VitalRecorder%2FSupported_Devices.md) lists overlapping measurements for Philips IntelliVue and GE Solar monitors. In the original study 4,272 of 4,335 cases were retrieved, yet **147 of those 4,272** had partial loss. [Table 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC5784161/table/Tab1/) distinguishes waveform rates from intervals between numeric updates. | Record gaps by channel, not just file-level success. A displayed number repeated across frames is not a series of independent measurements. |
| **[Collaborative Robotics Toolkit (CRTK), Su et al., 2020](https://par.nsf.gov/biblio/10207700-collaborative-robotics-toolkit-crtk-open-software-framework-surgical-robotics-research)** | A common programming interface for RAVEN-II and the da Vinci **Research Kit**, extended to simulated and other systems. This is the closest precedent for the common robot API question. | Reuse the idea of testable capabilities. A research kit is not the clinical Xi console. The paper does not establish manufacturer support for a clinical, cross-brand surgical interface. |
| **[Brainlab Buzz](https://www.brainlab.com/health-data-infrastructure/buzz-digital-or/)** | The manufacturer describes an OR hub for images, video, recording, hospital archives and third-party applications. | A potential receiving *display*, subject to the [installed product's conformance statement](#what-a-real-format-answer-looks-like). The product description is not a public plugin contract. |

The SCOT, Ogiwara, OR.NET demonstrator and CRTK comparisons use published abstracts or project documentation. No proprietary API access or compatibility testing is claimed.

**Where the standard stops.** The public scope of [IEEE/ISO 11073-10701-2024](https://standards.ieee.org/ieee/11073-10701/11715/) covers providing metrics. [IHE/HL7 SDPi 2.4.1, §1:2.3.13](https://profiles.ihe.net/DEV/SDPi/#_service_oriented_device_point_of_care_interoperability_external_control_sdpi_xc_profile) explicitly excludes external control from that release. IEEE lists [P11073-10703](https://standards.ieee.org/ieee/11073-10703/7540/) as an active standards **project** at this review. This does not mean no device can be controlled. It means reporting support is not a basis for assuming control support. Clinical actuation would require separate manufacturer-supported interfaces, intended uses, independent validation of each combination and accountable clinical oversight. It is not another permission on a replay plugin.

### What belongs in a plugin

Prefer **one adapter per documented interface and version**, with model-specific differences only where demonstrated. Match on device family, model, software/firmware release, export format, mode and enabled options, not a brand string. Reuse a standards reader when possible. Track the adapter's own version separately.

| Boundary | Responsibility | Example of an unacceptable shortcut |
| --- | --- | --- |
| Source reader | Describe supported objects, fields, units and time basis. Translate a recorded export into references and observations. Keep the original reference, original values, conversion and any lost fields. | Treat the recorder's arrival time as the sensor's exposure time. |
| Common review record | Bind identity, purpose, source revision, observation method, coverage, clock, spatial frame, uncertainty and provenance. Separate declared capability from actual evidence and independent verification. | Merge two values because both are in kPa. The [bowel measurements](../../RESEARCH.md#surface-stiffness-and-wall-integrity) show why this fails. |
| Receiving reader | Report which review presentations it supports and what it actually displayed. Distinguish original frame, derived preview, synchronized comparison and registered overlay. Return item-level reasons for rejection or loss. | Treat a thumbnail as the requested original or two synchronized views as registered anatomy. |

For example, [FHIR R5 DeviceMetric](https://hl7.org/fhir/R5/devicemetric.html#bnr) distinguishes a metric capability from an observation at a time. Keep [DICOM image references and registration evidence](#4-what-already-exists) intact. JSON binds the review together; it need not encode the video, implement a clock or replace a vendor format. An adapter can translate evidence but cannot certify it. A mapping applies only where the request, source, receiver, permissions and **this case's evidence** all agree.

### A substitution test using the same frame

Use the [existing `us-a` example](#6-two-json-messages). These are **fictional exports of the same recording**, not two machines independently observing the same tissue. The synthetic catalog establishes that `copy-1` preserves every original frame in order and uses the same clock origin. Archive frame numbers follow [DICOM's one-based convention](https://dicom.nema.org/medical/dicom/current/output/chtml/part03/sect_C.18.4.html); the second export uses a zero-based index. A screen recording has only its own display clock.

```json
{
  "format": "reader-comparison",
  "formatVersion": "0.1",
  "handoff": "handoff-07-r1",
  "evidence": "us-a",
  "catalog": {
    "copy-1": { "original": "clip-1", "frameMap": "complete-in-order", "clock": "demo-07" }
  },
  "inputs": [
    { "reader": "archive@1", "instance": "clip-1", "frameNumber": 8, "captureS": 75, "clock": "demo-07" },
    { "reader": "recorder@1", "copy": "copy-1", "index": 7, "captureMs": 75000 },
    { "reader": "preview@1", "displayIndex": 7, "displayMs": 75000, "clock": "screen-02" }
  ],
  "expected": {
    "originalFrame": { "instance": "clip-1", "frameNumber": 8, "timeS": 75, "clock": "demo-07" },
    "equivalentForFrameReview": ["archive@1", "recorder@1"],
    "previewOnly": ["preview@1"],
    "crossSiteOverlay": "withheld"
  }
}
```

The first two readers can return the same frame reference while retaining different provenance. The third can show a preview, not satisfy the original-frame request. The matching digits are misleading. **None** supplies the missing MR-to-US relationship. The existing receipt's `accountedFor` list is an inventory, not proof of fidelity; a future receipt should distinguish `original`, `derived`, `unavailable` and `unsupported` per item with a reason and the reader version.

**First experiment, offline only.** Give two independently written readers these fixtures with `expected` hidden. Check exact identity and time agreement for both valid copies. Repeat with a dropped frame and no frame map, a clock reset after restart, a changed source revision, missing calibration and an unsupported reader version. Require zero false equivalences; a calibration loss can invalidate spatial comparison without invalidating frame identity. Never silently substitute the nearest frame or reuse a stale relationship. If standard readers already pass, there is no reason to build custom drivers.

No discovery, plugin loading, new controls or connections belong in the current desk. Before even proposing a shared clinical display, test the demands on the people using it. [Yilmaz et al., 2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC13759695/) found display and role conflicts in simulation and evaluated a prototype with 11 clinicians. A common data format does not resolve those conflicts.
