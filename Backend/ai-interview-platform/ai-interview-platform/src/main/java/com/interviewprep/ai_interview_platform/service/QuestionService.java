package com.interviewprep.ai_interview_platform.service;
import com.interviewprep.ai_interview_platform.entity.Resume;
import com.interviewprep.ai_interview_platform.repository.ResumeRepository;
import com.interviewprep.ai_interview_platform.dto.QuestionResponse;
import org.springframework.transaction.annotation.Transactional;
import com.interviewprep.ai_interview_platform.repository.InterviewRoundRepository;
import com.interviewprep.ai_interview_platform.ai.AIService;
import com.interviewprep.ai_interview_platform.entity.Interview;
import com.interviewprep.ai_interview_platform.entity.Question;
import com.interviewprep.ai_interview_platform.entity.InterviewRound;
import com.interviewprep.ai_interview_platform.repository.InterviewRepository;
import com.interviewprep.ai_interview_platform.repository.QuestionRepository;
import org.springframework.stereotype.Service;

@Service
public class QuestionService {

    private final QuestionRepository questionRepository;
    private final InterviewRepository interviewRepository;
    private final InterviewRoundRepository interviewRoundRepository;
    private final AIService aiService;
    private final ResumeRepository resumeRepository;
    public QuestionService(
            QuestionRepository questionRepository,
            InterviewRepository interviewRepository,
            InterviewRoundRepository interviewRoundRepository,
            AIService aiService,
    ResumeRepository resumeRepository)
    {

        this.questionRepository = questionRepository;
        this.interviewRepository = interviewRepository;
        this.interviewRoundRepository = interviewRoundRepository;
        this.aiService = aiService;
        this.resumeRepository = resumeRepository;
    }
    private String getRoleInstructions(String role) {

        switch (role) {

            case "Java Developer":
                return """
Core Java
OOP
Collections
Exception Handling
Multithreading
JVM
Spring Basics
""";

            case "Spring Boot Developer":
                return """
Spring Boot
Spring MVC
REST APIs
Spring Security
Hibernate
JPA
MySQL
""";

            case "Frontend Developer":
                return """
HTML
CSS
JavaScript
React
Responsive Design
API Integration
Performance
""";

            case "Backend Developer":
                return """
REST APIs
Authentication
Authorization
Database Design
SQL
Spring Boot
Scalability
""";

            case "Full Stack Developer":
                return """
React
JavaScript
Spring Boot
REST APIs
MySQL
Authentication
System Design
""";

            case "Python Developer":
                return """
Python
OOP
Django
Flask
Problem Solving
Data Structures
""";

            case "Node.js Developer":
                return """
Node.js
Express.js
MongoDB
REST APIs
Authentication
Async Programming
""";

            case "Android Developer":
                return """
Android SDK
Kotlin
Java
Activities
Fragments
MVVM
""";

            case "SQL Developer":
                return """
SQL
Joins
Stored Procedures
Views
Indexes
Query Optimization
""";

            case "Data Analyst":
                return """
SQL
Excel
Power BI
Data Visualization
Business Analysis
""";

            case "Data Scientist":
                return """
Machine Learning
Statistics
Python
Pandas
NumPy
Model Evaluation
""";

            case "AI / ML Engineer":
                return """
Machine Learning
Deep Learning
NLP
LLMs
TensorFlow
PyTorch
AI System Design
""";

            case "Game Designer":
                return """
Gameplay Systems
Level Design
Core Loop
Progression
Economy
Game Balance
Player Psychology
LiveOps
""";

            case "Game Developer":
                return """
Gameplay Programming
Game Physics
Optimization
Unity
Unreal Engine
C#
C++
""";

            case "Unity Developer":
                return """
Unity
C#
Physics
Animation
UI
Optimization
""";

            case "Unreal Engine Developer":
                return """
Unreal Engine
Blueprints
C++
Animation Blueprint
Gameplay Systems
Optimization
""";

            case "UI / UX Designer":
                return """
UI Design
UX Design
Wireframing
Figma
Design Thinking
Accessibility
""";

            case "Product Manager":
                return """
Product Strategy
Roadmaps
Prioritization
Product Metrics
Stakeholder Management
""";

            case "QA Engineer":
                return """
Manual Testing
Automation Testing
Selenium
Test Cases
Bug Reporting
SDLC
""";

            case "DevOps Engineer":
                return """
Docker
Kubernetes
CI/CD
Linux
Cloud
Monitoring
""";

            default:
                return "General interview questions.";
        }

    }
    private String getExperienceInstructions(String experience) {

        switch (experience) {

            case "Fresher":
                return """
Focus on:
- Basic concepts
- Fundamental knowledge
- Simple coding questions
- Basic interview scenarios
- Suitable for candidates with no experience
""";

            case "1-2 Years":
                return """
Focus on:
- Practical development
- Real project experience
- Debugging
- APIs
- Databases
- Moderate coding questions
""";

            case "3-5 Years":
                return """
Focus on:
- Advanced concepts
- System Design
- Performance Optimization
- Best Practices
- Real-world scenarios
""";

            case "5+ Years":
                return """
Focus on:
- Software Architecture
- Scalability
- Leadership
- Design Decisions
- Production Systems
- Expert-level scenarios
""";

            default:
                return """
Generate questions according to the candidate's experience level.
""";
        }

    }
    private String getDifficultyInstructions(String difficulty) {

        switch (difficulty) {

            case "Easy":
                return """
Focus on:
- Basic concepts
- Fundamental theory
- Simple coding questions
- Beginner-friendly scenarios
- Avoid tricky or advanced questions
""";

            case "Medium":
                return """
Focus on:
- Intermediate concepts
- Practical development scenarios
- Moderate coding questions
- Problem-solving
- Debugging questions
""";

            case "Hard":
                return """
Focus on:
- Advanced concepts
- Real-world scenarios
- Performance optimization
- System design (where applicable)
- Challenging coding and analytical questions
""";

            default:
                return """
Generate questions according to the selected difficulty level.
""";
        }
    }
    private String getInterviewTypeInstructions(String interviewType) {

        switch (interviewType) {

            case "HR":
                return """
                    Generate HR and behavioral interview questions.
                    Focus on communication, teamwork, leadership,
                    strengths, weaknesses, conflict resolution,
                    career goals and personality.
                    Do not ask technical or coding questions.
                    """;

            case "Technical":
                return """
                    Generate technical interview questions related
                    to the selected role.
                    Focus on concepts, theory, practical knowledge,
                    architecture and problem solving.
                    Do not ask HR questions.
                    """;

            case "Coding":
                return """
                    Generate coding interview questions.
                    Focus on writing code, debugging,
                    algorithms, data structures and problem solving.
                    Do not ask HR questions.
                    """;

            case "Mixed":
                return """
                    Generate a balanced mix of HR,
                    technical and coding questions
                    appropriate for the selected role.
                    """;
            case "REST API Design":
                return """
            Generate interview questions on designing REST APIs.
            Cover HTTP methods, status codes, REST principles,
            request/response handling and API best practices.
            """;

            case "Spring Security":
                return """
            Generate interview questions on Spring Security.
            Cover authentication, authorization, JWT,
            role-based access and security best practices.
            """;

            case "API Design":
                return """
            Generate interview questions on backend API design,
            REST architecture, scalability and best practices.
            """;

            case "Database & SQL":
                return """
            Generate interview questions on SQL, joins,
            normalization, indexing, transactions and database design.
            """;
            case "JavaScript Coding":
                return """
            Generate JavaScript coding interview questions.
            Cover ES6, DOM, async programming,
            arrays, objects and problem solving.
            """;

            case "React Challenge":
                return """
            Generate React interview questions.
            Cover components, hooks, state management,
            props, lifecycle and project scenarios.
            """;
            case "Frontend":
                return """
            Generate frontend interview questions.
            Cover HTML, CSS, JavaScript, React,
            responsive design and UI development.
            """;

            case "Backend":
                return """
            Generate backend interview questions.
            Cover APIs, databases, authentication,
            Spring Boot/Node.js concepts and scalability.
            """;

            case "System Design":
                return """
            Generate system design interview questions.
            Cover scalability, microservices,
            caching, databases, load balancing
            and distributed systems.
            """;
            case "Python Coding":
                return """
            Generate Python coding interview questions.
            Cover functions, OOP, file handling,
            data structures and problem solving.
            """;

            case "Problem Solving":
                return """
            Generate algorithmic problem-solving questions.
            Focus on logical thinking, data structures,
            algorithms and coding ability.
            """;

            case "Express.js":
                return """
            Generate Express.js interview questions.
            Cover routing, middleware,
            REST APIs and backend development.
            """;

            case "API Development":
                return """
            Generate API development interview questions.
            Cover REST APIs, CRUD operations,
            authentication and best practices.
            """;

            case "Kotlin/Java":
                return """
            Generate Android interview questions
            covering Kotlin, Java,
            Android SDK and mobile development.
            """;

            case "Android Concepts":
                return """
            Generate Android interview questions
            covering Activities, Fragments,
            Intents, Lifecycle and UI components.
            """;
            case "SQL Queries":
                return """
            Generate SQL query interview questions.
            Cover joins, subqueries,
            group by, window functions and optimization.
            """;

            case "Database Design":
                return """
            Generate database design interview questions.
            Cover normalization,
            relationships, ER diagrams and indexing.
            """;

            case "Query Optimization":
                return """
            Generate interview questions on
            SQL query optimization,
            indexing and execution plans.
            """;

            case "SQL":
                return """
            Generate SQL interview questions
            related to data analysis.
            """;

            case "Excel":
                return """
            Generate interview questions
            covering Excel formulas,
            pivot tables and data analysis.
            """;

            case "Case Study":
                return """
            Generate practical case study questions
            related to the selected role.
            Focus on real-world scenarios.
            """;
            case "Machine Learning":
                return """
            Generate Machine Learning interview questions.
            Cover supervised learning, unsupervised learning,
            model evaluation, feature engineering,
            overfitting and algorithms.
            """;

            case "Statistics":
                return """
            Generate interview questions on statistics.
            Cover probability, distributions,
            hypothesis testing, correlation,
            regression and descriptive statistics.
            """;

            case "Deep Learning":
                return """
            Generate Deep Learning interview questions.
            Cover neural networks, CNNs, RNNs,
            transformers, backpropagation
            and optimization techniques.
            """;

            case "AI System Design":
                return """
            Generate AI system design interview questions.
            Cover AI architecture, model deployment,
            scalability, vector databases,
            LLMs and production AI systems.
            """;
            case "Game Design":
                return """
            Generate Game Design interview questions.
            Cover gameplay mechanics, core loops,
            progression systems, balancing,
            player psychology and game economy.
            """;

            case "Gameplay Analysis":
                return """
            Generate gameplay analysis questions.
            Ask the candidate to analyze existing games,
            identify strengths and weaknesses,
            retention, monetization and improvements.
            """;

            case "Design Challenge":
                return """
            Generate practical game design challenges.
            Ask the candidate to design mechanics,
            enemies, levels, progression
            and gameplay systems.
            """;

            case "Gameplay Programming":
                return """
            Generate gameplay programming questions.
            Cover game logic, optimization,
            physics, AI and gameplay systems.
            """;

            case "Unity":
                return """
            Generate Unity interview questions.
            Cover Unity Engine, C#, MonoBehaviour,
            physics, animation and scripting.
            """;

            case "Blueprints":
                return """
            Generate Unreal Engine Blueprint interview questions.
            Cover Blueprints, Actors, Components,
            Events, Interfaces and gameplay logic.
            """;

            case "C++":
                return """
            Generate Unreal Engine C++ interview questions.
            Cover gameplay programming,
            Unreal framework, memory management
            and optimization.
            """;

            case "Gameplay Systems":
                return """
            Generate interview questions
            about gameplay systems,
            AI, combat, inventory,
            progression and game architecture.
            """;
            case "Portfolio Review":
                return """
            Generate portfolio review questions.
            Ask about projects,
            design decisions,
            challenges, improvements
            and learning outcomes.
            """;

            case "UI Challenge":
                return """
            Generate UI design interview questions.
            Cover layouts, typography,
            color theory and interface design.
            """;

            case "UX Case Study":
                return """
            Generate UX case study interview questions.
            Cover user research,
            personas, usability,
            wireframing and testing.
            """;

            case "Product Sense":
                return """
            Generate Product Sense interview questions.
            Focus on identifying user problems,
            product improvements
            and decision making.
            """;

            case "Product Strategy":
                return """
            Generate Product Strategy interview questions.
            Cover roadmaps,
            prioritization,
            business goals
            and product vision.
            """;
            case "Manual Testing":
                return """
            Generate Manual Testing interview questions.
            Cover test cases,
            bug reporting,
            SDLC, STLC
            and testing methodologies.
            """;

            case "Automation Testing":
                return """
            Generate Automation Testing interview questions.
            Cover Selenium,
            automation frameworks,
            test scripts
            and CI integration.
            """;

            case "Bug Analysis":
                return """
            Generate bug analysis interview questions.
            Ask how to reproduce,
            prioritize,
            debug
            and resolve defects.
            """;

            case "Cloud":
                return """
            Generate Cloud interview questions.
            Cover AWS,
            Azure,
            GCP
            and cloud architecture.
            """;

            case "Docker & Kubernetes":
                return """
            Generate Docker and Kubernetes interview questions.
            Cover containers,
            orchestration,
            deployment,
            scaling
            and DevOps practices.
            """;

            case "CI/CD":
                return """
            Generate CI/CD interview questions.
            Cover Jenkins,
            GitHub Actions,
            deployment pipelines,
            automation
            and DevOps workflows.
            """;
            default:
                return "";

        }
    }
    private String getInterviewPrompt(Interview interview) {

        switch (interview.getInterviewType()) {

            case "HR":
                return buildHRPrompt(interview);

            case "Technical":
                return buildTechnicalPrompt(interview);

            case "Coding":
                return buildCodingPrompt(interview);

            case "Mixed":
                return buildMixedPrompt(interview);

            default:
                return buildTechnicalPrompt(interview);
        }
    }
    private String buildHRPrompt(Interview interview) {

        return """
You are an experienced HR interviewer.

Role:
%s

Experience:
%s

Difficulty:
%s

Generate EXACTLY %d HR interview questions.

Rules:
1. Generate ONLY HR and behavioral interview questions.
2. Questions must match the selected role.
3. Questions must match the candidate's experience.
4. Questions must match the selected difficulty.
5. Do NOT ask coding questions.
6. Do NOT ask technical questions.
7. Return ONLY numbered questions.
8. Number from 1 to %d.
9. No headings.
10. No explanations.
11. No markdown.
12. No bullet points.
"""
                .formatted(
                        interview.getRole(),
                        interview.getExperience(),
                        interview.getDifficulty(),
                        interview.getQuestionCount(),
                        interview.getQuestionCount()
                );
    }
    private String buildTechnicalPrompt(Interview interview) {

        return """
You are an experienced technical interviewer.

Role:
%s

Role Topics:
%s

Experience:
%s

Experience Topics:
%s

Difficulty:
%s

Difficulty Topics:
%s

Interview Type:
%s

Interview Type Instructions:
%s

Generate EXACTLY %d technical interview questions.

Rules:
1. Generate ONLY technical questions.
2. Follow the selected role strictly.
3. Follow the selected experience strictly.
4. Follow the selected difficulty strictly.
5. Cover concepts, practical scenarios and problem solving.
6. Do NOT ask HR questions.
7. Do NOT ask coding questions unless the role specifically requires coding.
8. Return ONLY numbered questions.
9. Number from 1 to %d.
10. No headings.
11. No explanations.
12. No markdown.
13. No bullet points.
"""
                .formatted(
                        interview.getRole(),
                        getRoleInstructions(interview.getRole()),

                        interview.getExperience(),
                        getExperienceInstructions(interview.getExperience()),

                        interview.getDifficulty(),
                        getDifficultyInstructions(interview.getDifficulty()),

                        interview.getInterviewType(),
                        getInterviewTypeInstructions(interview.getInterviewType()),

                        interview.getQuestionCount(),
                        interview.getQuestionCount()
                );
    }
    private String buildCodingPrompt(Interview interview) {

        return """
You are an experienced coding interviewer.

Role:
%s

Role Topics:
%s

Experience:
%s

Experience Topics:
%s

Difficulty:
%s

Difficulty Topics:
%s

Interview Type:
%s

Interview Type Instructions:
%s
s
Generate EXACTLY %d coding interview questions.

Rules:
1. Generate ONLY coding and programming questions.
2. Follow the selected role strictly.
3. Follow the selected experience strictly.
4. Follow the selected difficulty strictly.
5. Include coding problems, debugging, algorithms and implementation questions.
6. Do NOT ask HR questions.
7. Do NOT ask theory-only questions unless required for the coding problem.
8. Return ONLY numbered questions.
9. Number from 1 to %d.
10. No headings.
11. No explanations.
12. No markdown.
13. No bullet points.
"""
                .formatted(
                        interview.getRole(),
                        getRoleInstructions(interview.getRole()),

                        interview.getExperience(),
                        getExperienceInstructions(interview.getExperience()),

                        interview.getDifficulty(),
                        getDifficultyInstructions(interview.getDifficulty()),

                        interview.getInterviewType(),
                        getInterviewTypeInstructions(interview.getInterviewType()),

                        interview.getQuestionCount(),
                        interview.getQuestionCount()
                );
    }
    private String buildMixedPrompt(Interview interview) {

        return """
You are an experienced interviewer.

Role:
%s

Role Topics:
%s

Experience:
%s

Experience Topics:
%s

Difficulty:
%s

Difficulty Topics:
%s

Interview Type:
%s

Interview Type Instructions:
%s

Generate EXACTLY %d interview questions.

Rules:
1. Follow the selected Role strictly.
2. Follow the selected Interview Type strictly.
3. Follow the selected Experience strictly.
4. Follow the selected Difficulty strictly.
5. Generate a balanced mix of questions based on the Interview Type.
6. Return ONLY numbered questions.
7. Number from 1 to %d.
8. No headings.
9. No explanations.
10. No markdown.
11. No bullet points.
"""
                .formatted(
                        interview.getRole(),
                        getRoleInstructions(interview.getRole()),

                        interview.getExperience(),
                        getExperienceInstructions(interview.getExperience()),

                        interview.getDifficulty(),
                        getDifficultyInstructions(interview.getDifficulty()),

                        interview.getInterviewType(),
                        getInterviewTypeInstructions(interview.getInterviewType()),

                        interview.getQuestionCount(),
                        interview.getQuestionCount()
                );
    }
    public String generateQuestions(Long interviewId) {

        Interview interview = interviewRepository.findById(interviewId)
                .orElse(null);

        if (interview == null) {
            return "Interview not found";
        }

        String role = interview.getRole();
        String prompt = getInterviewPrompt(interview);
        String aiResponse = aiService.generateQuestions(prompt);
        System.out.println("========== AI RESPONSE ==========");
        System.out.println(aiResponse);
        System.out.println("=================================");

        System.out.println(aiResponse);
        String[] questions = aiResponse.split("\n");

        int requiredQuestions = interview.getQuestionCount();
        int savedQuestions = 0;

        for (String question : questions) {

            if (savedQuestions >= requiredQuestions) {
                break;
            }

            question = question.trim();

            // Remove numbering like "1." or "2)"
            question = question.replaceFirst("^\\d+[.)]\\s*", "");

            // Skip empty lines
            if (question.isEmpty()) {
                continue;
            }

            // Skip unwanted text
            if (question.equals("---")
                    || question.toLowerCase().startsWith("here are")
                    || question.toLowerCase().contains("interview questions")
                    || question.startsWith("#")
                    || question.startsWith("*")) {
                continue;
            }

            Question q = new Question();

            q.setQuestionText(question);
            q.setInterview(interview);

            questionRepository.save(q);

            savedQuestions++;
        }
        return "Questions generated successfully";
    }
    @Transactional
    public String generateQuestionsForRound(Long roundId) {

        InterviewRound round = interviewRoundRepository.findById(roundId)
                .orElse(null);

        if (round == null) {
            return "Interview Round not found";
        }

        Interview interview = round.getInterview();
        Resume resume = resumeRepository.findByUserId(interview.getUser().getId())
                .orElse(null);
        String resumeText = "";

        if (resume != null) {
            resumeText = resume.getExtractedText();
        }
        questionRepository.deleteByInterviewRoundId(roundId);
        int totalQuestions = interview.getQuestionCount();
        int resumeQuestions = (int) Math.round(totalQuestions * 0.4);
        int technicalQuestions = (int) Math.round(totalQuestions * 0.4);
        int behavioralQuestions = totalQuestions - resumeQuestions - technicalQuestions;
        String prompt;

        if ("RESUME".equalsIgnoreCase(interview.getInterviewType())) {

            prompt = """
You are an expert interviewer.

Candidate Resume:

%s

Generate EXACTLY %d interview questions.

Rules:
1. Ask questions ONLY from the candidate's resume.
2. Cover projects, skills, technologies and experience.
3. Return ONLY numbered questions.
4. No headings.
5. No explanations.
"""
                    .formatted(
                            resumeText,
                            totalQuestions
                    );

        }
        else if ("ROLE".equalsIgnoreCase(interview.getInterviewType())) {

            prompt = """
You are an expert interviewer.

Role:
%s

Difficulty:
%s

Generate EXACTLY %d interview questions.

Your response MUST contain exactly %d numbered questions.

If you generate fewer than %d questions, your response is incorrect.

Rules:
1. Ignore the resume completely.
2. Ask only role-specific technical questions.
3. Return ONLY numbered questions.
"""
                    .formatted(
                            interview.getRole(),
                            interview.getDifficulty(),
                            totalQuestions,
                            totalQuestions,
                            totalQuestions
                    );

        }
        else {

            prompt = """
You are an expert interviewer.

Candidate Resume:

%s

Role:
%s

Difficulty:
%s

Generate EXACTLY %d interview questions.

Question Distribution:
- %d Resume-based questions
- %d Technical questions
- %d Behavioral questions

Rules:
1. Return ONLY numbered questions.
2. No headings.
3. No explanations.
4. Number from 1 to %d.
"""
                    .formatted(
                            resumeText,
                            interview.getRole(),
                            interview.getDifficulty(),
                            totalQuestions,
                            resumeQuestions,
                            technicalQuestions,
                            behavioralQuestions,
                            totalQuestions
                    );

        }
        System.out.println("========== PROMPT ==========");
        System.out.println(prompt);
        System.out.println("============================");
        String aiResponse;

        try {

            aiResponse = aiService.generateQuestions(prompt);

        } catch (RuntimeException e) {

            return e.getMessage();

        }

        System.out.println("========== AI RESPONSE ==========");
        System.out.println(aiResponse);
        System.out.println("=================================");

        String[] questions = aiResponse.split("\n");

        for (String question : questions) {

            question = question.trim();
            question = question.replaceFirst("^\\d+[.)]\\s*", "");

            if (question.isEmpty()) {
                continue;
            }

// Ignore AI headings
            if (question.toLowerCase().startsWith("here are")) {
                continue;
            }

            if (question.toLowerCase().contains("interview questions")) {
                continue;
            }

            Question q = new Question();

            q.setQuestionText(question);

            q.setInterview(interview);

            q.setInterviewRound(round);

            questionRepository.save(q);
        }

        return "Questions generated successfully for "
                + round.getRoundName()
                + " round.";
    }
    public java.util.List<QuestionResponse> getQuestionsByInterview(Long interviewId) {

        java.util.List<Question> questions =
                questionRepository.findByInterviewId(interviewId);

        java.util.List<QuestionResponse> responses =
                new java.util.ArrayList<>();

        for (Question question : questions) {

            QuestionResponse response = new QuestionResponse();

            response.setId(question.getId());
            response.setQuestionText(question.getQuestionText());
            response.setDifficulty(question.getInterview().getDifficulty());
            response.setRole(question.getInterview().getRole());
            response.setDuration(question.getInterview().getDuration());
            responses.add(response);
        }

        return responses;
    }
    public java.util.List<QuestionResponse> getQuestionsByRound(Long roundId) {

        java.util.List<Question> questions =
                questionRepository.findByInterviewRoundId(roundId);

        java.util.List<QuestionResponse> responses =
                new java.util.ArrayList<>();

        for (Question question : questions) {

            QuestionResponse response = new QuestionResponse();

            response.setId(question.getId());
            response.setQuestionText(question.getQuestionText());
            response.setDifficulty(question.getInterview().getDifficulty());

            responses.add(response);
        }

        return responses;
    }
}
