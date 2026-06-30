USE agrosphere_db;

ALTER TABLE schemes
MODIFY official_website TEXT;

ALTER TABLE schemes
MODIFY guideline_url TEXT;

ALTER TABLE schemes
MODIFY apply_link TEXT;

SELECT
*
FROM schemes
WHERE slug = 'phms';


INSERT INTO schemes (title, description, eligibility, benefits, region, crops, created_at)
VALUES
(
 'PM Kisan Samman Nidhi',
 'Income support scheme for farmers',
 'Small and marginal farmers',
 '₹6000 per year',
 'All',
 'All',
 NOW()
),
(
 'Soil Health Card Scheme',
 'Provides soil testing and fertilizer recommendations',
 'All farmers',
 'Free soil testing',
 'All',
 'All',
 NOW()
),
(
 'Pradhan Mantri Fasal Bima Yojana',
 'Crop insurance scheme',
 'Farmers growing notified crops',
 'Insurance coverage',
 'All',
 'Rice,Wheat',
 NOW()
);




INSERT INTO schemes (
id,
active,
application_mode,
apply_link,
benefits,
created_at,
crops,
description,
documents_required,
eligibility,
ministry,
state,
scheme_code,
scheme_type,
title
) VALUES
(1,1,'Online','https://pmkisan.gov.in','₹6000 per year in 3 installments.','2026-02-02 12:22:09','All','Income support scheme providing financial assistance to farmers.','Aadhaar Card, Land Records, Bank Account','Small and marginal farmers owning cultivable land.','Ministry of Agriculture & Farmers Welfare','All','PMKISAN','Central','Pradhan Mantri Kisan Samman Nidhi'),

(2,1,'Online','https://pmfby.gov.in','Insurance coverage against crop loss.','2026-02-02 12:22:09','Rice,Wheat,Maize','Crop insurance scheme to protect farmers from crop failure.','Aadhaar Card, Land Records','Farmers growing notified crops.','Ministry of Agriculture & Farmers Welfare','All','PMFBY','Central','Pradhan Mantri Fasal Bima Yojana'),

(3,1,'Online','https://soilhealth.dac.gov.in','Free soil testing.','2026-02-02 12:22:09','All','Provides soil testing and fertilizer recommendations.','Aadhaar Card','All farmers.','Ministry of Agriculture & Farmers Welfare','All','SHC','Central','Soil Health Card Scheme'),

(4,1,'Online / Bank','https://www.india.gov.in/spotlight/kisan-credit-card-kcc','Short-term loans at subsidized interest rates.','2026-02-02 12:43:57','All','Provides timely access to credit for farmers for cultivation and allied activities.','Aadhaar, Land Records, Bank Passbook','All farmers including tenant farmers.','Ministry of Agriculture & Farmers Welfare','All','KCC','Central','Kisan Credit Card Scheme'),

(5,1,'Online','https://pgsindia-ncof.gov.in','Financial assistance for organic inputs.','2026-02-02 12:43:57','Organic Crops','Promotes organic farming through cluster-based approach.','Aadhaar, Land Records','Farmers practicing organic farming.','Ministry of Agriculture & Farmers Welfare','All','PKVY','Central','Paramparagat Krishi Vikas Yojana'),

(6,1,'Online','https://nfsm.gov.in','Subsidy on seeds, machinery, and inputs.','2026-02-02 12:43:57','Rice,Wheat,Pulses','Increases production of rice, wheat, pulses, and coarse cereals.','Aadhaar, Land Records','Farmers growing food grain crops.','Ministry of Agriculture & Farmers Welfare','All','NFSM','Central','National Food Security Mission'),

(7,1,'Online','https://midh.gov.in','Subsidy for planting material and infrastructure.','2026-02-02 12:43:57','Fruits,Vegetables','Promotes holistic growth of horticulture sector.','Aadhaar, Land Records','Farmers growing fruits and vegetables.','Ministry of Agriculture & Farmers Welfare','All','MIDH','Central','Mission for Integrated Development of Horticulture'),

(8,1,'Online','https://pmksy.gov.in','Subsidy for drip and sprinkler irrigation.','2026-02-02 12:43:57','All','Improves irrigation efficiency and water use.','Aadhaar, Land Records','Farmers with irrigable land.','Ministry of Jal Shakti','All','PMKSY','Central','Pradhan Mantri Krishi Sinchai Yojana'),

(9,1,'Online','https://agrimachinery.nic.in','Subsidy on farm machinery.','2026-02-02 12:43:57','All','Promotes farm mechanization among small and marginal farmers.','Aadhaar, Land Records','Small and marginal farmers.','Ministry of Agriculture & Farmers Welfare','All','SMAM','Central','Sub-Mission on Agricultural Mechanization'),

