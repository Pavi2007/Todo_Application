package com.example.demo.service;

import com.example.demo.models.User;
import com.example.demo.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;


@Service
public class Userservice {
//    Autowire

    @Autowired
    private UserRepository UserRepository;

    public User createUser(User user)
    {
        return UserRepository.save(user);
    }
    public User getUserById(Long id){
        return UserRepository.findById(id).orElseThrow(() -> new RuntimeException("User not found"));
    }


}
