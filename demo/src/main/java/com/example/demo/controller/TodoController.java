package com.example.demo.controller;

import com.example.demo.service.Todoservice;
import com.example.demo.models.Todo;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/todo")
@Slf4j

public class TodoController {
    @Autowired
    private Todoservice todoservice;

//    Path Variable
    @GetMapping("/{id}")
    ResponseEntity<Todo> getTodoById(@PathVariable long id){
        try {
            Todo createdTodo = todoservice.getTodoById(id);

            return new ResponseEntity<>(createdTodo, HttpStatus.OK);
        } catch(RuntimeException exception){
            log.info("Error");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }

    }
    @GetMapping
    ResponseEntity<List<Todo>> getTodos(){
        return new ResponseEntity<List<Todo>>(todoservice.getTodos(),HttpStatus.OK);
    }

    @GetMapping("/page")

    ResponseEntity<Page<Todo>> getTodosPaged(@RequestParam int page,@RequestParam int size){
        return new ResponseEntity<>(todoservice.getAllTodosPages(page,size),HttpStatus.OK);
    }


//    Request Body
@PostMapping("/create")
ResponseEntity <Todo> createuser(@RequestBody Todo todo){
            Todo createdTodo = todoservice.createTodo(todo);
            return new ResponseEntity<>(createdTodo, HttpStatus.CREATED);
}
@PutMapping
ResponseEntity <Todo> updateTodoByid(@RequestBody Todo todo){
    return new ResponseEntity<>(todoservice.updateTodo(todo),HttpStatus.OK);
}

    @DeleteMapping("/{id}")
    void deleteTodoByid(@PathVariable long id){
        todoservice.deleteTodoById(id);
    }

}
