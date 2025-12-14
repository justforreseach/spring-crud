package com.fullstak.FullstackApplication.repository;

import com.fullstak.FullstackApplication.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Long> {

}
