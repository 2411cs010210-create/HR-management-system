package com.example.employee_management_system.service;

import com.example.employee_management_system.entity.Salary;
import com.example.employee_management_system.repository.SalaryRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SalaryService {

    private final SalaryRepository repository;

    public SalaryService(SalaryRepository repository) {
        this.repository = repository;
    }

    // Get all salaries
    public List<Salary> getAllSalaries() {
        return repository.findAll();
    }

    // Save salary
    public Salary saveSalary(Salary salary) {
        return repository.save(salary);
    }

    // Get salary by ID
    public Salary getSalaryById(Long id) {
        return repository.findById(id).orElse(null);
    }

    // Delete salary
    public void deleteSalary(Long id) {
        repository.deleteById(id);
    }
}