package com.example.employee_management_system.service;

import com.example.employee_management_system.entity.Employee;
import com.example.employee_management_system.repository.EmployeeRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EmployeeService {

    private final EmployeeRepository repository;

    public EmployeeService(EmployeeRepository repository) {
        this.repository = repository;
    }

    // Get all employees
    public List<Employee> getAllEmployees() {
        return repository.findAll();
    }

    // Save employee (Add / Update)
    public Employee addEmployee(Employee employee) {
        return repository.save(employee);
    }

    // Get employee by ID
    public Employee getEmployeeById(Long id) {
        return repository.findById(id).orElse(null);
    }

    // Delete employee
    public void deleteEmployeeById(Long id) {
        repository.deleteById(id);
    }
}