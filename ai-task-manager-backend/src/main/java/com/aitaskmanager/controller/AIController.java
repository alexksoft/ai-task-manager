package com.aitaskmanager.controller;

import com.aitaskmanager.dto.AIRequest;
import com.aitaskmanager.dto.AIResponse;
import com.aitaskmanager.service.OpenAIService;
import com.aitaskmanager.service.TaskService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ai")
public class AIController {
    private final OpenAIService openAIService;
    private final TaskService taskService;
    
    public AIController(OpenAIService openAIService, TaskService taskService) {
        this.openAIService = openAIService;
        this.taskService = taskService;
    }
    
    @PostMapping("/query")
    public ResponseEntity<AIResponse> query(@RequestBody AIRequest request, Authentication auth) {
        String response = openAIService.processQuery(
            request.getQuery(), 
            taskService.getCurrentUser(auth.getName())
        );
        return ResponseEntity.ok(new AIResponse(response));
    }
}
