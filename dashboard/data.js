// Generated from the thirteen source tables. Every value traces to a lab report.
const DATA = {
 "dim_project": [
  {
   "project_id": "P01",
   "project": "Synthetic promoter library",
   "lab": "Davey Laboratory",
   "course": "BIOC 3620",
   "domain": "Molecular biology",
   "role": "Undergraduate researcher",
   "term_start": "2024-01-01",
   "term_end": "2024-04-15",
   "authorship": "Sole author",
   "source_document": "Experiential Learning Final Report"
  },
  {
   "project_id": "P02",
   "project": "Antifreeze protein characterisation",
   "lab": "Ewart Laboratory",
   "course": null,
   "domain": "Protein biochemistry",
   "role": "Lab assistant",
   "term_start": "2025-01-01",
   "term_end": "2025-04-30",
   "authorship": null,
   "source_document": "Fraction micrographs, 20 Mar 2025"
  },
  {
   "project_id": "P03",
   "project": "Aldolase purification and inhibition",
   "lab": "BIOC 3700 Laboratory",
   "course": "BIOC 3700",
   "domain": "Protein biochemistry",
   "role": "First and corresponding author",
   "term_start": "2024-01-01",
   "term_end": "2024-04-30",
   "authorship": "First author",
   "source_document": "Foundation + Inquiry reports"
  },
  {
   "project_id": "P04",
   "project": "Clinical diagnostic case study",
   "lab": "BIOC 3300 Laboratory",
   "course": "BIOC 3300",
   "domain": "Clinical biochemistry",
   "role": "Team member (protein assay, diagnosis)",
   "term_start": "2024-01-01",
   "term_end": "2024-04-30",
   "authorship": "Team of 4",
   "source_document": "BIOC 3300 Patient Report"
  },
  {
   "project_id": "P05",
   "project": "Wheat genome extraction",
   "lab": "BIOC 3400 Laboratory",
   "course": "BIOC 3400",
   "domain": "Molecular biology",
   "role": "Co-author",
   "term_start": "2023-09-01",
   "term_end": "2023-12-31",
   "authorship": "Co-author",
   "source_document": "NAC69-1 poster"
  }
 ],
 "dim_technique": [
  {
   "technique_id": "T01",
   "technique": "Cyclic ligation assembly",
   "category": "Nucleic acid construction"
  },
  {
   "technique_id": "T02",
   "technique": "Touchdown PCR",
   "category": "Nucleic acid construction"
  },
  {
   "technique_id": "T03",
   "technique": "SOE-PCR",
   "category": "Nucleic acid construction"
  },
  {
   "technique_id": "T04",
   "technique": "Restriction digest",
   "category": "Nucleic acid construction"
  },
  {
   "technique_id": "T05",
   "technique": "Ligation cloning",
   "category": "Nucleic acid construction"
  },
  {
   "technique_id": "T06",
   "technique": "Electroporation",
   "category": "Microbiology"
  },
  {
   "technique_id": "T07",
   "technique": "Plasmid mini-prep",
   "category": "Microbiology"
  },
  {
   "technique_id": "T08",
   "technique": "Agarose gel electrophoresis",
   "category": "Purification and analysis"
  },
  {
   "technique_id": "T09",
   "technique": "Gel extraction",
   "category": "Purification and analysis"
  },
  {
   "technique_id": "T10",
   "technique": "UV spectrophotometry",
   "category": "Purification and analysis"
  },
  {
   "technique_id": "T11",
   "technique": "Size-exclusion chromatography",
   "category": "Protein separation"
  },
  {
   "technique_id": "T12",
   "technique": "Column chromatography",
   "category": "Protein separation"
  },
  {
   "technique_id": "T13",
   "technique": "SDS-PAGE",
   "category": "Protein separation"
  },
  {
   "technique_id": "T14",
   "technique": "ELISA",
   "category": "Protein assay"
  },
  {
   "technique_id": "T15",
   "technique": "Bradford protein assay",
   "category": "Protein assay"
  },
  {
   "technique_id": "T16",
   "technique": "Coupled enzyme assay",
   "category": "Protein assay"
  },
  {
   "technique_id": "T17",
   "technique": "Ammonium sulfate fractionation",
   "category": "Protein separation"
  },
  {
   "technique_id": "T18",
   "technique": "Dialysis",
   "category": "Protein separation"
  },
  {
   "technique_id": "T19",
   "technique": "Enzyme kinetics (MM / LB)",
   "category": "Data analysis"
  },
  {
   "technique_id": "T20",
   "technique": "Phenol extraction",
   "category": "Nucleic acid construction"
  },
  {
   "technique_id": "T21",
   "technique": "PEG precipitation",
   "category": "Nucleic acid construction"
  },
  {
   "technique_id": "T22",
   "technique": "Ice-crystal morphology screening",
   "category": "Protein assay"
  },
  {
   "technique_id": "T23",
   "technique": "Primer design (SnapGene / UNAFold)",
   "category": "In silico"
  }
 ],
 "bridge_project_technique": [
  {
   "project_id": "P01",
   "technique_id": "T01"
  },
  {
   "project_id": "P01",
   "technique_id": "T02"
  },
  {
   "project_id": "P01",
   "technique_id": "T03"
  },
  {
   "project_id": "P01",
   "technique_id": "T04"
  },
  {
   "project_id": "P01",
   "technique_id": "T05"
  },
  {
   "project_id": "P01",
   "technique_id": "T06"
  },
  {
   "project_id": "P01",
   "technique_id": "T07"
  },
  {
   "project_id": "P01",
   "technique_id": "T08"
  },
  {
   "project_id": "P01",
   "technique_id": "T09"
  },
  {
   "project_id": "P01",
   "technique_id": "T10"
  },
  {
   "project_id": "P01",
   "technique_id": "T23"
  },
  {
   "project_id": "P02",
   "technique_id": "T11"
  },
  {
   "project_id": "P02",
   "technique_id": "T12"
  },
  {
   "project_id": "P02",
   "technique_id": "T13"
  },
  {
   "project_id": "P02",
   "technique_id": "T14"
  },
  {
   "project_id": "P02",
   "technique_id": "T10"
  },
  {
   "project_id": "P02",
   "technique_id": "T22"
  },
  {
   "project_id": "P03",
   "technique_id": "T17"
  },
  {
   "project_id": "P03",
   "technique_id": "T18"
  },
  {
   "project_id": "P03",
   "technique_id": "T13"
  },
  {
   "project_id": "P03",
   "technique_id": "T15"
  },
  {
   "project_id": "P03",
   "technique_id": "T16"
  },
  {
   "project_id": "P03",
   "technique_id": "T19"
  },
  {
   "project_id": "P04",
   "technique_id": "T15"
  },
  {
   "project_id": "P04",
   "technique_id": "T16"
  },
  {
   "project_id": "P04",
   "technique_id": "T10"
  },
  {
   "project_id": "P05",
   "technique_id": "T20"
  },
  {
   "project_id": "P05",
   "technique_id": "T21"
  },
  {
   "project_id": "P05",
   "technique_id": "T08"
  },
  {
   "project_id": "P05",
   "technique_id": "T04"
  },
  {
   "project_id": "P05",
   "technique_id": "T10"
  },
  {
   "project_id": "P05",
   "technique_id": "T23"
  },
  {
   "project_id": "P05",
   "technique_id": "T02"
  }
 ],
 "fact_purification": [
  {
   "project_id": "P03",
   "fraction": 1,
   "stage": "Crude lysate, pH 7.50",
   "volume_ml": 28.3,
   "activity_u_per_ml": 17.69,
   "total_units": 500.71,
   "protein_mg_per_ml": 29.22,
   "total_protein_mg": 826.9,
   "specific_activity_u_per_mg": 0.606,
   "yield_pct": 100.0,
   "fold_purification": 1.0
  },
  {
   "project_id": "P03",
   "fraction": 2,
   "stage": "54% AS supernatant",
   "volume_ml": 30.5,
   "activity_u_per_ml": 1.246,
   "total_units": 38.003,
   "protein_mg_per_ml": 2.64,
   "total_protein_mg": 80.52,
   "specific_activity_u_per_mg": 0.472,
   "yield_pct": 7.59,
   "fold_purification": 0.779
  },
  {
   "project_id": "P03",
   "fraction": 3,
   "stage": "54% AS precipitate, redissolved",
   "volume_ml": 6.0,
   "activity_u_per_ml": 17.44,
   "total_units": 104.6,
   "protein_mg_per_ml": 8.18,
   "total_protein_mg": 49.08,
   "specific_activity_u_per_mg": 2.131,
   "yield_pct": 20.89,
   "fold_purification": 3.52
  },
  {
   "project_id": "P03",
   "fraction": 4,
   "stage": "After dialysis",
   "volume_ml": 6.0,
   "activity_u_per_ml": 7.48,
   "total_units": 44.86,
   "protein_mg_per_ml": 1.483,
   "total_protein_mg": 8.898,
   "specific_activity_u_per_mg": 5.042,
   "yield_pct": 8.959,
   "fold_purification": 8.326
  }
 ],
 "fact_kinetics": [
  {
   "project_id": "P03",
   "condition": "Uninhibited",
   "inhibitor_class": "None",
   "vmax_mm_per_min": 0.0847,
   "km_mm": 1.445,
   "expected_behaviour": "Baseline",
   "observed_behaviour": "Baseline",
   "matched_expectation": null,
   "interpretable": "TRUE"
  },
  {
   "project_id": "P03",
   "condition": "GAP + DHAP",
   "inhibitor_class": "Non-covalent (product)",
   "vmax_mm_per_min": 0.069,
   "km_mm": 1.025,
   "expected_behaviour": "Km rises, Vmax flat",
   "observed_behaviour": "Both fell",
   "matched_expectation": "FALSE",
   "interpretable": "TRUE"
  },
  {
   "project_id": "P03",
   "condition": "Phenylglyoxal",
   "inhibitor_class": "Covalent (arginine)",
   "vmax_mm_per_min": 0.0957,
   "km_mm": 0.431,
   "expected_behaviour": "Km rises, Vmax flat",
   "observed_behaviour": "Km fell ~4x, Vmax rose",
   "matched_expectation": "FALSE",
   "interpretable": "TRUE"
  },
  {
   "project_id": "P03",
   "condition": "Carboxypeptidase A",
   "inhibitor_class": "Proteolytic",
   "vmax_mm_per_min": 0.0301,
   "km_mm": 0.137,
   "expected_behaviour": "Activity falls",
   "observed_behaviour": "Km fell ~12x",
   "matched_expectation": "FALSE",
   "interpretable": "TRUE"
  },
  {
   "project_id": "P03",
   "condition": "Sodium borohydride",
   "inhibitor_class": "Covalent (Schiff base)",
   "vmax_mm_per_min": null,
   "km_mm": null,
   "expected_behaviour": "NADH falls",
   "observed_behaviour": "NADH rose",
   "matched_expectation": "FALSE",
   "interpretable": "FALSE"
  },
  {
   "project_id": "P03",
   "condition": "DHAP alone",
   "inhibitor_class": "Non-covalent (product)",
   "vmax_mm_per_min": null,
   "km_mm": null,
   "expected_behaviour": "Competitive",
   "observed_behaviour": "Assay consumes analyte",
   "matched_expectation": "FALSE",
   "interpretable": "FALSE"
  }
 ],
 "fact_expression": [
  {
   "project_id": "P01",
   "variant": "ASN",
   "operator": "TGT",
   "e0_uninduced": 0.048,
   "e0_sd": 0.013,
   "e2_induced": 0.498,
   "e2_sd": 0.02,
   "fold_induction": 10.375
  },
  {
   "project_id": "P01",
   "variant": "KSN",
   "operator": "TGT",
   "e0_uninduced": 0.053,
   "e0_sd": 0.004,
   "e2_induced": 0.747,
   "e2_sd": 0.037,
   "fold_induction": 14.094
  },
  {
   "project_id": "P01",
   "variant": "PSN",
   "operator": "TGT",
   "e0_uninduced": 0.036,
   "e0_sd": 0.002,
   "e2_induced": 0.448,
   "e2_sd": 0.018,
   "fold_induction": 12.444
  },
  {
   "project_id": "P01",
   "variant": "TSN",
   "operator": "TGT",
   "e0_uninduced": 0.105,
   "e0_sd": 0.013,
   "e2_induced": 0.915,
   "e2_sd": 0.043,
   "fold_induction": 8.714
  },
  {
   "project_id": "P01",
   "variant": "AAN",
   "operator": "TGT",
   "e0_uninduced": 0.165,
   "e0_sd": 0.007,
   "e2_induced": 0.925,
   "e2_sd": 0.026,
   "fold_induction": 5.606
  },
  {
   "project_id": "P01",
   "variant": "AGN",
   "operator": "TGT",
   "e0_uninduced": 0.312,
   "e0_sd": 0.035,
   "e2_induced": 1.015,
   "e2_sd": 0.028,
   "fold_induction": 3.253
  },
  {
   "project_id": "P01",
   "variant": "CAN",
   "operator": "TGT",
   "e0_uninduced": 0.408,
   "e0_sd": 0.022,
   "e2_induced": 1.038,
   "e2_sd": 0.029,
   "fold_induction": 2.544
  },
  {
   "project_id": "P01",
   "variant": "GAN",
   "operator": "TGT",
   "e0_uninduced": 0.209,
   "e0_sd": 0.041,
   "e2_induced": 0.963,
   "e2_sd": 0.027,
   "fold_induction": 4.608
  },
  {
   "project_id": "P01",
   "variant": "HAN",
   "operator": "TGT",
   "e0_uninduced": 0.089,
   "e0_sd": 0.005,
   "e2_induced": 0.929,
   "e2_sd": 0.026,
   "fold_induction": 10.438
  },
  {
   "project_id": "P01",
   "variant": "IAN",
   "operator": "TGT",
   "e0_uninduced": 0.066,
   "e0_sd": 0.013,
   "e2_induced": 0.553,
   "e2_sd": 0.015,
   "fold_induction": 8.379
  },
  {
   "project_id": "P01",
   "variant": "IAY",
   "operator": "TGT",
   "e0_uninduced": 0.156,
   "e0_sd": 0.039,
   "e2_induced": 0.938,
   "e2_sd": 0.026,
   "fold_induction": 6.013
  },
  {
   "project_id": "P01",
   "variant": "IGN",
   "operator": "TGT",
   "e0_uninduced": 0.16,
   "e0_sd": 0.032,
   "e2_induced": 0.968,
   "e2_sd": 0.027,
   "fold_induction": 6.05
  },
  {
   "project_id": "P01",
   "variant": "SAH",
   "operator": "TGT",
   "e0_uninduced": 0.364,
   "e0_sd": 0.046,
   "e2_induced": 1.092,
   "e2_sd": 0.031,
   "fold_induction": 3.0
  },
  {
   "project_id": "P01",
   "variant": "SAN",
   "operator": "TGT",
   "e0_uninduced": 0.086,
   "e0_sd": 0.004,
   "e2_induced": 0.756,
   "e2_sd": 0.021,
   "fold_induction": 8.791
  }
 ],
 "fact_purity_qc": [
  {
   "project_id": "P01",
   "sample": "TD-PCR elution (prep 1)",
   "a230": null,
   "a260": null,
   "a280": null,
   "ratio_260_280": 1.97,
   "ratio_260_230": 1.89,
   "concentration_ng_per_ul": 65.9,
   "nucleic_acid_type": "DNA"
  },
  {
   "project_id": "P01",
   "sample": "TD-PCR elution (prep 2, repeat)",
   "a230": null,
   "a260": null,
   "a280": null,
   "ratio_260_280": 1.97,
   "ratio_260_230": 1.89,
   "concentration_ng_per_ul": 33.7,
   "nucleic_acid_type": "DNA"
  },
  {
   "project_id": "P01",
   "sample": "Digested insert",
   "a230": null,
   "a260": null,
   "a280": null,
   "ratio_260_280": 2.01,
   "ratio_260_230": null,
   "concentration_ng_per_ul": 14.5,
   "nucleic_acid_type": "DNA"
  },
  {
   "project_id": "P05",
   "sample": "Wheat DNA",
   "a230": 0.164,
   "a260": 0.418,
   "a280": 0.206,
   "ratio_260_280": 2.029,
   "ratio_260_230": 2.549,
   "concentration_ng_per_ul": null,
   "nucleic_acid_type": "DNA"
  },
  {
   "project_id": "P05",
   "sample": "Wheat HMW RNA",
   "a230": 0.061,
   "a260": 0.166,
   "a280": 0.071,
   "ratio_260_280": 2.338,
   "ratio_260_230": 2.721,
   "concentration_ng_per_ul": null,
   "nucleic_acid_type": "RNA"
  },
  {
   "project_id": "P05",
   "sample": "Wheat LMW RNA",
   "a230": 0.131,
   "a260": 0.406,
   "a280": 0.207,
   "ratio_260_280": 1.961,
   "ratio_260_230": 3.099,
   "concentration_ng_per_ul": null,
   "nucleic_acid_type": "RNA"
  }
 ],
 "fact_assay_panel": [
  {
   "project_id": "P04",
   "assay": "Dipstick urinalysis",
   "method": "Colorimetric strip",
   "wavelength_nm": null,
   "result_value": null,
   "result_unit": null,
   "result_text": "Blood +++, protein 30-100 mg/dL",
   "verdict": "Abnormal",
   "condition_ruled_out": null,
   "run_by_me": "FALSE"
  },
  {
   "project_id": "P04",
   "assay": "Creatinine",
   "method": "Jaffe reaction, picric acid",
   "wavelength_nm": 492,
   "result_value": null,
   "result_unit": null,
   "result_text": "Markedly low",
   "verdict": "Abnormal",
   "condition_ruled_out": null,
   "run_by_me": "FALSE"
  },
  {
   "project_id": "P04",
   "assay": "Total protein",
   "method": "Bradford dye binding, BSA standard",
   "wavelength_nm": 595,
   "result_value": 3.07,
   "result_unit": "mg/mL",
   "result_text": "Elevated",
   "verdict": "Abnormal",
   "condition_ruled_out": null,
   "run_by_me": "TRUE"
  },
  {
   "project_id": "P04",
   "assay": "Lactate dehydrogenase",
   "method": "Pyruvate + NADH coupled",
   "wavelength_nm": 350,
   "result_value": 0,
   "result_unit": "U/L",
   "result_text": "No meaningful activity",
   "verdict": "Normal",
   "condition_ruled_out": "Urinary tract infection",
   "run_by_me": "FALSE"
  },
  {
   "project_id": "P04",
   "assay": "Alanine transaminase",
   "method": "ALT-LDH coupled",
   "wavelength_nm": 340,
   "result_value": 0.19,
   "result_unit": "U/L",
   "result_text": "Within normal",
   "verdict": "Normal",
   "condition_ruled_out": "Liver damage",
   "run_by_me": "FALSE"
  },
  {
   "project_id": "P04",
   "assay": "Glucose",
   "method": "Hexokinase-G6PDH coupled",
   "wavelength_nm": 340,
   "result_value": 0.511,
   "result_unit": "mmol/L",
   "result_text": "Within healthy range to 0.8",
   "verdict": "Normal",
   "condition_ruled_out": "Diabetes",
   "run_by_me": "FALSE"
  }
 ],
 "fact_standard_curve": [
  {
   "project_id": "P04",
   "curve": "BSA Bradford",
   "x_value": 0.0,
   "x_unit": "mg/mL",
   "y_absorbance": 0.396
  },
  {
   "project_id": "P04",
   "curve": "BSA Bradford",
   "x_value": 0.2,
   "x_unit": "mg/mL",
   "y_absorbance": 0.544
  },
  {
   "project_id": "P04",
   "curve": "BSA Bradford",
   "x_value": 0.4,
   "x_unit": "mg/mL",
   "y_absorbance": 0.76
  },
  {
   "project_id": "P04",
   "curve": "BSA Bradford",
   "x_value": 0.6,
   "x_unit": "mg/mL",
   "y_absorbance": 0.78
  },
  {
   "project_id": "P04",
   "curve": "BSA Bradford",
   "x_value": 0.8,
   "x_unit": "mg/mL",
   "y_absorbance": 1.11
  },
  {
   "project_id": "P04",
   "curve": "BSA Bradford",
   "x_value": 1.0,
   "x_unit": "mg/mL",
   "y_absorbance": 1.055
  }
 ],
 "fact_patient_dilution": [
  {
   "project_id": "P04",
   "dilution": "Neat",
   "dilution_factor": 1,
   "a595": 1.6,
   "on_curve": "FALSE",
   "derived_conc_mg_per_ml": null
  },
  {
   "project_id": "P04",
   "dilution": "1/3",
   "dilution_factor": 3,
   "a595": 1.04,
   "on_curve": "TRUE (saturating region)",
   "derived_conc_mg_per_ml": 2.61
  },
  {
   "project_id": "P04",
   "dilution": "1/9",
   "dilution_factor": 9,
   "a595": 0.66,
   "on_curve": "TRUE (mid-curve)",
   "derived_conc_mg_per_ml": 3.07
  }
 ],
 "fact_fraction_screen": [
  {
   "project_id": "P02",
   "fraction": 26,
   "micrograph_count": 3,
   "image_sequence": "1-3",
   "sample_label": "Stickleback",
   "capture_date": "2025-03-20"
  },
  {
   "project_id": "P02",
   "fraction": 27,
   "micrograph_count": 1,
   "image_sequence": 4,
   "sample_label": "Stickleback",
   "capture_date": "2025-03-20"
  },
  {
   "project_id": "P02",
   "fraction": 28,
   "micrograph_count": 2,
   "image_sequence": "5-6",
   "sample_label": "Stickleback",
   "capture_date": "2025-03-20"
  },
  {
   "project_id": "P02",
   "fraction": 29,
   "micrograph_count": 2,
   "image_sequence": "7-8",
   "sample_label": "Stickleback",
   "capture_date": "2025-03-20"
  },
  {
   "project_id": "P02",
   "fraction": 30,
   "micrograph_count": 1,
   "image_sequence": 9,
   "sample_label": "Stickleback",
   "capture_date": "2025-03-20"
  },
  {
   "project_id": "P02",
   "fraction": 31,
   "micrograph_count": 1,
   "image_sequence": 10,
   "sample_label": "Stickleback",
   "capture_date": "2025-03-20"
  },
  {
   "project_id": "P02",
   "fraction": 32,
   "micrograph_count": 2,
   "image_sequence": "11-12",
   "sample_label": "Stickleback",
   "capture_date": "2025-03-20"
  },
  {
   "project_id": "P02",
   "fraction": 37,
   "micrograph_count": 1,
   "image_sequence": 13,
   "sample_label": "Stickleback",
   "capture_date": "2025-03-20"
  }
 ],
 "fact_build_stage": [
  {
   "project_id": "P01",
   "stage_no": 1,
   "stage": "Primer and oligo design",
   "conditions": "UNAFold, DNAMelt, MFold",
   "product": "Ordered oligos",
   "product_bp": null
  },
  {
   "project_id": "P01",
   "stage_no": 2,
   "stage": "Cyclic ligation assembly",
   "conditions": "T4 PNK + T4 ligase, 37/16/25 C",
   "product": "Cassette",
   "product_bp": 127
  },
  {
   "project_id": "P01",
   "stage_no": 3,
   "stage": "Touchdown PCR",
   "conditions": "78 to 58 C, 21 cycles, Q5",
   "product": "Amplified cassette",
   "product_bp": 150
  },
  {
   "project_id": "P01",
   "stage_no": 4,
   "stage": "Gel extraction",
   "conditions": "2% agarose, 120 V, 1 h",
   "product": "Purified band",
   "product_bp": 150
  },
  {
   "project_id": "P01",
   "stage_no": 5,
   "stage": "SOE-PCR",
   "conditions": "Ta 64 C and 68 C, 25 cycles",
   "product": "Spliced construct",
   "product_bp": 1054
  },
  {
   "project_id": "P01",
   "stage_no": 6,
   "stage": "Clean-up and double digest",
   "conditions": "NdeI + BamHI, CutSmart, 37 C",
   "product": "Sticky-ended insert",
   "product_bp": 1054
  },
  {
   "project_id": "P01",
   "stage_no": 7,
   "stage": "Ligation",
   "conditions": "6 x (16/28 C), T4 ligase",
   "product": "Recombinant plasmid",
   "product_bp": null
  },
  {
   "project_id": "P01",
   "stage_no": 8,
   "stage": "Electroporation",
   "conditions": "OD600 0.4-0.6, 1.8 kV",
   "product": "Transformants",
   "product_bp": null
  },
  {
   "project_id": "P01",
   "stage_no": 9,
   "stage": "Mini-prep",
   "conditions": "30 mL, 12-18 h, n = 6",
   "product": "Plasmid eluate",
   "product_bp": null
  }
 ],
 "fact_outcome": [
  {
   "project_id": "P01",
   "metric": "Transformation efficiency",
   "value": 4000000000.0,
   "unit": "CFU per ug",
   "note": "Top of the 1e8-1e9 working band"
  },
  {
   "project_id": "P01",
   "metric": "Repressor variants screened",
   "value": 14,
   "unit": "variants",
   "note": "LacI DBD triple mutants"
  },
  {
   "project_id": "P01",
   "metric": "Best fold induction",
   "value": 14.1,
   "unit": "fold",
   "note": "KSN variant"
  },
  {
   "project_id": "P03",
   "metric": "Maximum fold purification",
   "value": 8.326,
   "unit": "fold",
   "note": "Fraction 4"
  },
  {
   "project_id": "P03",
   "metric": "Yield at maximum purity",
   "value": 8.959,
   "unit": "percent",
   "note": "Fraction 4"
  },
  {
   "project_id": "P03",
   "metric": "Kinetic conditions tested",
   "value": 6,
   "unit": "experiments",
   "note": "4 interpretable"
  },
  {
   "project_id": "P02",
   "metric": "Chromatography fractions screened",
   "value": 8,
   "unit": "fractions",
   "note": "13 micrographs"
  },
  {
   "project_id": "P04",
   "metric": "Assays in panel",
   "value": 6,
   "unit": "assays",
   "note": "3 normal, 3 abnormal"
  },
  {
   "project_id": "P04",
   "metric": "Conditions excluded",
   "value": 3,
   "unit": "conditions",
   "note": "Diabetes, liver damage, UTI"
  },
  {
   "project_id": "P05",
   "metric": "Nucleic acid fractions",
   "value": 3,
   "unit": "fractions",
   "note": "DNA, HMW RNA, LMW RNA"
  },
  {
   "project_id": "P05",
   "metric": "PCR reactions amplified",
   "value": 0,
   "unit": "reactions",
   "note": "Positive control also failed"
  }
 ],
 "fit_standard_curve": {
  "slope": 0.7161,
  "intercept": 0.4161,
  "r2": 0.9256
 }
};
