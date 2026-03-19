package com.aitaskmanager.repository;

import com.aitaskmanager.entity.Task;
import com.aitaskmanager.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;

public interface TaskRepository extends JpaRepository<Task, Long> {
    List<Task> findByUser(User user);
    List<Task> findByUserAndDueDate(User user, LocalDate dueDate);
    List<Task> findByUserAndDueDateBefore(User user, LocalDate date);
    long countByUserAndStatus(User user, Task.TaskStatus status);
}
