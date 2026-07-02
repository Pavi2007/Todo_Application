package com.example.demo.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class Democontroller {
    @GetMapping("/hello")
    String sayHelloWorld(){
        return "HelloWorld!";
    }
}
