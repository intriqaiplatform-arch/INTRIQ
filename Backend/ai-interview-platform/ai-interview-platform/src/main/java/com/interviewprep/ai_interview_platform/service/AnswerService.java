package com.interviewprep.ai_interview_platform.service;
import com.interviewprep.ai_interview_platform.repository.InterviewRepository;
import com.interviewprep.ai_interview_platform.entity.Interview;
import com.interviewprep.ai_interview_platform.dto.AnswerResponse;
import java.util.ArrayList;
import java.util.List;
import com.interviewprep.ai_interview_platform.ai.AIService;
import com.interviewprep.ai_interview_platform.dto.AnswerRequest;
import com.interviewprep.ai_interview_platform.entity.Answer;
import com.interviewprep.ai_interview_platform.entity.Question;
import com.interviewprep.ai_interview_platform.repository.AnswerRepository;
import com.interviewprep.ai_interview_platform.repository.QuestionRepository;
import org.springframework.stereotype.Service;

@Service
public class AnswerService {

    private final AnswerRepository answerRepository;
    private final QuestionRepository questionRepository;
    private final InterviewRepository interviewRepository;
    private final AIService aiService;

    public AnswerService(AnswerRepository answerRepository,
                         QuestionRepository questionRepository,
                         InterviewRepository interviewRepository,
                         AIService aiService) {

        this.answerRepository = answerRepository;
        this.questionRepository = questionRepository;
        this.interviewRepository = interviewRepository;
        this.aiService = aiService;
    }

    public String submitAnswer(AnswerRequest request) {

        Question question = questionRepository.findById(request.getQuestionId())
                .orElse(null);

        if (question == null) {
            return "Question not found";
        }
        Interview interview = question.getInterview();

        if (java.time.LocalDateTime.now().isAfter(interview.getEndTime())) {

            interview.setCompleted(true);
            interviewRepository.save(interview);

            return "Interview time is over. You can no longer submit answers.";
        }

        Answer answer = answerRepository
                .findByQuestionId(request.getQuestionId())
                .orElse(new Answer());

        answer.setAnswerText(request.getAnswerText());
        answer.setQuestion(question);
        String prompt = """
You are an expert technical interviewer.

Question:
%s

Candidate Answer:
%s

Evaluate the answer.

Rules:
- Give a score out of 10.
- Write professional feedback in plain English.
- Do NOT use Markdown.
- Do NOT use **, *, #, bullet points or headings.
- Mention one strength and one improvement.
- Keep the feedback between 80 and 120 words.

Return EXACTLY like this:

Score: X/10

Feedback:
<feedback only>

""".formatted(
                question.getQuestionText(),
                request.getAnswerText()
        );
        String aiResponse = aiService.generateQuestions(prompt);
        String feedback = aiResponse;

        int feedbackIndex = aiResponse.indexOf("Feedback:");

        if (feedbackIndex != -1) {

            feedback = aiResponse
                    .substring(feedbackIndex + 9)
                    .trim();

        }

        answer.setFeedback(feedback);
// Save full AI response as feedback


// Extract score
        int score = 0;

        try {
            int start = aiResponse.indexOf("Score:");
            int slash = aiResponse.indexOf("/10");

            if (start != -1 && slash != -1) {
                String scoreText = aiResponse.substring(start + 6, slash).trim();
                score = Integer.parseInt(scoreText);
            }

        } catch (Exception e) {
            score = 0;
        }

        answer.setScore(score);
        System.out.println("========== AI EVALUATION ==========");
        System.out.println(aiResponse);
        System.out.println("==================================");
        answerRepository.save(answer);

        return "Answer submitted successfully";
    }
    public List<AnswerResponse> getInterviewResults(Long interviewId) {

        List<Answer> answers = answerRepository.findByQuestionInterviewId(interviewId);

        List<AnswerResponse> responses = new ArrayList<>();

        for (Answer answer : answers) {

            AnswerResponse response = new AnswerResponse();

            response.setQuestion(answer.getQuestion().getQuestionText());
            response.setAnswer(answer.getAnswerText());
            response.setScore(answer.getScore());
            response.setFeedback(answer.getFeedback());

            responses.add(response);
        }

        return responses;
    }
    public String getAnswerByQuestion(Long questionId) {

        Answer answer = answerRepository
                .findByQuestionId(questionId)
                .orElse(null);

        if (answer == null) {
            return "";
        }

        return answer.getAnswerText();
    }
}