(10,1,'Online','https://pmfme.mofpi.gov.in','Credit-linked subsidy up to 35%.','2026-02-02 12:43:57','Food Crops','Supports food processing units and farmer producer organizations.','Aadhaar, Bank Details','Farmers, SHGs, FPOs.','Ministry of Food Processing Industries','All','PMFME','Central','PM Formalisation of Micro Food Processing Enterprises'),

(11,1,'Online','https://www.kviconline.gov.in/pmegpeportal','Subsidy up to 35% of project cost.','2026-02-02 12:43:57','All','Generates employment through self-employment ventures.','Aadhaar, Project Report','Rural and urban entrepreneurs including farmers.','Ministry of MSME','All','PMEGP','Central','Prime Minister Employment Generation Programme'),

(12,1,'Offline','https://www.nabard.org','Low interest loans.','2026-02-02 12:43:57','All','Supports rural infrastructure projects.','Project Proposal','State governments and farmer institutions.','Ministry of Finance','All','NABARDRIDF','Central','Rural Infrastructure Development Fund'),

(13,1,'Offline','https://atma.gov.in','Training and technology dissemination.','2026-02-02 12:43:57','All','Strengthens agricultural extension services.','Aadhaar','Farmers and farmer groups.','Ministry of Agriculture & Farmers Welfare','All','ATMA','Central','Agricultural Technology Management Agency'),

(14,1,'Online','https://mahadbt.maharashtra.gov.in','Subsidy up to ₹50,000 for farm pond construction.','2026-02-02 12:46:26','All','Financial assistance for construction of farm ponds to improve irrigation.','Aadhaar, Land Records','Farmers with agricultural land in Maharashtra.','Department of Agriculture, Maharashtra','Maharashtra','MS-SHETITL','State','Sheti Talae (Farm Pond Scheme)'),

(15,1,'Online','https://mahadbt.maharashtra.gov.in','Subsidy on tractors, harvesters, and implements.','2026-02-02 12:46:26','All','Promotes mechanization through subsidy on agricultural machinery.','Aadhaar, Land Records','Small and marginal farmers in Maharashtra.','Department of Agriculture, Maharashtra','Maharashtra','MS-KRUSHIYANT','State','Krushi Yantrikaran Yojana'),

(16,1,'Online','https://mahadbt.maharashtra.gov.in','100% subsidy for eligible farmers.','2026-02-02 12:46:26','All','Provides financial support for water conservation through farm ponds.','Aadhaar, Land Records','Farmers facing water scarcity.','Department of Agriculture, Maharashtra','Maharashtra','MS-MAGELTYA','State','Magel Tyala Shet Tale Yojana'),

(17,1,'Online','https://raitamitra.karnataka.gov.in','Subsidy for drip and sprinkler irrigation.','2026-02-02 12:47:00','All','Provides subsidy for micro-irrigation systems.','Aadhaar, Land Records','Farmers in Karnataka.','Department of Agriculture, Karnataka','Karnataka','KA-KSRTC','State','Krushi Sinchana Yojane'),

(18,1,'Offline','https://raitamitra.karnataka.gov.in','Training, advisory services.','2026-02-02 12:47:00','All','Supports farmers with agricultural extension and training.','Aadhaar','Registered farmers in Karnataka.','Department of Agriculture, Karnataka','Karnataka','KA-RM','State','Raitha Mitra Scheme'),

(19,1,'Online','https://www.tnagrisnet.tn.gov.in','Insurance coverage at low premium.','2026-02-02 12:47:28','Rice,Pulses','Provides crop insurance coverage against crop loss.','Aadhaar, Land Records','Farmers growing notified crops in Tamil Nadu.','Department of Agriculture, Tamil Nadu','Tamil Nadu','TN-CMGIS','State','Chief Minister’s Comprehensive Crop Insurance Scheme'),

(20,1,'Offline','https://www.tnagrisnet.tn.gov.in','Free soil testing and advisory.','2026-02-02 12:47:28','All','Provides soil testing and nutrient recommendations.','Aadhaar','Farmers in Tamil Nadu.','Department of Agriculture, Tamil Nadu','Tamil Nadu','TN-SHCS','State','Soil Health Card Scheme (TN)'),

(21,1,'Online','https://agripb.gov.in','Compensation for price difference.','2026-02-02 12:47:52','Wheat,Rice','Provides price support to farmers when market price falls.','Aadhaar, Land Records','Farmers growing notified crops in Punjab.','Department of Agriculture, Punjab','Punjab','PB-BHA','State','Bhavantar Bhugtan Yojana'),

(22,1,'Online','https://rythubandhu.telangana.gov.in','Direct financial assistance per acre.','2026-02-02 12:48:10','All','Investment support scheme for farmers per acre per season.','Aadhaar, Land Records','Land-owning farmers in Telangana.','Department of Agriculture, Telangana','Telangana','TS-RB','State','Rythu Bandhu Scheme');