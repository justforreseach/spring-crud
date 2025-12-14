package com.fullstak.FullstackApplication.controller;

import com.fullstak.FullstackApplication.exception.UserNotFoundException;
import com.fullstak.FullstackApplication.model.User;
import com.fullstak.FullstackApplication.repository.UserRepository;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/users")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    // Create new user
    @PostMapping
    public User newUser(@RequestBody User newUser) {
        return userRepository.save(newUser);
    }

    // Get all users
    @GetMapping
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @GetMapping("/{id}")
    public User getUserById(@PathVariable Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new UserNotFoundException(id));
    }

    @PutMapping("/{id}")
    public User updateUser(@RequestBody User newUser, @PathVariable Long id) {
        return userRepository.findById(id)
                .map(user -> {
                    user.setName(newUser.getName());
                    user.setEmail(newUser.getEmail());
                    user.setUsername(newUser.getUsername());
                    return userRepository.save(user);
                })
                .orElseThrow(() -> new UserNotFoundException(id));
    }

    @DeleteMapping("/{id}")
    public String deleteUser(@PathVariable Long id) {
        if (!userRepository.existsById(id)) {
            throw new UserNotFoundException(id);
        }
        userRepository.deleteById(id);
        return "User with ID " + id + " has been deleted successfully.";
    }

}

// package com.fullstak.FullstackApplication.controller;

// import com.fullstak.FullstackApplication.exception.UserNotFoundException;
// import com.fullstak.FullstackApplication.model.User;
// import com.fullstak.FullstackApplication.repository.UserRepository;

// import java.util.List;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.web.bind.annotation.RestController;
// import org.springframework.web.bind.annotation.PostMapping;
// import org.springframework.web.bind.annotation.RequestBody;
// import org.springframework.web.bind.annotation.CrossOrigin;
// import org.springframework.web.bind.annotation.RequestMapping;
// import org.springframework.web.bind.annotation.GetMapping;
// import org.springframework.web.bind.annotation.PathVariable;
// // import org.springframework.web.bind.annotation.RequestParam;
// import org.springframework.web.bind.annotation.RequestParam;

// @RestController
// @CrossOrigin(origins = "http://localhost:3000")
// @RequestMapping("/users")
// public class UserController {

// @Autowired
// private UserRepository userRepository;

// @PostMapping
// public User newUser(@RequestBody User newUser) {
// return userRepository.save(newUser);
// }

// @GetMapping
// public List<User> getAllUsers() {
// return userRepository.findAll();
// }

// @GetMapping("/{id}")
// User getUserById(@PathVariable Long id) {
// return userRepository.findById(id)
// .orElseThrow(() -> new UserNotFoundException(id));
// }

// // @GetMapping("/users/{id}")
// // User getUserById(@PathVariable Long id) {
// // return userRepository.findById(id)
// // .orElseThrow(() -> new UserNotFoundException(id));
// // }

// // @PostMapping("/user")
// // User newUser(@RequestBody User newUser) {
// // return userRepository.save(newUser);
// // }

// // @GetMapping("/users")
// // List<User> getAllUsers() {
// // return userRepository.findAll();
// // }

// }
