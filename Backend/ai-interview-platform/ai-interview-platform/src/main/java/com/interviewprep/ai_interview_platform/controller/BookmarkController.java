package com.interviewprep.ai_interview_platform.controller;

import com.interviewprep.ai_interview_platform.dto.BookmarkRequest;
import com.interviewprep.ai_interview_platform.dto.BookmarkResponse;
import com.interviewprep.ai_interview_platform.service.BookmarkService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookmarks")
public class BookmarkController {

    private final BookmarkService bookmarkService;

    public BookmarkController(BookmarkService bookmarkService) {
        this.bookmarkService = bookmarkService;
    }

    @PostMapping
    public String saveBookmark(
            @RequestBody BookmarkRequest request
    ) {

        return bookmarkService.saveBookmark(request);

    }

    @GetMapping("/{userId}")
    public List<BookmarkResponse> getBookmarks(
            @PathVariable Long userId
    ) {

        return bookmarkService.getBookmarks(userId);

    }

    @DeleteMapping("/{bookmarkId}")
    public String deleteBookmark(
            @PathVariable Long bookmarkId
    ) {

        return bookmarkService.deleteBookmark(bookmarkId);

    }

}
