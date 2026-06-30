package com.agrosphere.backend.service;

import com.agrosphere.backend.entity.Scheme;
import com.agrosphere.backend.repo.SchemeRepository;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import java.util.List;
import org.apache.commons.text.StringEscapeUtils;

@Service
public class MySchemeSyncService {

    private final RestTemplate restTemplate;
    private final SchemeRepository schemeRepository;
    private final ObjectMapper mapper = new ObjectMapper();

    public MySchemeSyncService(
            RestTemplate restTemplate,
            SchemeRepository schemeRepository) {

        this.restTemplate = restTemplate;
        this.schemeRepository = schemeRepository;
    }

    public String syncFarmerSchemes() throws Exception {

        int totalImported = 0;

        for (int from = 0; from < 400; from += 100) {

            String curlCommand =
                    "curl \"https://api.myscheme.gov.in/search/v6/schemes?lang=en&q=%5B%7B%22identifier%22%3A%22occupation%22%2C%22value%22%3A%22Farmer%22%7D%5D&keyword=&sort=&from="
                            + from +
                            "&size=100\" -H \"x-api-key: tYTy5eEhlu9rFjyxuCr7ra7ACp4dv1RH8gWuHTDc\" -H \"origin: https://www.myscheme.gov.in\"";

            Process process = Runtime.getRuntime().exec(curlCommand);

            String json = new String(
                    process.getInputStream().readAllBytes()
            );

            JsonNode root = mapper.readTree(json);

            JsonNode items =
                    root.path("data")
                            .path("hits")
                            .path("items");

            System.out.println("FROM = " + from + " ITEMS = " + items.size());

            if (items.isEmpty()) {
                break;
            }

            for (JsonNode item : items) {

                String mySchemeId =
                        item.path("id").asText();

                JsonNode fields =
                        item.path("fields");

                String slug =
                        fields.path("slug").asText();

                String title =
                        fields.path("schemeName").asText();

                String description =
                        fields.path("briefDescription").asText();

                String schemeType =
                        fields.path("level").asText();

                String state = "All";

                JsonNode states = fields.path("beneficiaryState");

                if (states.isArray() && states.size() > 0) {
                    state = states.get(0).asText();
                }

                Scheme scheme =
                        schemeRepository
                                .findByMySchemeId(mySchemeId)
                                .orElse(new Scheme());

                scheme.setMySchemeId(mySchemeId);
                scheme.setSlug(slug);
                scheme.setTitle(title);
                scheme.setDescription(description);
                scheme.setSchemeType(schemeType);
                scheme.setState(state);

                schemeRepository.save(scheme);

                totalImported++;
            }
        }

        return "Imported " + totalImported + " schemes successfully";
    }

