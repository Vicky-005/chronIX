package com.example.chronIX.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class Testcontroller {

    @GetMapping("/test/secure")
    public String secureTest() {
        return "JWT is working!";
    }
}