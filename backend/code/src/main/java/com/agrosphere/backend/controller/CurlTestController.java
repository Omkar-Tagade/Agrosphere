package com.agrosphere.backend.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/test")
public class CurlTestController {

    @GetMapping("/myscheme")
    public String test() throws Exception {

        Process process = Runtime.getRuntime().exec(
                "curl \"https://api.myscheme.gov.in/search/v6/schemes?lang=en&q=%5B%7B%22identifier%22%3A%22occupation%22%2C%22value%22%3A%22Farmer%22%7D%5D&keyword=&sort=&from=0&size=100\" -H \"x-api-key: tYTy5eEhlu9rFjyxuCr7ra7ACp4dv1RH8gWuHTDc\" -H \"origin: https://www.myscheme.gov.in\""
        );

        return new String(
                process.getInputStream().readAllBytes()
        );
    }
}