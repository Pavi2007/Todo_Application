package com.example.demo.service;

import com.example.demo.models.Todo;
import com.example.demo.repository.Todorepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;

//Bean
@Service
public class Todoservice {
//    Autowire

    @Autowired
    private Todorepository todorepository;

    public Todo createTodo(Todo todo){
        return todorepository.save(todo);
    }
    public Todo getTodoById(Long id){
        return todorepository.findById(id).orElseThrow(() -> new RuntimeException("Todo not found"));
    }
    public Page<Todo> getAllTodosPages(int page,int size){
        Pageable pageable = PageRequest.of(page,size);
        return todorepository.findAll(pageable);
    }
    public List<Todo> getTodos(){
        return todorepository.findAll();
    }

    public Todo updateTodo(Todo todo){
        return todorepository.save(todo);
    }

    public void deleteTodoById(Long id){

        todorepository.delete(getTodoById(id));
    }

    public void deleteTodo(Todo todo){

        todorepository.delete(todo);
    }






}
