package com.taskboard.backend;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
class TaskRepositoryTest {

    @Autowired
    private TaskRepository taskRepository;

    @Test
    void shouldSaveAndRetrieveTask() {
        Task task = new Task("Write the README", "Document the project");

        Task saved = taskRepository.save(task);

        assertThat(saved.getId()).isNotNull();
        assertThat(saved.getTitle()).isEqualTo("Write the README");
        assertThat(saved.getStatus()).isEqualTo(TaskStatus.TODO);
        assertThat(saved.getCreatedAt()).isNotNull();
    }

    @Test
    void shouldFindTasksByStatus() {
        taskRepository.save(new Task("Task A", null));
        Task done = new Task("Task B", null);
        done.setStatus(TaskStatus.DONE);
        taskRepository.save(done);

        List<Task> todos = taskRepository.findByStatus(TaskStatus.TODO);
        List<Task> completed = taskRepository.findByStatus(TaskStatus.DONE);

        assertThat(todos).hasSize(1);
        assertThat(completed).hasSize(1);
        assertThat(completed.get(0).getTitle()).isEqualTo("Task B");
    }
}
