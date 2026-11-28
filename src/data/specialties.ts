import type { ClinicService, Specialty } from '@/types/clinic';

export const SPECIALTIES: Specialty[] = [
  {
    id: 'spec-general-medicine',
    slug: 'general-medicine',
    name: 'General Medicine',
    shortDescription:
      'Comprehensive primary care, preventive health assessments, chronic condition continuity, and coordinated referrals.',
    fullDescription:
      'Our General Medicine physicians provide unhurried, whole-person outpatient care for acute illnesses, metabolic screening, preventive check-ups, and long-term coordination across LUMERA MEDICAL’s specialist departments.',
    clinicalApproach:
      'Appointments begin with a structured 30-minute consultation reviewing symptom timelines, lifestyle context, and baseline diagnostics without rushed turnarounds.',
    servicesOffered: [
      'Comprehensive adult health screening',
      'Hypertension & diabetes continuity care',
      'Acute respiratory & febrile consultations',
      'Pre-travel & preventive immunisation guidance',
      'Coordinated multi-specialty care planning',
    ],
    typicalVisitDurationMinutes: 30,
    imageUrl: '/images/clinic/consultation-room.jpg',
    imageAlt: 'Private General Medicine consultation suite at LUMERA MEDICAL',
    wingName: 'Ward Place Horizon Wing — Level 1',
  },
  {
    id: 'spec-cardiology',
    slug: 'cardiology',
    name: 'Cardiology',
    shortDescription:
      'Preventive cardiac evaluations, resting ECG screening, blood pressure management, and post-care monitoring.',
    fullDescription:
      'LUMERA MEDICAL’s Cardiology unit pairs serene, non-intimidating diagnostic rooms with experienced consultant cardiologists dedicated to early cardiovascular risk detection and structured ongoing heart care.',
    clinicalApproach:
      'Each consultation integrates cardiovascular risk profiling with clear, actionable guidance tailored to patients and families.',
    servicesOffered: [
      'Preventive cardiovascular risk profiling',
      '12-lead ECG & outpatient rhythm review',
      'Resistant hypertension & lipid management',
      'Post-discharge cardiac follow-up clinics',
      'Pre-operative medical cardiac clearance',
    ],
    typicalVisitDurationMinutes: 30,
    imageUrl: '/images/specialties/cardiology.jpg',
    imageAlt: 'Cardiology diagnostics and ECG suite with natural lighting',
    wingName: 'Ward Place Horizon Wing — Cardiac Suite',
  },
  {
    id: 'spec-dermatology',
    slug: 'dermatology',
    name: 'Dermatology',
    shortDescription:
      'Evidence-led clinical dermatology for skin, hair, scalp, and pigmentary conditions in tropical climates.',
    fullDescription:
      'Designed around Sri Lanka’s climate and skin health needs, our Dermatology clinic addresses inflammatory skin conditions, pediatric eczema, hair disorders, and routine skin lesion checks in calm private suites.',
    clinicalApproach:
      'Consultations emphasize accurate visual assessment, dermatoscopic examination, and sustainable daily skin barrier regimens.',
    servicesOffered: [
      'Clinical eczema, psoriasis & dermatitis care',
      'Acne & post-inflammatory pigment management',
      'Hair & scalp trichology consultations',
      'Digital dermatoscopy mole & lesion checks',
      'Tropical fungal & allergy skin evaluations',
    ],
    typicalVisitDurationMinutes: 30,
    imageUrl: '/images/specialties/dermatology.jpg',
    imageAlt: 'Calm Dermatology examination and skin wellness suite',
    wingName: 'Garden Courtyard Suites — Level 2',
  },
  {
    id: 'spec-pediatrics',
    slug: 'pediatrics',
    name: 'Pediatrics',
    shortDescription:
      'Gentle infant, child, and adolescent medical care covering growth milestones, nutrition, and acute visits.',
    fullDescription:
      'Our Pediatrics department welcomes families into calm, sunlit spaces thoughtfully designed to ease anxiety for young children while providing thorough developmental and medical support for parents.',
    clinicalApproach:
      'Unhurried appointments give caregivers space to discuss growth charts, nutrition, school readiness, and preventive childhood care.',
    servicesOffered: [
      'Newborn & infant developmental checks',
      'Childhood immunisation schedule guidance',
      'Pediatric respiratory & allergy consultations',
      'Growth, nutrition & adolescent wellness',
      'Same-week follow-up reviews for parents',
    ],
    typicalVisitDurationMinutes: 30,
    imageUrl: '/images/specialties/pediatrics.jpg',
    imageAlt: 'Warm oak and sage Pediatric waiting lounge with garden view',
    wingName: 'Ward Place Horizon Wing — Ground Floor',
  },
  {
    id: 'spec-orthopedics',
    slug: 'orthopedics',
    name: 'Orthopedics',
    shortDescription:
      'Joint, spine, sports injury, and mobility assessments integrated closely with on-site physiotherapy.',
    fullDescription:
      'LUMERA MEDICAL’s Orthopedics unit focuses on conservative and surgical-opinion musculoskeletal consultations for knee, shoulder, spine, and sports-related conditions.',
    clinicalApproach:
      'Orthopedic consultants collaborate directly with our Level 3 Rehabilitation Studio to coordinate conservative recovery plans wherever appropriate.',
    servicesOffered: [
      'Knee, hip & shoulder joint evaluations',
      'Spine & posture discomfort assessments',
      'Sports ligament & tendon injury clinics',
      'Osteoarthritis mobility planning',
      'Post-fracture recovery & imaging review',
    ],
    typicalVisitDurationMinutes: 30,
    imageUrl: '/images/specialties/orthopedics.jpg',
    imageAlt: 'Orthopedics and clinical care team inside LUMERA MEDICAL',
    wingName: 'Mobility & Restorative Wing — Level 3',
  },
  {
    id: 'spec-dental-care',
    slug: 'dental-care',
    name: 'Dental Care',
    shortDescription:
      'Preventive oral health, restorative dentistry, gentle hygiene visits, and calm patient-paced treatment.',
    fullDescription:
      'Our Dental Care suites pair quiet architectural acoustic insulation with attentive clinicians who explain every step of preventive hygiene, restorative fillings, and alignment planning clearly.',
    clinicalApproach:
      'Focused on minimally invasive dentistry, comfortable appointment pacing, and long-term preventive oral hygiene.',
    servicesOffered: [
      'Comprehensive oral & periodontal check-ups',
      'Gentle scaling, polishing & preventive care',
      'Tooth-coloured restorative dentistry',
      'Paediatric first dental visits',
      'Crown, bridge & bite alignment consultations',
    ],
    typicalVisitDurationMinutes: 45,
    imageUrl: '/images/specialties/dental-care.jpg',
    imageAlt: 'Minimalist private Dental Care suite at LUMERA MEDICAL',
    wingName: 'Mobility & Restorative Wing — Dental Suite',
  },
  {
    id: 'spec-womens-health',
    slug: 'womens-health',
    name: "Women's Health",
    shortDescription:
      'Discreet, compassionate gynaecological wellness, maternal guidance, and hormonal health consultations.',
    fullDescription:
      'Situated in a dedicated quiet wing with private waiting alcoves, Women’s Health at LUMERA MEDICAL provides respectful, unhurried care across preventive screening, reproductive health, and perimenopause support.',
    clinicalApproach:
      'Every consultation prioritizes dignity, privacy, clear communication, and continuous care across every stage of life.',
    servicesOffered: [
      'Preventive well-woman health screenings',
      'Antenatal & postnatal guidance clinics',
      'Menstrual & hormonal balance consultations',
      'PCOS & metabolic lifestyle planning',
      'Perimenopause & bone health support',
    ],
    typicalVisitDurationMinutes: 30,
    imageUrl: '/images/specialties/womens-health.jpg',
    imageAlt: "Private Women's Health consultation and lounge suite",
    wingName: 'Garden Courtyard Suites — Level 2',
  },
  {
    id: 'spec-physiotherapy',
    slug: 'physiotherapy',
    name: 'Physiotherapy',
    shortDescription:
      'One-on-one musculoskeletal rehabilitation, posture restoration, and post-operative mobility sessions.',
    fullDescription:
      'In a sunlit timber-floored studio overlooking our courtyard garden, LUMERA MEDICAL physiotherapists provide hands-on manual therapy and progressive movement plans tailored to daily life and sport.',
    clinicalApproach:
      '45-minute dedicated one-on-one sessions combining movement diagnostics, manual mobilisation, and clear home exercise progression.',
    servicesOffered: [
      'Sports injury & return-to-run rehabilitation',
      'Neck, lumbar & ergonomic posture therapy',
      'Post-orthopaedic surgery mobility care',
      'Balance, gait & active ageing programmes',
      'Pelvic floor & postnatal core recovery',
    ],
    typicalVisitDurationMinutes: 45,
    imageUrl: '/images/specialties/physiotherapy.jpg',
    imageAlt: 'Sunlit oak-floored Physiotherapy and rehabilitation studio',
    wingName: 'Mobility & Restorative Wing — Rehab Studio',
  },
];

export const CLINIC_SERVICES: ClinicService[] = SPECIALTIES.map((spec) => ({
  id: `srv-${spec.slug}`,
  name: `${spec.name} Outpatient Consultation`,
  specialtySlug: spec.slug,
  durationMinutes: spec.typicalVisitDurationMinutes,
  baseFeeLkr:
    spec.slug === 'orthopedics'
      ? 6800
      : spec.slug === 'cardiology'
      ? 6500
      : spec.slug === 'womens-health'
      ? 6000
      : spec.slug === 'dermatology'
      ? 5200
      : spec.slug === 'pediatrics'
      ? 4700
      : spec.slug === 'general-medicine'
      ? 4250
      : spec.slug === 'dental-care'
      ? 4200
      : 3800,
  mode: 'In-Person / Video (Where Eligible)',
  description: spec.shortDescription,
}));
