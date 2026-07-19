package com.example.employee_management_system.controller;

import com.example.employee_management_system.entity.Department;
import com.example.employee_management_system.service.DepartmentService;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/departments")
@CrossOrigin(origins = "http://localhost:5173")
public class DepartmentController {

    private final DepartmentService service;

    public DepartmentController(DepartmentService service) {
        this.service = service;
    }


    // GET ALL DEPARTMENTS
    @GetMapping
    public List<Department> getAllDepartments() {

        return service.getAllDepartments();

    }


    // GET DEPARTMENT BY ID
    @GetMapping("/{id}")
    public Department getDepartmentById(
            @PathVariable Long id) {

        return service.getDepartmentById(id);

    }


    // SAVE DEPARTMENT
    @PostMapping
    public Department saveDepartment(
            @RequestBody Department department) {

        return service.saveDepartment(department);

    }


    // UPDATE DEPARTMENT
    @PutMapping("/{id}")
    public Department updateDepartment(
            @PathVariable Long id,
            @RequestBody Department department) {


        Department existingDepartment =
                service.getDepartmentById(id);

        existingDepartment.setDepartmentName(
                department.getDepartmentName()
        );

        return service.saveDepartment(existingDepartment);

    }


    // DELETE DEPARTMENT
    @DeleteMapping("/{id}")
    public void deleteDepartment(
            @PathVariable Long id) {

        service.deleteDepartmentById(id);

    }

}