package com.agrosphere.backend.util;

import com.agrosphere.backend.entity.Scheme;
import com.agrosphere.backend.repo.SchemeRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Slf4j
@Component
public class DataSeeder implements CommandLineRunner {

    private final SchemeRepository schemeRepository;

    public DataSeeder(SchemeRepository schemeRepository) {
        this.schemeRepository = schemeRepository;
    }

    @Override
    public void run(String... args) throws Exception {
        if (schemeRepository.count() == 0) {
            log.info("🌱 Seeding real government schemes into database...");

            List<Scheme> realSchemes = List.of(
                    Scheme.builder()
                            .schemeCode("PMKISAN")
                            .title("Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)")
                            .description("Under the scheme an income support of 6,000/- per year in three equal installments will be provided to all land holding farmer families.")
                            .eligibility("All landholding farmers' families. Excludes institutional land holders, former/present constitutional post holders, serving/retired government employees, and income tax payers.")
                            .benefits("Rs. 6000/- per year transferred directly to the bank account in 3 installments.")
                            .documents_required("Aadhaar Card, Land holding papers, Bank account details.")
                            .apply_link("https://pmkisan.gov.in/")
                            .schemeType("Central")
                            .ministry("Ministry of Agriculture and Farmers Welfare")
                            .applicationMode("Online")
                            .state("All")
                            .crops("All")
                            .minAge(18)
                            .maxAge(100)
                            .maxIncome(1000000.0) // General exclusion for high income
                            .maxLandSize(100.0) // Any land size is technically allowed but mostly targeted at small/marginal
                            .categories("All")
                            .active(true)
                            .build(),

                    Scheme.builder()
                            .schemeCode("PMFBY")
                            .title("Pradhan Mantri Fasal Bima Yojana (PMFBY)")
                            .description("To provide insurance coverage and financial support to the farmers in the event of failure of any of the notified crop as a result of natural calamities, pests & diseases.")
                            .eligibility("All farmers growing notified crops in a notified area during the season who have insurable interest in the crop.")
                            .benefits("Comprehensive insurance cover against failure of the crop.")
                            .documents_required("Aadhaar Card, Land records, Bank Passbook, Sowing certificate.")
                            .apply_link("https://pmfby.gov.in/")
                            .schemeType("Central")
                            .ministry("Ministry of Agriculture")
                            .applicationMode("Online")
                            .state("All")
                            .crops("All")
                            .minAge(18)
                            .maxAge(100)
                            .maxIncome(2000000.0)
                            .maxLandSize(100.0)
                            .categories("All")
                            .active(true)
                            .build(),

                    Scheme.builder()
                            .schemeCode("KCC")
                            .title("Kisan Credit Card (KCC)")
                            .description("To provide adequate and timely credit support from the banking system to the farmers for their cultivation and other needs.")
                            .eligibility("All farmers-individuals/Joint borrowers who are owner cultivators, tenant farmers, Oral lessees, Share croppers.")
                            .benefits("Working capital loan up to Rs. 3 lakh at 4% concessional interest rate.")
                            .documents_required("Aadhaar, PAN, Land records, Passport photo.")
                            .apply_link("https://sbi.co.in/web/agri-rural/agriculture-banking/crop-loan/kisan-credit-card")
                            .schemeType("Central")
                            .ministry("Ministry of Finance")
                            .applicationMode("Online/Offline")
                            .state("All")
                            .crops("All")
                            .minAge(18)
                            .maxAge(75)
                            .maxIncome(1500000.0)
                            .maxLandSize(50.0)
                            .categories("All")
                            .active(true)
                            .build(),

                    Scheme.builder()
                            .schemeCode("MIDH")
                            .title("Mission for Integrated Development of Horticulture (MIDH)")
                            .description("A Centrally Sponsored Scheme for the holistic growth of the horticulture sector covering fruits, vegetables, root & tuber crops, mushrooms, spices, flowers.")
                            .eligibility("Farmers engaged in horticulture, farmer groups, and associations.")
                            .benefits("Subsidy up to 50% for planting material, greenhouses, packhouses, etc.")
                            .documents_required("Aadhaar, Land records, Project proposal, Bank details.")
                            .apply_link("https://midh.gov.in/")
                            .schemeType("Central")
                            .ministry("Ministry of Agriculture")
                            .applicationMode("Online")
                            .state("All")
                            .crops("Fruits,Vegetables,Spices,Flowers,Other")
                            .minAge(18)
                            .maxAge(100)
                            .maxIncome(2000000.0)
                            .maxLandSize(100.0)
                            .categories("All")
                            .active(true)
                            .build(),

                    Scheme.builder()
                            .schemeCode("SMAM")
                            .title("Sub-Mission on Agricultural Mechanization (SMAM)")
                            .description("To reach the unreached by bringing agricultural mechanization to small and marginal farmers.")
                            .eligibility("Farmers who wish to buy agricultural machinery. Priority to small, marginal, SC/ST, and women farmers.")
                            .benefits("Subsidy ranging from 40% to 50% for purchasing tractors, rotavators, and other machinery.")
                            .documents_required("Aadhaar, Land records, Bank Passbook, Quotation of machinery.")
                            .apply_link("https://agrimachinery.nic.in/")
                            .schemeType("Central")
                            .ministry("Ministry of Agriculture")
                            .applicationMode("Online")
                            .state("All")
                            .crops("All")
                            .minAge(18)
                            .maxAge(100)
                            .maxIncome(1500000.0)
                            .maxLandSize(10.0) // Target small/marginal
                            .categories("All")
                            .active(true)
                            .build(),
                            
                    Scheme.builder()
                            .schemeCode("MS-SHETITL")
                            .title("Sheti Talae (Farm Pond Scheme)")
                            .description("Maharashtra government scheme to provide subsidy for digging farm ponds to ensure water availability.")
                            .eligibility("Farmers in Maharashtra with at least 0.60 hectares of land.")
                            .benefits("Direct subsidy of up to Rs. 50,000 for digging farm pond.")
                            .documents_required("Aadhaar, 7/12 & 8A extract, Bank passbook, Land map.")
                            .apply_link("https://mahadbtmahait.gov.in/")
                            .schemeType("State")
                            .ministry("Govt of Maharashtra")
                            .applicationMode("Online")
                            .state("Maharashtra")
                            .crops("All")
                            .minAge(18)
                            .maxAge(100)
                            .maxIncome(2000000.0)
                            .maxLandSize(100.0)
                            .categories("All")
                            .active(true)
                            .build(),
                            
                    Scheme.builder()
                            .schemeCode("PKVY")
                            .title("Paramparagat Krishi Vikas Yojana (PKVY)")
                            .description("Promoting organic farming through cluster approach to reduce reliance on chemical fertilizers.")
                            .eligibility("Farmer clusters adopting organic farming.")
                            .benefits("Financial assistance for organic inputs, certification, and marketing.")
                            .documents_required("Aadhaar, Land records, Group registration info.")
                            .apply_link("https://pgsindia-ncof.gov.in/pkvy/")
                            .schemeType("Central")
                            .ministry("Ministry of Agriculture")
                            .applicationMode("Online/Offline")
                            .state("All")
                            .crops("All")
                            .minAge(18)
                            .maxAge(100)
                            .maxIncome(2000000.0)
                            .maxLandSize(100.0)
                            .categories("All")
                            .active(true)
                            .build(),
                            
                    Scheme.builder()
                            .schemeCode("SCST-TSP")
                            .title("Tribal Sub-Plan (TSP) for Agriculture")
                            .description("Special agricultural assistance program exclusively targeted at ST community farmers for overall development.")
                            .eligibility("Farmers belonging to ST category.")
                            .benefits("100% subsidy on seeds, inputs, and agricultural toolkits.")
                            .documents_required("Aadhaar, Caste Certificate, Land records.")
                            .apply_link("https://tribal.nic.in/")
                            .schemeType("Central")
                            .ministry("Ministry of Tribal Affairs")
                            .applicationMode("Offline")
                            .state("All")
                            .crops("All")
                            .minAge(18)
                            .maxAge(100)
                            .maxIncome(500000.0) // For lower income
                            .maxLandSize(5.0)
                            .categories("ST")
                            .active(true)
                            .build()
            );

            schemeRepository.saveAll(realSchemes);
            log.info("✅ Successfully seeded {} schemes.", realSchemes.size());
        }
    }
}
