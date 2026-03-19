package com.aitaskmanager.service;

import com.aitaskmanager.entity.Task;
import com.aitaskmanager.entity.User;
import com.aitaskmanager.repository.TaskRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import java.time.LocalDate;
import java.util.*;

@Service
public class OpenAIService {
    @Value("${openai.api.key}")
    private String apiKey;
    
    @Value("${openai.api.url}")
    private String apiUrl;
    
    @Value("${openai.model}")
    private String model;
    
    private final TaskRepository taskRepository;
    private final RestTemplate restTemplate;
    
    public OpenAIService(TaskRepository taskRepository, RestTemplate restTemplate) {
        this.taskRepository = taskRepository;
        this.restTemplate = restTemplate;
    }
    
    public String processQuery(String query, User user) {
        String context = buildContext(user);
        String prompt = String.format(
            "You are a task management AI assistant. Based on this user's data:\n%s\n\nUser query: %s\n\nProvide a helpful response with insights and suggestions.",
            context, query
        );
        
        return callOpenAI(prompt);
    }
    
    private String buildContext(User user) {
        List<Task> tasks = taskRepository.findByUser(user);
        long completed = taskRepository.countByUserAndStatus(user, Task.TaskStatus.COMPLETED);
        long pending = taskRepository.countByUserAndStatus(user, Task.TaskStatus.PENDING);
        List<Task> overdue = taskRepository.findByUserAndDueDateBefore(user, LocalDate.now());
        List<Task> tomorrow = taskRepository.findByUserAndDueDate(user, LocalDate.now().plusDays(1));
        
        return String.format(
            "Total tasks: %d\nCompleted: %d\nPending: %d\nOverdue: %d\nDue tomorrow: %d\nTasks: %s",
            tasks.size(), completed, pending, overdue.size(), tomorrow.size(),
            tasks.stream().limit(10).map(t -> t.getTitle() + " (due: " + t.getDueDate() + ", status: " + t.getStatus() + ")").toList()
        );
    }
    
    private String callOpenAI(String prompt) {
        try {
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.setBearerAuth(apiKey);
            
            Map<String, Object> body = Map.of(
                "model", model,
                "messages", List.of(Map.of("role", "user", "content", prompt)),
                "max_tokens", 300
            );
            
            HttpEntity<Map<String, Object>> request = new HttpEntity<>(body, headers);
            ResponseEntity<Map> response = restTemplate.exchange(apiUrl, HttpMethod.POST, request, Map.class);
            
            Map<String, Object> responseBody = response.getBody();
            List<Map<String, Object>> choices = (List<Map<String, Object>>) responseBody.get("choices");
            Map<String, Object> message = (Map<String, Object>) choices.get(0).get("message");
            return (String) message.get("content");
        } catch (Exception e) {
            return "AI service unavailable. Error: " + e.getMessage();
        }
    }
}
