package com.taskboard.backend;


import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class TaskService {

    private final TaskRepository taskRepository;

    public TaskService(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    public List<Task> getAllTasks() {
        return taskRepository.findAll();
    }

    public Task createTask(Task task) {
        return taskRepository.save(task);
    }
    public Task getTaskbyId(Long id){
        return taskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Task not found with id: " +
                        id));


    }
    public Task updateTask(Long id, Task updatedTask){
        Task existingTask = getTaskbyId(id);

        existingTask.setTitle(updatedTask.getTitle());
        existingTask.setDescription(updatedTask.getDescription());
        existingTask.setStatus(updatedTask.getStatus());

        return taskRepository.save(existingTask);

    }
    public void deleteTask(Long id){
        if (!taskRepository.existsById(id)){
            throw new RuntimeException("Task not found by id: " + id);
        }
        taskRepository.deleteById(id);
    }
}