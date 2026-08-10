package com.interviewprep.ai_interview_platform.repository;

import com.interviewprep.ai_interview_platform.entity.Bookmark;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BookmarkRepository
        extends JpaRepository<Bookmark, Long> {

    List<Bookmark> findByUserIdOrderBySavedAtDesc(Long userId);

}
