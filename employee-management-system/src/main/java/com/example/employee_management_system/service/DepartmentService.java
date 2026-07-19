package com.example.employee_management_system.service;

import com.example.employee_management_system.entity.Department;
import com.example.employee_management_system.repository.DepartmentRepository;

import org.springframework.stereotype.Service;

import java.util.List;


@Service
public class DepartmentService {


    private final DepartmentRepository repository;


    public DepartmentService(DepartmentRepository repository) {

        this.repository = repository;

    }



    // GET ALL

    public List<Department> getAllDepartments() {

        return repository.findAll();

    }



    // GET BY ID

    public Department getDepartmentById(Long id) {

        return repository.findById(id)
                .orElseThrow(
                        () -> new RuntimeException("Department not found")
                );

    }



    // SAVE

    public Department saveDepartment(Department department) {

        return repository.save(department);

    }



    // DELETE

    public void deleteDepartmentById(Long id) {

        repository.deleteById(id);

    }

}