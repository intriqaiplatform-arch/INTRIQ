package com.interviewprep.ai_interview_platform.service;

import com.interviewprep.ai_interview_platform.dto.BookmarkRequest;
import com.interviewprep.ai_interview_platform.dto.BookmarkResponse;
import com.interviewprep.ai_interview_platform.entity.Bookmark;
import com.interviewprep.ai_interview_platform.entity.User;
import com.interviewprep.ai_interview_platform.repository.BookmarkRepository;
import com.interviewprep.ai_interview_platform.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;

@Service
public class BookmarkService {

    private final BookmarkRepository bookmarkRepository;
    private final UserRepository userRepository;

    public BookmarkService(
            BookmarkRepository bookmarkRepository,
            UserRepository userRepository
    ) {
        this.bookmarkRepository = bookmarkRepository;
        this.userRepository = userRepository;
    }

    public String saveBookmark(BookmarkRequest request) {

        User user = userRepository
                .findById(request.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Bookmark bookmark = new Bookmark();

        bookmark.setQuestion(request.getQuestion());
        bookmark.setRole(request.getRole());
        bookmark.setDifficulty(request.getDifficulty());
        bookmark.setSavedAt(LocalDateTime.now());
        bookmark.setUser(user);

        bookmarkRepository.save(bookmark);

        return "Bookmark saved successfully";
    }

    public List<BookmarkResponse> getBookmarks(Long userId) {

        DateTimeFormatter formatter =
                DateTimeFormatter.ofPattern("dd MMM yyyy");

        return bookmarkRepository
                .findByUserIdOrderBySavedAtDesc(userId)
                .stream()
                .map(bookmark -> new BookmarkResponse(

                        bookmark.getId(),

                        bookmark.getQuestion(),

                        bookmark.getRole(),

                        bookmark.getDifficulty(),

                        bookmark.getSavedAt().format(formatter)

                ))
                .toList();
    }

    public String deleteBookmark(Long bookmarkId) {

        bookmarkRepository.deleteById(bookmarkId);

        return "Bookmark deleted";
    }

}
