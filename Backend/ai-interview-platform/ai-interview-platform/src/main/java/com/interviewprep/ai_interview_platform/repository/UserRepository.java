package com.interviewprep.ai_interview_platform.repository;

import com.interviewprep.ai_interview_platform.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Long> {

    User findByEmail(String email);

}