    public String syncSchemeDetails() throws Exception {

        List<Scheme> schemes = schemeRepository.findAllBySlugIsNotNull();

        int updated = 0;

        for (Scheme scheme : schemes) {

            String slug = scheme.getSlug();

            String curlCommand =
                    "curl \"https://api.myscheme.gov.in/schemes/v6/public/schemes?slug="
                            + slug +
                            "&lang=en\" -H \"x-api-key: tYTy5eEhlu9rFjyxuCr7ra7ACp4dv1RH8gWuHTDc\" -H \"origin: https://www.myscheme.gov.in\"";

            Process process = Runtime.getRuntime().exec(curlCommand);

            String json = new String(
                    process.getInputStream().readAllBytes()
            );

            JsonNode root = mapper.readTree(json);

            JsonNode data = root.path("data");
            JsonNode en = data.path("en");

            if (en.isMissingNode()) {
                continue;
            }

            JsonNode basicDetails = en.path("basicDetails");

            String state =
                    basicDetails
                            .path("state")
                            .path("label")
                            .asText();

            if (!state.isBlank()) {
                scheme.setState(state);
            } else if ("Central".equalsIgnoreCase(scheme.getSchemeType())) {
                scheme.setState("All");
            }

            String ministry =
                    basicDetails
                            .path("nodalDepartmentName")
                            .path("label")
                            .asText();

            scheme.setMinistry(ministry);
            JsonNode schemeContent = en.path("schemeContent");

            String eligibility =
                    en.path("eligibilityCriteria")
                            .path("eligibilityDescription_md")
                            .asText("");

            eligibility =
                    StringEscapeUtils.unescapeHtml4(eligibility);

            if (!eligibility.isBlank()) {
                scheme.setEligibility(eligibility);
            }

            String eligibilityLower = eligibility.toLowerCase();

            boolean obc =
                    eligibilityLower.contains("obc")
                            || eligibilityLower.contains("other backward");

            boolean sc =
                    eligibilityLower.contains("scheduled caste")
                            || eligibilityLower.contains("sc ");

            boolean st =
                    eligibilityLower.contains("scheduled tribe")
                            || eligibilityLower.contains("tribal")
                            || eligibilityLower.contains("st ");

            boolean allCategory =
                    !obc && !sc && !st;

            scheme.setGeneralEligible(allCategory);
            scheme.setObcEligible(allCategory || obc);
            scheme.setScEligible(allCategory || sc);
            scheme.setStEligible(allCategory || st);

            // Implementing Agency
            scheme.setImplementingAgency(
                    basicDetails.path("implementingAgency").asText(null)
            );

            // Benefits
            String benefits =
                    schemeContent.path("benefits_md").asText("");

            benefits = StringEscapeUtils.unescapeHtml4(benefits);

            scheme.setBenefits(benefits);

            // Description (better version)
            String detailedDescription =
                    schemeContent.path("detailedDescription_md").asText("");

            detailedDescription =
                    StringEscapeUtils.unescapeHtml4(detailedDescription);

            if (detailedDescription != null &&
                    !detailedDescription.isBlank()) {

                scheme.setDescription(detailedDescription);
            }

            //Crop Details Extraction
            String content = (
                    scheme.getTitle() + " "
                            + detailedDescription + " "
                            + benefits + " "
                            + eligibility
            ).toLowerCase();

            String crop = "All";

            if (content.contains("cotton"))
                crop = "Cotton";

            else if (content.contains("sugarcane"))
                crop = "Sugarcane";

            else if (content.contains("rice")
                    || content.contains("paddy"))
                crop = "Rice";

            else if (content.contains("wheat"))
                crop = "Wheat";

            else if (content.contains("tea"))
                crop = "Tea";

            else if (content.contains("coffee"))
                crop = "Coffee";

            else if (content.contains("maize")
                    || content.contains("corn"))
                crop = "Maize";

            else if (content.contains("millet")
                    || content.contains("bajra")
                    || content.contains("jowar")
                    || content.contains("ragi"))
                crop = "Millets";

            else if (content.contains("pulse")
                    || content.contains("dal")
                    || content.contains("gram")
                    || content.contains("lentil"))
                crop = "Pulses";

            else if (content.contains("oilseed")
                    || content.contains("groundnut")
                    || content.contains("mustard")
                    || content.contains("soybean")
                    || content.contains("sunflower"))
                crop = "Oilseeds";

            else if (content.contains("horticulture")
                    || content.contains("fruit")
                    || content.contains("vegetable"))
                crop = "Horticulture";

            scheme.setCrops(crop);

            // Application Mode
            JsonNode applicationProcess =
                    en.path("applicationProcess");

            if (applicationProcess.isArray()
                    && applicationProcess.size() > 0) {

                scheme.setApplicationMode(
                        applicationProcess.get(0)
                                .path("mode")
                                .asText()
                );
            }

            // Official Website & Guideline URL
            JsonNode refs =
                    schemeContent.path("references");

            if (refs.isArray()) {

                for (JsonNode ref : refs) {

                    String title =
                            ref.path("title").asText();

                    String url =
                            ref.path("url").asText();

                    if ("Official Website"
                            .equalsIgnoreCase(title)) {

                        scheme.setOfficialWebsite(url);
                    }

                    if ("Guideline"
                            .equalsIgnoreCase(title)) {

                        scheme.setGuidelineUrl(url);
                    }
                }
            }

            scheme.setLastSynced(
                    java.time.LocalDateTime.now()
            );

            scheme.setDocuments_required(
                    "Aadhaar Card, Bank Passbook, Mobile Number, Passport Photo, Land Record, Income Certificate(if applicable), Caste Certificate(if applicable)"
            );
            schemeRepository.save(scheme);

            updated++;

            System.out.println(
                    "Updated: " + updated +
                            " | " + slug
            );
        }

        return "Updated details for "
                + updated +
                " schemes";
    }
}